import { motion } from 'framer-motion';

/**
 * Traditional sculpted antique-brass diya with gradual lighting animation.
 */
export default function BrassDiya({ lit = false, delay = 0, size = 'md', className = '' }) {
  const dims = size === 'sm' ? 'w-7 h-7 sm:w-8 sm:h-8' : size === 'lg' ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-9 h-9 sm:w-10 sm:h-10';

  return (
    <div className={`relative inline-flex items-end justify-center ${dims} ${className}`}>
      {/* Warm golden halo behind lit flame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={lit ? { opacity: [0.65, 0.95, 0.72], scale: [0.95, 1.18, 1] } : { opacity: 0, scale: 0.4 }}
        transition={{
          opacity: { duration: 2.2, delay, repeat: lit ? Infinity : 0, ease: 'easeInOut' },
          scale: { duration: 2.2, delay, repeat: lit ? Infinity : 0, ease: 'easeInOut' },
        }}
        className="pointer-events-none absolute bottom-[34%] left-1/2 h-[145%] w-[145%] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,232,140,0.85) 0%, rgba(255,158,36,0.42) 38%, rgba(217,112,18,0) 72%)',
        }}
      />

      {/* Flickering teardrop flame */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        animate={lit ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-[44%] left-1/2 z-10 h-[52%] w-[28%] -translate-x-1/2"
      >
        <div
          className="diya-flame absolute inset-0 left-1/2 h-full w-full rounded-[50%_50%_50%_50%_/_68%_68%_32%_32%]"
          style={{
            background:
              'linear-gradient(to top, #FF7A00 0%, #FFC93C 45%, #FFF8D6 92%)',
            boxShadow: '0 0 12px rgba(255, 200, 70, 0.95)',
          }}
        />
      </motion.div>

      {/* Brass diya bowl */}
      <svg viewBox="0 0 64 36" className="relative z-10 h-[52%] w-full drop-shadow-[0_4px_8px_rgba(0,0,0,0.75)]">
        <defs>
          <linearGradient id="brassBowl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE89E" />
            <stop offset="45%" stopColor="#C9963A" />
            <stop offset="100%" stopColor="#6D4710" />
          </linearGradient>
        </defs>
        <ellipse cx="32" cy="14" rx="22" ry="6" fill="#4A2D0B" stroke="#E8C26A" strokeWidth="1.2" />
        <path
          d="M8 14 C10 29, 20 33, 32 33 C44 33, 54 29, 56 14 L51 14 C48 21, 41 24, 32 24 C23 24, 16 21, 13 14 Z"
          fill="url(#brassBowl)"
        />
        <ellipse cx="32" cy="33" rx="11" ry="2.2" fill="#5D3B0B" />
        <path d="M29 13 Q32 8 35 13 Z" fill="#2A1606" />
      </svg>
    </div>
  );
}
