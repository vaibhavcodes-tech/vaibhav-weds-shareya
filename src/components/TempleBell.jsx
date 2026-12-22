import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Plays a single warm, resonant brass Indian Mandir Ghant chime (Web Audio API).
 * Triggered ONLY when the guest taps/touches the temple bell inside Ganpati Mandir.
 */
function playMandirBell(ctxRef) {
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  if (!ctxRef.current) {
    ctxRef.current = new AudioCtx();
  }
  const ctx = ctxRef.current;
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.55;
  master.connect(ctx.destination);

  // Subtle brass striker clink
  const ping = ctx.createOscillator();
  const pingGain = ctx.createGain();
  ping.type = 'triangle';
  ping.frequency.setValueAtTime(1920, now);
  ping.frequency.exponentialRampToValueAtTime(980, now + 0.045);
  pingGain.gain.setValueAtTime(0.22, now);
  pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
  ping.connect(pingGain);
  pingGain.connect(master);
  ping.start(now);
  ping.stop(now + 0.07);

  // Rich bronze temple bell harmonics with long warm shimmer decay
  const fundamental = 440;
  const partials = [
    { ratio: 1.0, amp: 0.56, decay: 5.0 },
    { ratio: 1.004, amp: 0.24, decay: 4.6 },
    { ratio: 2.0, amp: 0.3, decay: 3.7 },
    { ratio: 2.756, amp: 0.2, decay: 2.7 },
    { ratio: 4.07, amp: 0.12, decay: 1.8 },
    { ratio: 5.42, amp: 0.06, decay: 1.1 },
  ];

  partials.forEach(({ ratio, amp, decay }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fundamental * ratio, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(amp * 0.58, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + decay + 0.08);
  });
}

/**
 * Interactive sculpted antique-brass Indian Mandir Ghant (hanging temple bell):
 * - Longer ornate brass link chain hanging down gracefully right above Ganpati Bappa's crown
 * - Sways gently left & right continuously
 * - Subtle wordless pulsing golden dot & ripple rings (matching the door touch indicator!)
 * - Tapping swings wide with damped physics, expanding golden wave rings, and resonant bell sound
 */
export default function TempleBell({ className = '' }) {
  const [ringCount, setRingCount] = useState(0);
  const audioCtxRef = useRef(null);

  const handleRing = (e) => {
    e.stopPropagation();
    setRingCount((n) => n + 1);
    playMandirBell(audioCtxRef);
  };

  return (
    <button
      type="button"
      onClick={handleRing}
      aria-label="Tap to ring the temple bell"
      title="Tap to ring Mandir Ghant"
      className={`group absolute top-0 left-1/2 z-40 -translate-x-1/2 cursor-pointer touch-manipulation select-none bg-transparent px-4 pb-3 focus:outline-none ${className}`}
    >
      {/* Expanding golden sound-wave rings on every tap */}
      {ringCount > 0 && (
        <motion.span
          key={`wave-a-${ringCount}`}
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 3.1, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none absolute top-[78%] left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFE69A]/90 shadow-[0_0_18px_rgba(255,214,102,0.85)]"
        />
      )}
      {ringCount > 0 && (
        <motion.span
          key={`wave-b-${ringCount}`}
          aria-hidden="true"
          initial={{ scale: 0.3, opacity: 0.72 }}
          animate={{ scale: 2.3, opacity: 0 }}
          transition={{ duration: 1.15, delay: 0.14, ease: 'easeOut' }}
          className="pointer-events-none absolute top-[78%] left-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFF4CE]/85"
        />
      )}

      {/* Gentle continuous left-right sway wrapper */}
      <motion.div
        style={{ transformOrigin: 'top center' }}
        animate={
          ringCount > 0
            ? { rotate: [0, -24, 19, -13, 8, -4, 2, -1, 0] }
            : { rotate: [-4.5, 4.5, -4.5] }
        }
        key={`swing-${ringCount}`}
        transition={
          ringCount > 0
            ? { duration: 2.6, ease: 'easeOut' }
            : { duration: 4.1, repeat: Infinity, ease: 'easeInOut' }
        }
        className="relative flex flex-col items-center"
      >
        {/* Longer sculpted brass hanging chain + temple bell (scales smoothly to stay above crown on all phones) */}
        <svg
          viewBox="0 0 64 172"
          className="h-[clamp(92px,15.5dvh,142px)] w-auto overflow-visible drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]"
        >
          <defs>
            <linearGradient id="ghantBrass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7A4F10" />
              <stop offset="28%" stopColor="#FFE69A" />
              <stop offset="52%" stopColor="#D69E36" />
              <stop offset="78%" stopColor="#FFF0BA" />
              <stop offset="100%" stopColor="#6B420A" />
            </linearGradient>
            <linearGradient id="ghantInside" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B2106" />
              <stop offset="100%" stopColor="#8F6118" />
            </linearGradient>
          </defs>

          {/* Ceiling bracket & extended linked brass chain */}
          <rect x="27" y="-2" width="10" height="5" rx="2" fill="url(#ghantBrass)" />
          {[7, 17, 27, 37, 47, 57, 67, 77, 87, 97, 107].map((cy, idx) => (
            <ellipse
              key={cy}
              cx="32"
              cy={cy}
              rx={idx % 2 === 0 ? 3.2 : 2.2}
              ry="5.8"
              fill="none"
              stroke={idx % 2 === 0 ? '#E8BE63' : '#F8DC8E'}
              strokeWidth="2.3"
            />
          ))}

          {/* Bell top finial ring & sculpted body */}
          <circle cx="32" cy="117" r="4.6" fill="url(#ghantBrass)" stroke="#5E3908" strokeWidth="0.8" />
          <path
            d="M25 122 C25 119, 39 119, 39 122 L41 127 C48 133, 52 145, 56 156 C57 158.5, 55 161, 52 161 L12 161 C9 161, 7 158.5, 8 156 C12 145, 16 133, 23 127 Z"
            fill="url(#ghantBrass)"
            stroke="#5D3809"
            strokeWidth="1"
          />

          {/* Decorative etched temple bands */}
          <path d="M22 129 Q32 132 42 129" stroke="#6E440C" strokeWidth="1.3" fill="none" opacity="0.7" />
          <path d="M16 144 Q32 148 48 144" stroke="#6E440C" strokeWidth="1.4" fill="none" opacity="0.65" />
          <path d="M10 155 Q32 159 54 155" stroke="#FFF1BD" strokeWidth="1.2" fill="none" opacity="0.85" />

          {/* Bell mouth dark rim & swinging clapper inside */}
          <ellipse cx="32" cy="161" rx="22" ry="4.6" fill="url(#ghantInside)" stroke="#EBC369" strokeWidth="1" />
          <motion.circle
            cx="32"
            cy="163"
            r="4.2"
            fill="url(#ghantBrass)"
            stroke="#543106"
            strokeWidth="0.8"
            animate={
              ringCount > 0
                ? { cx: [32, 42, 22, 39, 25, 36, 29, 32] }
                : { cx: [30, 34, 30] }
            }
            transition={
              ringCount > 0
                ? { duration: 2.3, ease: 'easeOut' }
                : { duration: 4.1, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </svg>

        {/* Wordless golden touch-ripple indicator (matches the door tap indicator!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[82%] left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <motion.span
            className="absolute top-1/2 left-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFE59C]/80"
            animate={{ scale: [0.55, 1.9], opacity: [0.85, 0] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.span
            className="absolute top-1/2 left-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFF3CB]/70"
            animate={{ scale: [0.55, 1.9], opacity: [0.7, 0] }}
            transition={{ duration: 2.1, delay: 0.9, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.span
            className="block h-2.5 w-2.5 rounded-full bg-[#FFF2C4] shadow-[0_0_14px_rgba(255,216,102,0.95),0_0_24px_rgba(244,180,58,0.65)]"
            animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </button>
  );
}
