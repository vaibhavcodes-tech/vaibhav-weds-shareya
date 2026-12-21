import { useState } from 'react';
import { motion } from 'framer-motion';
import { templeAudio } from '../utils/templeAudio';

/**
 * Interactive sculpted antique-brass Indian Mandir Ghant (hanging temple bell):
 * - Hangs from the top ceiling on a brass link chain
 * - Sways gently left & right continuously
 * - Tapping/clicking rings a real resonant mandir ghant sound, swings wide with damped physics,
 *   and radiates expanding golden sound-wave rings!
 */
export default function TempleBell({ className = '' }) {
  const [ringCount, setRingCount] = useState(0);

  const handleRing = (e) => {
    e.stopPropagation();
    setRingCount((n) => n + 1);
    templeAudio.playMandirBell();
  };

  return (
    <button
      type="button"
      onClick={handleRing}
      aria-label="Tap to ring the temple bell"
      title="Tap to ring Mandir Ghant"
      className={`group absolute top-0 left-1/2 z-40 -translate-x-1/2 cursor-pointer touch-manipulation select-none bg-transparent focus:outline-none ${className}`}
    >
      {/* Expanding golden sound-wave rings on every tap */}
      {ringCount > 0 && (
        <motion.span
          key={`wave-a-${ringCount}`}
          aria-hidden="true"
          initial={{ scale: 0.4, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none absolute top-[62%] left-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#FFE69A]/90 shadow-[0_0_16px_rgba(255,214,102,0.8)]"
        />
      )}
      {ringCount > 0 && (
        <motion.span
          key={`wave-b-${ringCount}`}
          aria-hidden="true"
          initial={{ scale: 0.3, opacity: 0.7 }}
          animate={{ scale: 2.1, opacity: 0 }}
          transition={{ duration: 1.1, delay: 0.14, ease: 'easeOut' }}
          className="pointer-events-none absolute top-[62%] left-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFF4CE]/85"
        />
      )}

      {/* Gentle continuous left-right sway wrapper */}
      <motion.div
        style={{ transformOrigin: 'top center' }}
        animate={
          ringCount > 0
            ? { rotate: [0, -28, 22, -15, 10, -6, 3, -1.5, 0] }
            : { rotate: [-6, 6, -6] }
        }
        key={`swing-${ringCount}`}
        transition={
          ringCount > 0
            ? { duration: 2.6, ease: 'easeOut' }
            : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
        }
        className="flex flex-col items-center"
      >
        {/* Brass Hanging Chain */}
        <svg width="64" height="92" viewBox="0 0 64 92" className="overflow-visible drop-shadow-[0_8px_16px_rgba(0,0,0,0.75)]">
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

          {/* Ceiling bracket & linked chain */}
          <rect x="27" y="-2" width="10" height="5" rx="2" fill="url(#ghantBrass)" />
          <ellipse cx="32" cy="7" rx="3" ry="5" fill="none" stroke="#E8BE63" strokeWidth="2.2" />
          <ellipse cx="32" cy="15" rx="2.4" ry="5" fill="none" stroke="#F6D884" strokeWidth="2.2" />
          <ellipse cx="32" cy="23" rx="3" ry="5" fill="none" stroke="#E8BE63" strokeWidth="2.2" />
          <ellipse cx="32" cy="31" rx="2.4" ry="4.5" fill="none" stroke="#F6D884" strokeWidth="2.2" />

          {/* Bell top finial ring & sculpted neck */}
          <circle cx="32" cy="37" r="4.5" fill="url(#ghantBrass)" stroke="#5E3908" strokeWidth="0.8" />
          <path
            d="M25 42 C25 39, 39 39, 39 42 L41 47 C48 53, 52 65, 56 76 C57 78.5, 55 81, 52 81 L12 81 C9 81, 7 78.5, 8 76 C12 65, 16 53, 23 47 Z"
            fill="url(#ghantBrass)"
            stroke="#5D3809"
            strokeWidth="1"
          />

          {/* Decorative etched temple bands */}
          <path d="M22 49 Q32 52 42 49" stroke="#6E440C" strokeWidth="1.3" fill="none" opacity="0.7" />
          <path d="M16 64 Q32 68 48 64" stroke="#6E440C" strokeWidth="1.4" fill="none" opacity="0.65" />
          <path d="M10 75 Q32 79 54 75" stroke="#FFF1BD" strokeWidth="1.2" fill="none" opacity="0.85" />

          {/* Bell mouth dark rim & swinging clapper inside */}
          <ellipse cx="32" cy="81" rx="22" ry="4.6" fill="url(#ghantInside)" stroke="#EBC369" strokeWidth="1" />
          <motion.circle
            cx="32"
            cy="83"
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
                : { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
            }
          />
        </svg>

        {/* Subtle golden breathing halo encouraging tap */}
        <span
          aria-hidden="true"
          className="pointer-events-none -mt-5 h-3 w-3 rounded-full bg-[#FFE698]/60 blur-[3px] transition group-hover:scale-125 group-hover:bg-[#FFF0B8]"
        />
      </motion.div>
    </button>
  );
}
