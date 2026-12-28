export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private humOsc: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private rattleNode: AudioBufferSourceNode | null = null;
  private rattleGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;
  private initialized = false;

  init(): void {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.72;
      this.master.connect(this.ctx.destination);

      // Shared white-noise buffer (2 seconds)
      const len = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      // Continuous hospital fluorescent ballast / PA hum (60Hz + 120Hz)
      this.humOsc = this.ctx.createOscillator();
      this.humOsc.type = "sawtooth";
      this.humOsc.frequency.value = 58;
      const humFilter = this.ctx.createBiquadFilter();
      humFilter.type = "lowpass";
      humFilter.frequency.value = 160;
      this.humGain = this.ctx.createGain();
      this.humGain.gain.value = 0.045;
      this.humOsc.connect(humFilter);
      humFilter.connect(this.humGain);
      this.humGain.connect(this.master);
      this.humOsc.start();

      // Elevator cable rattle loop (modulated when descending)
      this.rattleNode = this.ctx.createBufferSource();
      this.rattleNode.buffer = this.noiseBuffer;
      this.rattleNode.loop = true;
      const rattleFilter = this.ctx.createBiquadFilter();
      rattleFilter.type = "bandpass";
      rattleFilter.frequency.value = 195;
      rattleFilter.Q.value = 2.4;
      this.rattleGain = this.ctx.createGain();
      this.rattleGain.gain.value = 0.012;
      this.rattleNode.connect(rattleFilter);
      rattleFilter.connect(this.rattleGain);
      this.rattleGain.connect(this.master);
      this.rattleNode.start();

      this.initialized = true;
    } catch {
      // Audio unavailable in headless or restricted context
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.72, this.ctx.currentTime, 0.04);
    }
  }

  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setDescending(active: boolean): void {
    if (!this.ctx || !this.rattleGain || !this.humGain) return;
    const t = this.ctx.currentTime;
    this.rattleGain.gain.setTargetAtTime(active ? 0.14 : 0.015, t, 0.12);
    this.humGain.gain.setTargetAtTime(active ? 0.08 : 0.04, t, 0.15);
  }

  // Iconic brass hospital elevator floor ding
  playDing(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;
    const freqs = [1174.66, 2349.32, 3520];
    const gains = [0.24, 0.09, 0.035];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gains[idx], t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35 - idx * 0.25);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 1.4);
    });
  }

  // Heavy mechanical bi-parting door grind
  playDoorGrind(closing: boolean): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;
    const dur = closing ? 0.42 : 0.68;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(closing ? 340 : 210, t);
    bp.frequency.exponentialRampToValueAtTime(closing ? 130 : 390, t + dur);
    bp.Q.value = 3.2;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(closing ? 0.26 : 0.16, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.05);
  }

  // Punchy metallic slam lock when player slams TUTUP PINTU
  playDoorSlam(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;

    // Low impact thud
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(145, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 0.22);
    g.gain.setValueAtTime(0.52, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.26);

    // Metallic latch clank
    const clank = this.ctx.createOscillator();
    const cg = this.ctx.createGain();
    clank.type = "square";
    clank.frequency.setValueAtTime(620, t + 0.02);
    clank.frequency.exponentialRampToValueAtTime(240, t + 0.11);
    cg.gain.setValueAtTime(0.14, t + 0.02);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    clank.connect(cg);
    cg.connect(this.master);
    clank.start(t + 0.02);
    clank.stop(t + 0.13);
  }

  // Magnetic Kartu Akses grab chime
  playCardGrab(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;
    const notes = [659.25, 987.77, 1318.5];
    notes.forEach((f, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      const st = t + i * 0.065;
      osc.frequency.setValueAtTime(f, st);
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.22, st + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.34);
      osc.connect(g);
      g.connect(this.master);
      osc.start(st);
      osc.stop(st + 0.36);
    });
  }

  // Dynamic heartbeat pulse (lub-dub)
  playHeartbeat(intensity = 0.6): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;
    const vol = Math.min(0.42, 0.12 + intensity * 0.28);
    [0, 0.16].forEach((offset, idx) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(idx === 0 ? 64 : 52, t + offset);
      osc.frequency.exponentialRampToValueAtTime(28, t + offset + 0.14);
      g.gain.setValueAtTime(0.001, t + offset);
      g.gain.linearRampToValueAtTime(idx === 0 ? vol : vol * 0.68, t + offset + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + offset + 0.16);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t + offset);
      osc.stop(t + offset + 0.18);
    });
  }

  // Subtle eerie cue when an anomaly floor opens
  playAnomalyCue(clarity = 0.8): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(118, t);
    osc.frequency.linearRampToValueAtTime(92, t + 0.85);
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 340;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.09 * Math.max(0.45, clarity), t + 0.15);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    osc.connect(lp);
    lp.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.95);
  }

  // Fuse shield electric arc crackle
  playFuseSave(): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 1800;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 0.4);
    this.playDoorSlam();
  }

  // Jumpscare / anomaly hit sting
  playJumpscare(): void {
    if (!this.ctx || !this.master || !this.noiseBuffer || this.muted) return;
    const t = this.ctx.currentTime;

    // Sub-bass boom
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(95, t);
    sub.frequency.exponentialRampToValueAtTime(24, t + 0.65);
    sg.gain.setValueAtTime(0.6, t);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
    sub.connect(sg);
    sg.connect(this.master);
    sub.start(t);
    sub.stop(t + 0.72);

    // Dissonant metallic screech cluster
    [311.13, 329.63, 622.25, 880].forEach((f) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.55);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.58);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.6);
    });
  }

  // Escape fanfare (relieved warm chord)
  playVictory(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const t = this.ctx.currentTime;
    [261.63, 329.63, 392.0, 523.25].forEach((f, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      const st = t + i * 0.1;
      osc.frequency.setValueAtTime(f, st);
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.16, st + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, st + 1.1);
      osc.connect(g);
      g.connect(this.master);
      osc.start(st);
      osc.stop(st + 1.15);
    });
  }
}
