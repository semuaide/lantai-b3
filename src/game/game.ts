import { AdaptiveEngine, AdaptiveProfile, GameMode } from "./adaptive";
import { SoundEngine } from "./audio";
import { AnomalyKind, ElevatorScene, FloorScenario } from "./scene";

export type Phase =
  | "title"
  | "descending"
  | "opening"
  | "open"
  | "grabbing"
  | "closing"
  | "jumpscare"
  | "victory"
  | "defeat";

export interface HudSnapshot {
  phase: Phase;
  mode: GameMode;
  floorLabel: string;
  wingName: string;
  cards: number;
  targetCards: number;
  fuses: number;
  maxFuses: number;
  streak: number;
  score: number;
  timerRatio: number; // 1 -> 0 while doors open
  profile: AdaptiveProfile;
  toast: { text: string; tone: "info" | "up" | "down" | "good" | "danger" } | null;
  lastOutcome: {
    escaped: boolean;
    reason: string;
    cards: number;
    targetCards: number;
    score: number;
    bestStreak: number;
    avgReactionMs: number;
    adaptiveLevel: number;
  } | null;
}

const FLOORS: { label: string; wing: string }[] = [
  { label: "LT 6", wing: "BANGSAL ISOLASI 6" },
  { label: "LT 5", wing: "RUANG BEDAH 5" },
  { label: "LT 4", wing: "RADIOLOGI LT 4" },
  { label: "LT 3", wing: "BANGSAL JIWA 3" },
  { label: "LT 2", wing: "LABORATORIUM 2" },
  { label: "LT 1", wing: "IGD LAMA LT 1" },
  { label: "LT B1", wing: "GUDANG ARSIP B1" },
  { label: "LT B2", wing: "KAMAR MAYAT B2" },
  { label: "LT B3", wing: "PINTU KELUAR B3" },
];

const ANOMALY_POOL: AnomalyKind[] = [
  "ward-figure",
  "rolling-gurney",
  "faceless-nurse",
  "ceiling-crawler",
  "blackout-stalker",
];

export class LantaiB3Game {
  public scene: ElevatorScene;
  public audio: SoundEngine;
  public adaptive: AdaptiveEngine;

  public phase: Phase = "title";
  public mode: GameMode = "turun";

  private floorIdx = 0;
  private cards = 0;
  private targetCards = 5;
  private fuses = 2;
  private maxFuses = 3;
  private score = 0;
  private stopCount = 0;

  private scenario: FloorScenario = {
    floorLabel: "LT 6",
    wingName: "BANGSAL ISOLASI 6",
    isSafe: true,
    anomaly: "none",
    hasBonusFuse: false,
  };

  private phaseTimer = 0;
  private openDuration = 3.8;
  private openElapsed = 0;
  private heartbeatAcc = 0;
  private lastAnomaly: AnomalyKind = "none";

  private toast: HudSnapshot["toast"] = null;
  private toastTimer = 0;
  private lastOutcome: HudSnapshot["lastOutcome"] = null;

  private rafId = 0;
  private lastTs = 0;
  private onUpdate: (snap: HudSnapshot) => void;
  private onRunEnd: (escaped: boolean, snap: HudSnapshot) => void;

  constructor(
    canvas: HTMLCanvasElement,
    onUpdate: (snap: HudSnapshot) => void,
    onRunEnd: (escaped: boolean, snap: HudSnapshot) => void
  ) {
    this.scene = new ElevatorScene(canvas);
    this.audio = new SoundEngine();
    this.adaptive = new AdaptiveEngine();
    this.onUpdate = onUpdate;
    this.onRunEnd = onRunEnd;

    // Title screen atmospheric backdrop: doors cracked slightly showing eerie corridor
    this.scene.applyScenario({
      floorLabel: "LT B3",
      wingName: "PINTU KELUAR B3",
      isSafe: false,
      anomaly: "ward-figure",
      hasBonusFuse: false,
    });
    this.scene.targetDoorOpen = 0.42;
    this.scene.doorOpenAmount = 0.42;
    this.scene.anomalyProgress = 0.12;
    this.scene.flickerLevel = 0.35;

    this.lastTs = performance.now();
    this.loop(this.lastTs);
    this.emit();
  }

  setMode(mode: GameMode): void {
    this.mode = mode;
    this.emit();
  }

  startRun(mode?: GameMode): void {
    if (mode) this.mode = mode;
    this.audio.init();
    const prof = this.adaptive.getProfile(this.mode);
    this.floorIdx = 0;
    this.cards = 0;
    this.targetCards = this.mode === "darurat" ? 7 : 5;
    this.fuses = prof.startingFuses;
    this.maxFuses = Math.max(3, prof.startingFuses);
    this.score = 0;
    this.stopCount = 0;
    this.lastOutcome = null;
    this.scene.jumpscareActive = false;
    this.scene.cameraLunge = 0;
    this.scene.flickerLevel = prof.flickerIntensity;

    this.showToast(`Shift Dimulai · Tekanan Lv.${prof.level}`, "info");
    this.enterDescending();
  }

  returnToTitle(): void {
    this.phase = "title";
    this.audio.setDescending(false);
    this.scene.descending = false;
    this.scene.jumpscareActive = false;
    this.scene.applyScenario({
      floorLabel: "LT B3",
      wingName: "PINTU KELUAR B3",
      isSafe: false,
      anomaly: "ward-figure",
      hasBonusFuse: false,
    });
    this.scene.targetDoorOpen = 0.42;
    this.scene.anomalyProgress = 0.12;
    this.emit();
  }

  private enterDescending(): void {
    this.phase = "descending";
    this.phaseTimer = this.mode === "darurat" ? 1.15 : 1.55;
    this.scene.targetDoorOpen = 0;
    this.scene.descending = true;
    this.scene.cameraLunge = 0;
    this.audio.setDescending(true);

    // Pick next scenario
    const f = FLOORS[this.floorIdx % FLOORS.length];
    const prof = this.adaptive.getProfile(this.mode);
    this.scene.flickerLevel = prof.flickerIntensity;

    // Guarantee fair mix: never more than 2 anomalies in a row; first stop has 55% safe chance
    const safeBias = this.stopCount === 0 ? 0.55 : 0.48;
    const isSafe = Math.random() < safeBias;

    let anomaly: AnomalyKind = "none";
    if (!isSafe) {
      if (Math.random() < prof.trapCardChance) {
        anomaly = "trap-card";
      } else {
        const candidates = ANOMALY_POOL.filter((a) => a !== this.lastAnomaly);
        anomaly = candidates[Math.floor(Math.random() * candidates.length)];
      }
      this.lastAnomaly = anomaly;
    }

    const hasBonusFuse = isSafe && this.fuses < this.maxFuses && Math.random() < 0.35;

    this.scenario = {
      floorLabel: f.label,
      wingName: f.wing,
      isSafe,
      anomaly,
      hasBonusFuse,
    };

    this.scene.updateFloorLed(f.label, false);
    this.emit();
  }

  private enterOpening(): void {
    this.phase = "opening";
    this.phaseTimer = 0.52;
    this.scene.descending = false;
    this.audio.setDescending(false);
    this.scene.applyScenario(this.scenario);
    this.scene.targetDoorOpen = 1;
    this.audio.playDing();
    this.audio.playDoorGrind(false);

    if (!this.scenario.isSafe) {
      const prof = this.adaptive.getProfile(this.mode);
      this.audio.playAnomalyCue(prof.cueClarity);
    }
    this.emit();
  }

  private enterOpen(): void {
    const prof = this.adaptive.getProfile(this.mode);
    this.phase = "open";
    this.openDuration = prof.reactionWindowSec;
    this.openElapsed = 0;
    this.heartbeatAcc = 0;
    this.stopCount += 1;
    this.emit();
  }

  // Player taps AMBIL KARTU
  actionGrabCard(): void {
    if (this.phase !== "open") return;
    this.audio.init();
    const reactionMs = Math.round(this.openElapsed * 1000);

    if (this.scenario.isSafe) {
      // Correct! Dash out and grab the glowing Kartu Akses
      this.phase = "grabbing";
      this.phaseTimer = 0.58;
      this.cards += 1;
      const bonus = Math.max(50, Math.round((1 - this.openElapsed / this.openDuration) * 150));
      this.score += 200 + bonus;
      this.audio.playCardGrab();

      if (this.scenario.hasBonusFuse && this.fuses < this.maxFuses) {
        this.fuses += 1;
        this.showToast("Kartu Akses + Sekring Cadangan!", "good");
      } else {
        this.showToast(`Kartu Akses (${this.cards}/${this.targetCards}) +${200 + bonus}`, "good");
      }

      const delta = this.adaptive.recordCorrect(reactionMs, true);
      if (delta.message) this.showToast(delta.message, delta.direction === "up" ? "up" : "down");

      this.emit();
    } else {
      // Walked into an anomaly or trap card!
      this.triggerHazardHit("Kamu menerjang anomali di luar pintu!");
    }
  }

  // Player taps TUTUP PINTU
  actionSlamDoor(): void {
    if (this.phase !== "open") return;
    this.audio.init();
    const reactionMs = Math.round(this.openElapsed * 1000);

    this.scene.targetDoorOpen = 0;
    this.scene.cameraShake = 0.85;
    this.audio.playDoorSlam();

    if (!this.scenario.isSafe) {
      // Correct! Blocked the anomaly in time!
      const speedBonus = Math.max(40, Math.round((1 - this.openElapsed / this.openDuration) * 140));
      this.score += 150 + speedBonus;
      const delta = this.adaptive.recordCorrect(reactionMs, false);
      if (delta.message) {
        this.showToast(delta.message, delta.direction === "up" ? "up" : "down");
      } else {
        this.showToast(`Pintu Terkunci Tepat Waktu! +${150 + speedBonus}`, "good");
      }
      this.phase = "closing";
      this.phaseTimer = 0.55;
      this.emit();
    } else {
      // Slammed on a safe floor (missed a card — minor mistake, no jumpscare)
      const delta = this.adaptive.recordMistake(false);
      if (delta.grantFuse && this.fuses < this.maxFuses) this.fuses += 1;
      if (delta.message) {
        this.showToast(delta.message, "down");
      } else {
        this.showToast("Lantai tadi aman — Kartu Akses terlewat!", "danger");
      }
      this.phase = "closing";
      this.phaseTimer = 0.55;
      this.emit();
    }
  }

  private triggerHazardHit(reason: string): void {
    const delta = this.adaptive.recordMistake(true);

    if (this.fuses > 0) {
      // Fuse shield absorbs the anomaly hit!
      this.fuses -= 1;
      if (delta.grantFuse) {
        this.fuses = Math.min(this.maxFuses, this.fuses + 1);
      }
      this.audio.playFuseSave();
      this.scene.targetDoorOpen = 0;
      this.scene.cameraShake = 1.4;
      this.phase = "closing";
      this.phaseTimer = 0.78;
      this.showToast(
        delta.message || `Sekring Putus! Pintu Darurat Menutup (${this.fuses} sisa)`,
        delta.direction === "down" ? "down" : "danger"
      );
      this.emit();
      return;
    }

    // No fuses left -> Jumpscare & Defeat
    this.phase = "jumpscare";
    this.phaseTimer = 0.92;
    this.scene.jumpscareActive = true;
    this.scene.anomalyProgress = 1.0;
    this.scene.cameraShake = 2.0;
    this.audio.playJumpscare();
    this.lastOutcome = {
      escaped: false,
      reason,
      cards: this.cards,
      targetCards: this.targetCards,
      score: this.score,
      bestStreak: this.adaptive.state.bestStreak,
      avgReactionMs: this.adaptive.state.avgReactionMs,
      adaptiveLevel: this.adaptive.state.level,
    };
    this.emit();
  }

  private finishRun(escaped: boolean): void {
    const delta = this.adaptive.recordRunEnd(escaped, this.cards);
    if (delta.message) this.showToast(delta.message, delta.direction === "up" ? "up" : "down");

    this.phase = escaped ? "victory" : "defeat";
    this.scene.jumpscareActive = false;
    this.scene.descending = false;
    this.audio.setDescending(false);

    if (escaped) {
      this.audio.playVictory();
      this.lastOutcome = {
        escaped: true,
        reason: "Semua Kartu Akses aktif — pintu darurat Lantai B3 terbuka!",
        cards: this.cards,
        targetCards: this.targetCards,
        score: this.score + 500,
        bestStreak: this.adaptive.state.bestStreak,
        avgReactionMs: this.adaptive.state.avgReactionMs,
        adaptiveLevel: this.adaptive.state.level,
      };
    } else if (this.lastOutcome) {
      this.lastOutcome.adaptiveLevel = this.adaptive.state.level;
    }

    const snap = this.getSnapshot();
    this.onUpdate(snap);
    this.onRunEnd(escaped, snap);
  }

  private showToast(text: string, tone: NonNullable<HudSnapshot["toast"]>["tone"]): void {
    this.toast = { text, tone };
    this.toastTimer = 2.4;
  }

  getSnapshot(): HudSnapshot {
    const timerRatio = this.phase === "open" ? Math.max(0, 1 - this.openElapsed / this.openDuration) : 1;
    return {
      phase: this.phase,
      mode: this.mode,
      floorLabel: this.scenario.floorLabel,
      wingName: this.scenario.wingName,
      cards: this.cards,
      targetCards: this.targetCards,
      fuses: this.fuses,
      maxFuses: this.maxFuses,
      streak: this.adaptive.state.streak,
      score: this.score,
      timerRatio,
      profile: this.adaptive.getProfile(this.mode),
      toast: this.toast,
      lastOutcome: this.lastOutcome,
    };
  }

  private emit(): void {
    this.onUpdate(this.getSnapshot());
  }

  // Debug helper for automated Playwright inspection
  debugSetFloor(isSafe: boolean, anomaly: AnomalyKind = "ward-figure", progress = 0.42): void {
    this.phase = "open";
    this.cards = 2;
    this.fuses = 2;
    this.openDuration = 99;
    this.openElapsed = 12;
    this.scenario = {
      floorLabel: isSafe ? "LT 3" : "LT B2",
      wingName: isSafe ? "BANGSAL JIWA 3" : "KAMAR MAYAT B2",
      isSafe,
      anomaly: isSafe ? "none" : anomaly,
      hasBonusFuse: false,
    };
    this.scene.descending = false;
    this.scene.applyScenario(this.scenario);
    this.scene.doorOpenAmount = 1;
    this.scene.targetDoorOpen = 1;
    this.scene.anomalyProgress = progress;
    this.scene.update(0.016);
    this.emit();
  }

  private loop = (ts: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
    this.lastTs = ts;

    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) {
        this.toast = null;
        this.emit();
      }
    }

    if (this.phase === "descending") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.enterOpening();
      }
    } else if (this.phase === "opening") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.enterOpen();
      }
    } else if (this.phase === "open") {
      this.openElapsed += dt;
      const ratio = Math.min(1, this.openElapsed / this.openDuration);

      if (!this.scenario.isSafe) {
        const prof = this.adaptive.getProfile(this.mode);
        this.scene.anomalyProgress = Math.min(0.95, ratio * prof.anomalyApproachSpeed);
      }

      // Dynamic heartbeat accelerates as reaction timer drops
      const beatInterval = Math.max(0.32, 0.92 - ratio * 0.56);
      this.heartbeatAcc += dt;
      if (this.heartbeatAcc >= beatInterval) {
        this.heartbeatAcc = 0;
        this.audio.playHeartbeat(ratio);
      }

      if (this.openElapsed >= this.openDuration) {
        if (!this.scenario.isSafe) {
          this.triggerHazardHit("Terlambat menutup pintu — sosok itu menembus lift!");
        } else {
          // Time expired on safe floor -> doors auto-close, card missed
          this.scene.targetDoorOpen = 0;
          this.audio.playDoorGrind(true);
          this.showToast("Pintu menutup otomatis — Kartu terlewat", "info");
          this.phase = "closing";
          this.phaseTimer = 0.55;
        }
      }
      this.emit();
    } else if (this.phase === "grabbing") {
      this.phaseTimer -= dt;
      // Smooth lunge out and yank back
      const t = 1 - Math.max(0, this.phaseTimer / 0.58);
      this.scene.cameraLunge = Math.sin(t * Math.PI);
      if (t > 0.55) {
        this.scene.targetDoorOpen = 0;
      }
      if (this.phaseTimer <= 0) {
        this.scene.cameraLunge = 0;
        if (this.cards >= this.targetCards) {
          this.finishRun(true);
        } else {
          this.floorIdx = Math.min(FLOORS.length - 1, this.floorIdx + 1);
          this.enterDescending();
        }
      }
    } else if (this.phase === "closing") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.floorIdx = (this.floorIdx + 1) % FLOORS.length;
        this.enterDescending();
      }
    } else if (this.phase === "jumpscare") {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.finishRun(false);
      }
    }

    this.scene.update(dt);
  };

  dispose(): void {
    cancelAnimationFrame(this.rafId);
  }
}
