/**
 * Gentle procedural devotional audio engine using Web Audio API:
 * - Warm brass temple bell chimes with natural harmonic decay
 * - Soft serene tanpura-like drone (Sa - Pa) for Ganpati Darshan
 * - Rhythmic gentle palm clap + brass manjira beat synced to the 580ms aarti clap cycle
 */
class TempleAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.droneGain = null;
    this.muted = false;
    this.running = false;
    this.bellTimer = null;
    this.clapTimer = null;
    this.beatIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.42;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTempleBell(pitch = 523.25, volume = 0.28) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;

    const now = ctx.currentTime;
    const partials = [
      { ratio: 1.0, amp: 0.48, decay: 3.8 },
      { ratio: 2.0, amp: 0.26, decay: 2.7 },
      { ratio: 2.76, amp: 0.16, decay: 1.9 },
      { ratio: 4.07, amp: 0.09, decay: 1.2 },
    ];

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(pitch * ratio, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(amp * volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }

  playSoftClapAndManjira(accent = false) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;

    // Gentle filtered noise burst for warm group hand-clap
    const bufferSize = Math.floor(ctx.sampleRate * 0.085);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150, now);
    filter.Q.setValueAtTime(1.1, now);

    const clapGain = ctx.createGain();
    clapGain.gain.setValueAtTime(accent ? 0.18 : 0.11, now);
    clapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    noise.connect(filter);
    filter.connect(clapGain);
    clapGain.connect(this.masterGain);
    noise.start(now);

    // Subtle brass manjira chime on alternate beats
    if (accent) {
      const osc = ctx.createOscillator();
      const mGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(2480, now);
      mGain.gain.setValueAtTime(0.0001, now);
      mGain.gain.exponentialRampToValueAtTime(0.06, now + 0.006);
      mGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      osc.connect(mGain);
      mGain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.45);
    }
  }

  startDarshanAmbience() {
    const ctx = this.ensureContext();
    if (!ctx || this.running) return;
    this.running = true;

    const now = ctx.currentTime;
    this.droneGain = ctx.createGain();
    this.droneGain.gain.setValueAtTime(0.0001, now);
    this.droneGain.gain.exponentialRampToValueAtTime(0.11, now + 2.6);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(520, now);

    this.droneGain.connect(lowpass);
    lowpass.connect(this.masterGain);

    const freqs = [130.81, 196.0, 261.63, 262.1];
    this.droneOscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.value = idx === 0 ? 0.35 : 0.22;
      osc.connect(g);
      g.connect(this.droneGain);
      osc.start(now);
      return osc;
    });

    this.playTempleBell(523.25, 0.32);
    setTimeout(() => this.playTempleBell(659.25, 0.22), 550);

    this.bellTimer = window.setInterval(() => {
      if (!this.muted && this.running) {
        const notes = [523.25, 587.33, 659.25, 783.99];
        const note = notes[Math.floor(Math.random() * notes.length)];
        this.playTempleBell(note, 0.14);
      }
    }, 6800);
  }

  startAartiClaps() {
    this.stopAartiClaps();
    this.beatIndex = 0;
    this.playSoftClapAndManjira(true);
    // Synced directly to CartoonCharacter 0.58s clap animation
    this.clapTimer = window.setInterval(() => {
      if (!this.muted && this.running) {
        this.beatIndex += 1;
        this.playSoftClapAndManjira(this.beatIndex % 2 === 0);
      }
    }, 580);
  }

  stopAartiClaps() {
    if (this.clapTimer) {
      window.clearInterval(this.clapTimer);
      this.clapTimer = null;
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.42, now, 0.08);
    }
    return this.muted;
  }

  stop() {
    this.running = false;
    this.stopAartiClaps();
    if (this.bellTimer) {
      window.clearInterval(this.bellTimer);
      this.bellTimer = null;
    }
    if (this.droneOscs) {
      this.droneOscs.forEach((o) => {
        try {
          o.stop();
        } catch {}
      });
      this.droneOscs = null;
    }
  }
}

export const templeAudio = new TempleAudioEngine();
