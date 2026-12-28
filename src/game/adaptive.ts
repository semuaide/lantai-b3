export type GameMode = "turun" | "darurat" | "pengamat";

export interface AdaptiveState {
  level: number;          // 1..10
  streak: number;         // current correct reads streak
  missStreak: number;     // consecutive mistakes
  avgReactionMs: number;  // rolling reaction time (ms)
  totalRuns: number;
  totalEscapes: number;
  bestStreak: number;
  totalCards: number;
  jumpscareHits: number;
}

export interface AdaptiveProfile {
  level: number;
  reactionWindowSec: number;
  anomalyApproachSpeed: number;
  flickerIntensity: number;
  trapCardChance: number;
  startingFuses: number;
  cueClarity: number; // 0..1 higher = clearer visual/audio tells
  perks: string[];
}

export interface AdaptiveDelta {
  direction: "up" | "down" | "steady";
  message: string | null;
  grantFuse: boolean;
}

const STORAGE_KEY = "lantaib3-adaptive-v1";

const DEFAULT_STATE: AdaptiveState = {
  level: 3,
  streak: 0,
  missStreak: 0,
  avgReactionMs: 1850,
  totalRuns: 0,
  totalEscapes: 0,
  bestStreak: 0,
  totalCards: 0,
  jumpscareHits: 0,
};

export class AdaptiveEngine {
  state: AdaptiveState;

  constructor() {
    this.state = this.load();
  }

  private load(): AdaptiveState {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          level: Math.max(1, Math.min(10, Number(parsed.level) || 3)),
        };
      }
    } catch {}
    return { ...DEFAULT_STATE };
  }

  save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {}
  }

  reset(): void {
    this.state = { ...DEFAULT_STATE };
    this.save();
  }

  getProfile(mode: GameMode): AdaptiveProfile {
    const lv = this.state.level; // 1..10
    const modeTimeMult = mode === "pengamat" ? 1.45 : mode === "darurat" ? 0.78 : 1.0;
    const modeSpeedMult = mode === "pengamat" ? 0.72 : mode === "darurat" ? 1.28 : 1.0;

    // Smooth curve: Lv 1 => 4.8s, Lv 3 => 4.0s, Lv 6 => 3.0s, Lv 10 => 2.1s
    const baseWindow = Math.max(2.05, 5.15 - lv * 0.31);
    const reactionWindowSec = Number((baseWindow * modeTimeMult).toFixed(2));
    const anomalyApproachSpeed = Number(((0.62 + lv * 0.11) * modeSpeedMult).toFixed(2));
    const flickerIntensity = Number(Math.min(1.0, 0.18 + lv * 0.085).toFixed(2));
    const trapCardChance = lv < 3 ? 0 : Math.min(0.32, (lv - 2) * 0.045);
    const cueClarity = Number(Math.max(0.35, 1.08 - lv * 0.072).toFixed(2));

    let startingFuses = mode === "pengamat" ? 3 : mode === "darurat" ? 1 : 2;
    if (lv <= 2) startingFuses = Math.max(startingFuses, 3);

    const perks: string[] = [];
    if (this.state.streak >= 2) perks.push("Lampu Darurat Stabil");
    if (this.state.streak >= 4) perks.push("Refleks Hidrolik");
    if (this.state.streak >= 6) perks.push("Sensor Gerak Lift");

    return {
      level: lv,
      reactionWindowSec,
      anomalyApproachSpeed,
      flickerIntensity,
      trapCardChance,
      startingFuses,
      cueClarity,
      perks,
    };
  }

  recordCorrect(reactionMs: number, grabbedCard: boolean): AdaptiveDelta {
    const clampedMs = Math.max(220, Math.min(6000, reactionMs));
    this.state.avgReactionMs = Math.round(this.state.avgReactionMs * 0.72 + clampedMs * 0.28);
    this.state.streak += 1;
    this.state.missStreak = 0;
    if (grabbedCard) this.state.totalCards += 1;
    if (this.state.streak > this.state.bestStreak) {
      this.state.bestStreak = this.state.streak;
    }

    let delta: AdaptiveDelta = { direction: "steady", message: null, grantFuse: false };

    // Scale UP after 3 consecutive fast/clean reads
    if (this.state.streak > 0 && this.state.streak % 3 === 0 && this.state.level < 10) {
      const fastBonus = clampedMs < 2400 || this.state.avgReactionMs < 2200;
      if (fastBonus || this.state.streak >= 3) {
        this.state.level = Math.min(10, this.state.level + 1);
        delta = {
          direction: "up",
          message: `Tekanan Lift Naik · Lv.${this.state.level}`,
          grantFuse: false,
        };
      }
    }

    this.save();
    return delta;
  }

  recordMistake(wasJumpscare: boolean): AdaptiveDelta {
    this.state.streak = 0;
    this.state.missStreak += 1;
    if (wasJumpscare) this.state.jumpscareHits += 1;

    let delta: AdaptiveDelta = { direction: "steady", message: null, grantFuse: false };

    // Step BACK smoothly after 2 mistakes
    if (this.state.missStreak >= 2) {
      if (this.state.level > 1) {
        this.state.level = Math.max(1, this.state.level - 1);
      }
      this.state.missStreak = 0;
      delta = {
        direction: "down",
        message: `Sirkuit Distabilkan · Lv.${this.state.level} (+Sekring)`,
        grantFuse: true,
      };
    }

    this.save();
    return delta;
  }

  recordRunEnd(escaped: boolean, cardsCollected: number): AdaptiveDelta {
    this.state.totalRuns += 1;
    let delta: AdaptiveDelta = { direction: "steady", message: null, grantFuse: false };
    if (escaped) {
      this.state.totalEscapes += 1;
      if (this.state.level < 10) {
        this.state.level = Math.min(10, this.state.level + 1);
        delta = {
          direction: "up",
          message: `Tekanan Lift Naik · Lv.${this.state.level}`,
          grantFuse: false,
        };
      }
    } else if (cardsCollected < 2 && this.state.level > 1) {
      // Early loss gently steps back
      this.state.level = Math.max(1, this.state.level - 1);
      this.state.missStreak = 0;
      delta = {
        direction: "down",
        message: `Sirkuit Distabilkan · Lv.${this.state.level}`,
        grantFuse: true,
      };
    }
    this.save();
    return delta;
  }
}
