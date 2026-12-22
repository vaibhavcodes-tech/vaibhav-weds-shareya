/**
 * Wedding Audio Engine (Real License-Free MP3 Tracks + Resonant Brass Mandir Ghant):
 * - Slide 1 (on load/reload): Soft Indian bansuri wedding welcome music (/music/welcome.mp3, CC BY-SA 3.0)
 * - Door tap -> Slide 2: Real chanted Ganpati Gayatri Shloka (/music/ganpati-shloka.mp3, Public Domain)
 *   starts SYNCHRONOUSLY inside the user's tap gesture so iPhone Safari & Android Chrome play immediately!
 * - Mandir Ghant tap: Smoothly ducks the shloka volume down to ~14%, rings a resonant antique brass
 *   temple bell (Web Audio harmonic synthesis), then gently swells the shloka back up after 3.8s.
 *
 * Keeps zero audio icons on screen.
 */

const WELCOME_URL = '/music/welcome.mp3';
const SHLOKA_URL = '/music/ganpati-shloka.mp3';

const WELCOME_TARGET_VOL = 0.42;
const SHLOKA_TARGET_VOL = 0.68;

class WeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.bellBus = null;

    this.welcomeEl = null;
    this.shlokaEl = null;
    this.fadeTimers = { welcome: null, shloka: null };

    this.scene = 'idle'; // 'idle' | 'welcome' | 'shloka'
    this.isDucked = false;
    this.duckTimer = null;
  }

  ensureElements() {
    if (typeof window === 'undefined') return;

    if (!this.welcomeEl) {
      const el = new Audio(WELCOME_URL);
      el.loop = true;
      el.preload = 'auto';
      el.playsInline = true;
      el.volume = 0;
      this.welcomeEl = el;
    }

    if (!this.shlokaEl) {
      const el = new Audio(SHLOKA_URL);
      el.loop = true;
      el.preload = 'auto';
      el.playsInline = true;
      el.volume = 0;
      this.shlokaEl = el;
    }
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -8;
      limiter.knee.value = 18;
      limiter.ratio.value = 4;
      limiter.attack.value = 0.005;
      limiter.release.value = 0.16;
      limiter.connect(ctx.destination);

      this.bellBus = ctx.createGain();
      this.bellBus.gain.value = 0.88;
      this.bellBus.connect(limiter);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  fadeAudio(key, el, toVol, durationMs = 900, pauseAtZero = false) {
    if (!el) return;
    if (this.fadeTimers[key]) {
      window.clearInterval(this.fadeTimers[key]);
      this.fadeTimers[key] = null;
    }

    const startVol = el.volume;
    const steps = Math.max(1, Math.round(durationMs / 45));
    let i = 0;

    this.fadeTimers[key] = window.setInterval(() => {
      i += 1;
      const t = Math.min(1, i / steps);
      el.volume = Math.max(0, Math.min(1, startVol + (toVol - startVol) * t));
      if (t >= 1) {
        window.clearInterval(this.fadeTimers[key]);
        this.fadeTimers[key] = null;
        if (pauseAtZero && toVol <= 0.001) {
          el.pause();
        }
      }
    }, 45);
  }

  /**
   * Starts soft Indian bansuri wedding music on load/reload.
   * Called synchronously so browsers that allow autoplay start immediately,
   * and retried automatically on the user's very first interaction if blocked.
   */
  playWelcomeMusic() {
    this.ensureElements();
    this.scene = 'welcome';
    this.isDucked = false;

    const welcome = this.welcomeEl;
    const shloka = this.shlokaEl;

    if (shloka && !shloka.paused) {
      this.fadeAudio('shloka', shloka, 0, 700, true);
    }

    if (!welcome) return;
    if (!welcome.paused) {
      this.fadeAudio('welcome', welcome, WELCOME_TARGET_VOL, 650, false);
      return;
    }

    welcome.volume = 0;
    const p = welcome.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (this.scene !== 'welcome') return;
        this.fadeAudio('welcome', welcome, WELCOME_TARGET_VOL, 1200, false);
      }).catch(() => {});
    }
  }

  /**
   * Starts the real chanted Ganpati Shloka song IMMEDIATELY when tapping to open the door.
   * Synchronous play() inside the click/tap handler guarantees instant playback on iOS & Android.
   */
  playGanpatiShlokaMusic() {
    this.ensureElements();
    this.ensureContext();
    this.scene = 'shloka';
    this.isDucked = false;

    const welcome = this.welcomeEl;
    const shloka = this.shlokaEl;

    // Crossfade welcome bansuri out smoothly as the palace doors swing wide open
    if (welcome && !welcome.paused) {
      this.fadeAudio('welcome', welcome, 0, 900, true);
    }

    if (!shloka) return;
    if (shloka.paused) {
      try {
        shloka.currentTime = 0;
      } catch {}
      shloka.volume = 0.05;
      const p = shloka.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (this.scene !== 'shloka') return;
          const target = this.isDucked ? 0.1 : SHLOKA_TARGET_VOL;
          this.fadeAudio('shloka', shloka, target, 850, false);
        }).catch(() => {});
      }
    } else {
      const target = this.isDucked ? 0.1 : SHLOKA_TARGET_VOL;
      this.fadeAudio('shloka', shloka, target, 650, false);
    }
  }

  /**
   * Unlocks/resumes current scene's music on first browser gesture if autoplay was blocked.
   */
  unlockOnGesture() {
    this.ensureContext();
    if (this.scene === 'welcome' && this.welcomeEl && this.welcomeEl.paused) {
      this.playWelcomeMusic();
    } else if (this.scene === 'shloka' && this.shlokaEl && this.shlokaEl.paused) {
      this.playGanpatiShlokaMusic();
    }
  }

  /**
   * Smoothly lowers shloka song volume (ducking) while the brass Mandir Ghant rings,
   * then swells the shloka gently back up after the bell shimmer settles.
   */
  ringBellWithDucking() {
    const ctx = this.ensureContext();
    this.isDucked = true;

    // 1. Smoothly duck background shloka (or welcome) track
    if (this.scene === 'shloka' && this.shlokaEl && !this.shlokaEl.paused) {
      this.fadeAudio('shloka', this.shlokaEl, 0.1, 180, false);
    } else if (this.welcomeEl && !this.welcomeEl.paused) {
      this.fadeAudio('welcome', this.welcomeEl, 0.08, 180, false);
    }

    // 2. Authentic thick bronze Mandir Ghant chime (loud, resonant, crisp harmonics)
    if (ctx && this.bellBus) {
      const now = ctx.currentTime;

      const ping = ctx.createOscillator();
      const pingGain = ctx.createGain();
      ping.type = 'triangle';
      ping.frequency.setValueAtTime(1920, now);
      ping.frequency.exponentialRampToValueAtTime(980, now + 0.045);
      pingGain.gain.setValueAtTime(0.26, now);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
      ping.connect(pingGain);
      pingGain.connect(this.bellBus);
      ping.start(now);
      ping.stop(now + 0.07);

      const fundamental = 440;
      const partials = [
        { ratio: 1.0, amp: 0.62, decay: 5.2 },
        { ratio: 1.004, amp: 0.26, decay: 4.8 },
        { ratio: 2.0, amp: 0.34, decay: 3.9 },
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
        gain.gain.exponentialRampToValueAtTime(amp * 0.64, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
        osc.connect(gain);
        gain.connect(this.bellBus);
        osc.start(now);
        osc.stop(now + decay + 0.08);
      });
    }

    // 3. Smoothly restore shloka volume after the bell rings out (3.8s)
    if (this.duckTimer) window.clearTimeout(this.duckTimer);
    this.duckTimer = window.setTimeout(() => {
      this.isDucked = false;
      if (this.scene === 'shloka' && this.shlokaEl && !this.shlokaEl.paused) {
        this.fadeAudio('shloka', this.shlokaEl, SHLOKA_TARGET_VOL, 1200, false);
      } else if (this.scene === 'welcome' && this.welcomeEl && !this.welcomeEl.paused) {
        this.fadeAudio('welcome', this.welcomeEl, WELCOME_TARGET_VOL, 1200, false);
      }
    }, 3800);
  }

  stopAll() {
    this.scene = 'idle';
    this.isDucked = false;
    if (this.duckTimer) {
      window.clearTimeout(this.duckTimer);
      this.duckTimer = null;
    }
    this.fadeAudio('welcome', this.welcomeEl, 0, 350, true);
    this.fadeAudio('shloka', this.shlokaEl, 0, 350, true);
  }
}

export const weddingAudio = new WeddingAudioEngine();
