/**
 * Wedding Audio Engine:
 * - Slide 1: Soft royal welcome music (uses /music/welcome.mp3 if present, else warm synthesized Raag Bhupali flute/santoor bed)
 * - Slide 2: Devotional Ganpati Shloka ambience (uses /music/ganpati-shloka.mp3 if present, else serene OM drone + sacred shloka melody)
 * - Mandir Ghant tap: Automatically DUCKS background music smoothly down to ~14%, rings a rich resonant brass bell
 *   (or /music/bell.mp3 if present), then swells music softly back up after 3.8s.
 *
 * Keeps zero audio icons on screen and unlocks cleanly on first touch for iPhone Safari & Android Chrome.
 */

const BHUPALI_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

// Sacred slow devotional melodic cadence evoking "Vakratunda Mahakaya Suryakoti Samaprabha"
const SHLOKA_PHRASE = [
  // Vakratunda Mahakaya
  { f: 261.63, d: 0.72 }, { f: 293.66, d: 0.56 }, { f: 329.63, d: 0.72 }, { f: 329.63, d: 0.65 },
  { f: 293.66, d: 0.55 }, { f: 329.63, d: 0.65 }, { f: 392.0, d: 1.25 },
  // Suryakoti Samaprabha
  { f: 392.0, d: 0.65 }, { f: 440.0, d: 0.72 }, { f: 392.0, d: 0.6 }, { f: 329.63, d: 0.72 },
  { f: 293.66, d: 0.62 }, { f: 261.63, d: 1.5 },
  // Nirvighnam Kuru Me Deva
  { f: 293.66, d: 0.65 }, { f: 329.63, d: 0.7 }, { f: 392.0, d: 0.7 }, { f: 392.0, d: 0.65 },
  { f: 329.63, d: 0.6 }, { f: 293.66, d: 0.6 }, { f: 261.63, d: 1.15 },
  // Sarvakaryeshu Sarvada
  { f: 261.63, d: 0.6 }, { f: 293.66, d: 0.6 }, { f: 329.63, d: 0.68 }, { f: 293.66, d: 0.65 },
  { f: 261.63, d: 2.0 },
];

async function checkMp3(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.ok && (res.headers.get('content-type') || '').includes('audio');
  } catch {
    return false;
  }
}

class WeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.musicBus = null;
    this.duckGain = null;
    this.reverbSend = null;
    this.bellBus = null;

    this.scene = 'idle'; // 'idle' | 'welcome' | 'ganpati'
    this.isDucked = false;
    this.duckTimer = null;

    this.synthTimers = [];
    this.droneNodes = [];
    this.activeEl = null;
    this.activeFadeTimer = null;
    this.fileCache = {};
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      // Gentle master limiter so boosted mobile-friendly volumes stay warm with zero clipping
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -8;
      limiter.knee.value = 18;
      limiter.ratio.value = 4;
      limiter.attack.value = 0.005;
      limiter.release.value = 0.16;
      limiter.connect(ctx.destination);

      // Ducking bus wraps ALL background music
      this.duckGain = ctx.createGain();
      this.duckGain.gain.value = 1.0;
      this.duckGain.connect(limiter);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = 0.78;
      this.musicBus.connect(this.duckGain);

      // Dedicated bell bus bypasses ducking so Mandir Ghant ALWAYS rings loud & crystal clear!
      this.bellBus = ctx.createGain();
      this.bellBus.gain.value = 0.85;
      this.bellBus.connect(limiter);

      // Warm courtyard echo/reverb network for serene bansuri/temple bloom
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.36;
      const fb = ctx.createGain();
      fb.gain.value = 0.32;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1100;
      const wet = ctx.createGain();
      wet.gain.value = 0.32;

      delay.connect(lp);
      lp.connect(fb);
      fb.connect(delay);
      lp.connect(wet);
      wet.connect(this.musicBus);
      this.reverbSend = delay;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.activeEl && this.activeEl.paused) {
      this.activeEl.play().catch(() => {});
    }
    return this.ctx;
  }

  async hasFile(url) {
    if (url in this.fileCache) return this.fileCache[url];
    const ok = await checkMp3(url);
    this.fileCache[url] = ok;
    return ok;
  }

  clearSynth() {
    this.synthTimers.forEach((t) => window.clearTimeout(t));
    this.synthTimers = [];
    if (this.droneNodes.length > 0 && this.ctx) {
      const now = this.ctx.currentTime;
      const old = this.droneNodes;
      this.droneNodes = [];
      old.forEach(({ osc, gain }) => {
        try {
          gain.gain.cancelScheduledValues(now);
          gain.gain.setTargetAtTime(0.0001, now, 0.35);
          osc.stop(now + 1.4);
        } catch {}
      });
    }
  }

  stopActiveMp3(fadeMs = 900) {
    const el = this.activeEl;
    this.activeEl = null;
    if (!el) return;
    if (this.activeFadeTimer) {
      window.clearInterval(this.activeFadeTimer);
      this.activeFadeTimer = null;
    }
    const startVol = el.volume;
    const steps = 15;
    let i = 0;
    const iv = window.setInterval(() => {
      i += 1;
      el.volume = Math.max(0, startVol * (1 - i / steps));
      if (i >= steps) {
        window.clearInterval(iv);
        el.pause();
      }
    }, Math.max(20, Math.round(fadeMs / steps)));
  }

  startMp3(url, targetVol = 0.55) {
    this.stopActiveMp3(700);
    const el = new Audio(url);
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;
    this.activeEl = el;
    el.play()
      .then(() => {
        if (this.activeEl !== el) return;
        const steps = 18;
        let i = 0;
        this.activeFadeTimer = window.setInterval(() => {
          if (this.activeEl !== el) {
            window.clearInterval(this.activeFadeTimer);
            return;
          }
          i += 1;
          const duckMul = this.isDucked ? 0.16 : 1.0;
          el.volume = Math.min(1, targetVol * duckMul * (i / steps));
          if (i >= steps) {
            window.clearInterval(this.activeFadeTimer);
            this.activeFadeTimer = null;
          }
        }, 70);
      })
      .catch(() => {});
  }

  startDrone(freqs, gainLevel = 0.11) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      lp.type = 'lowpass';
      lp.frequency.value = 540;
      g.gain.setValueAtTime(0.0001, now);
      const target = idx === 0 ? gainLevel : gainLevel * 0.65;
      g.gain.setTargetAtTime(target, now, 0.9);

      osc.connect(lp);
      lp.connect(g);
      g.connect(this.musicBus);
      osc.start(now);
      this.droneNodes.push({ osc, gain: g });
    });
  }

  playSoftNote(freq, duration = 1.6, volume = 0.14, warm = false) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();

    // Gentle flute/vocal warmth (sine + quiet triangle octave/detune)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(warm ? freq * 0.5 : freq * 1.003, now);

    const g2 = ctx.createGain();
    g2.gain.value = warm ? 0.28 : 0.14;

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(warm ? 760 : 1280, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(volume, now + (warm ? 0.16 : 0.09));
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(lp);
    osc2.connect(g2);
    g2.connect(lp);
    lp.connect(g);
    g.connect(this.musicBus);
    g.connect(this.reverbSend);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.08);
    osc2.stop(now + duration + 0.08);
  }

  async playWelcomeMusic() {
    if (this.scene === 'welcome' && (this.synthTimers.length > 0 || this.activeEl)) {
      this.ensureContext();
      return;
    }
    this.scene = 'welcome';
    this.ensureContext();
    this.clearSynth();

    if (await this.hasFile('/music/welcome.mp3')) {
      if (this.scene !== 'welcome') return;
      this.startMp3('/music/welcome.mp3', 0.45);
      return;
    }
    if (this.scene !== 'welcome') return;

    this.stopActiveMp3(400);
    // Warm soft royal welcome tanpura drone + dreamy Raag Bhupali flute notes
    this.startDrone([130.81, 196.0, 261.63], 0.14);

    const motif = [0, 2, 3, 5, 3, 2, 1, 2, 3, 4, 3, 2, 0];
    let idx = 0;
    const step = () => {
      if (this.scene !== 'welcome') return;
      const note = BHUPALI_NOTES[motif[idx % motif.length]];
      this.playSoftNote(note, 2.3, 0.24, false);
      // Occasional soft lower harmonic bloom
      if (idx % 3 === 0) {
        this.playSoftNote(note * 0.5, 2.9, 0.12, true);
      }
      idx += 1;
      const waitMs = idx % 4 === 0 ? 1900 : 1240;
      this.synthTimers.push(window.setTimeout(step, waitMs));
    };
    this.synthTimers.push(window.setTimeout(step, 350));
  }

  async playGanpatiShlokaMusic() {
    if (this.scene === 'ganpati' && (this.synthTimers.length > 0 || this.activeEl)) {
      this.ensureContext();
      return;
    }
    this.scene = 'ganpati';
    this.ensureContext();
    this.clearSynth();

    if (await this.hasFile('/music/ganpati-shloka.mp3')) {
      if (this.scene !== 'ganpati') return;
      this.startMp3('/music/ganpati-shloka.mp3', 0.58);
      return;
    }
    if (this.scene !== 'ganpati') return;

    this.stopActiveMp3(650);
    // Deeper sacred OM / tanpura drone + slow meditative Vakratunda Mahakaya melodic chanting cadence
    this.startDrone([130.81, 196.0, 261.63, 262.15], 0.17);

    let idx = 0;
    const step = () => {
      if (this.scene !== 'ganpati') return;
      const p = SHLOKA_PHRASE[idx % SHLOKA_PHRASE.length];
      this.playSoftNote(p.f, p.d * 1.48, 0.3, true);
      idx += 1;
      const pauseMs = idx % SHLOKA_PHRASE.length === 0 ? 2100 : p.d * 980;
      this.synthTimers.push(window.setTimeout(step, pauseMs));
    };
    this.synthTimers.push(window.setTimeout(step, 520));
  }

  /**
   * Smoothly lowers background music volume (ducking) while the brass Mandir Ghant rings,
   * then softly restores music volume once the resonant bell shimmer settles.
   */
  async ringBellWithDucking() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    this.isDucked = true;

    // 1. Duck synthesized background music smoothly to 12%
    if (this.duckGain) {
      this.duckGain.gain.cancelScheduledValues(now);
      this.duckGain.gain.setTargetAtTime(0.12, now, 0.08);
    }
    // Duck active MP3 music smoothly too
    if (this.activeEl) {
      const targetDuck = this.scene === 'ganpati' ? 0.1 : 0.08;
      this.activeEl.volume = Math.min(this.activeEl.volume, targetDuck);
    }

    // 2. Ring real /music/bell.mp3 if available, else rich synthesized brass Mandir Ghant
    if (await this.hasFile('/music/bell.mp3')) {
      const bell = new Audio('/music/bell.mp3');
      bell.volume = 0.92;
      bell.play().catch(() => {});
    } else {
      // Metallic striker ping
      const ping = ctx.createOscillator();
      const pingGain = ctx.createGain();
      ping.type = 'triangle';
      ping.frequency.setValueAtTime(1920, now);
      ping.frequency.exponentialRampToValueAtTime(980, now + 0.045);
      pingGain.gain.setValueAtTime(0.24, now);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      ping.connect(pingGain);
      pingGain.connect(this.bellBus);
      ping.start(now);
      ping.stop(now + 0.07);

      // Authentic thick bronze temple bell harmonic series with long warm shimmer decay
      const fundamental = 440;
      const partials = [
        { ratio: 1.0, amp: 0.6, decay: 5.2 },
        { ratio: 1.004, amp: 0.25, decay: 4.8 },
        { ratio: 2.0, amp: 0.32, decay: 3.9 },
        { ratio: 2.756, amp: 0.22, decay: 2.8 },
        { ratio: 4.07, amp: 0.13, decay: 1.9 },
        { ratio: 5.42, amp: 0.06, decay: 1.2 },
      ];

      partials.forEach(({ ratio, amp, decay }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(fundamental * ratio, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(amp * 0.62, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
        osc.connect(gain);
        gain.connect(this.bellBus);
        osc.start(now);
        osc.stop(now + decay + 0.08);
      });
    }

    // 3. Smoothly restore background music volume after the bell rings out (3.8s)
    if (this.duckTimer) window.clearTimeout(this.duckTimer);
    this.duckTimer = window.setTimeout(() => {
      this.isDucked = false;
      if (this.ctx && this.duckGain) {
        this.duckGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.duckGain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.65);
      }
      if (this.activeEl) {
        const target = this.scene === 'ganpati' ? 0.58 : 0.45;
        const el = this.activeEl;
        const start = el.volume;
        let i = 0;
        const iv = window.setInterval(() => {
          if (this.isDucked || this.activeEl !== el) {
            window.clearInterval(iv);
            return;
          }
          i += 1;
          el.volume = Math.min(target, start + (target - start) * (i / 14));
          if (i >= 14) window.clearInterval(iv);
        }, 65);
      }
    }, 3800);
  }

  stopAll() {
    this.scene = 'idle';
    if (this.duckTimer) {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    this.clearSynth();
    this.stopActiveMp3(400);
  }
}

export const weddingAudio = new WeddingAudioEngine();
