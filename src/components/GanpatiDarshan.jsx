import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import ganpatiMandir from '../assets/ganpati-mandir.jpg';
import { WEDDING_TEXT } from '../data/weddingData';
import BrassDiya from './BrassDiya';

/**
 * Divine inner Hindu Mandir scene revealed after passing through the Rajwadi gate:
 * - Gradual slow camera settle toward Ganpati Bappa
 * - 8 traditional brass diyas lighting up sequentially one by one
 * - Soft heavenly golden aura & subtle bell-sway highlight
 * - Sacred Hindi & English blessings
 */
export default function GanpatiDarshan({ onReplay }) {
  const [litCount, setLitCount] = useState(0);

  // Gradually light up all 8 brass diyas one by one
  useEffect(() => {
    const timers = [];
    for (let i = 1; i <= 8; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 500 + i * 380));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const diyaPositions = [
    // Left arc
    { id: 1, left: '10%', bottom: '18.5%', size: 'sm' },
    { id: 2, left: '22%', bottom: '16.5%', size: 'md' },
    { id: 3, left: '34%', bottom: '15%', size: 'md' },
    { id: 4, left: '44.5%', bottom: '14.2%', size: 'lg' },
    // Right arc (mirror)
    { id: 5, left: '55.5%', bottom: '14.2%', size: 'lg' },
    { id: 6, left: '66%', bottom: '15%', size: 'md' },
    { id: 7, left: '78%', bottom: '16.5%', size: 'md' },
    { id: 8, left: '90%', bottom: '18.5%', size: 'sm' },
  ];

  return (
    <motion.section
      key="ganpati-darshan"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]"
    >
      {/* Warm surrounding sanctuary glow on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(255, 200, 92, 0.25) 0%, rgba(86, 18, 28, 0.48) 46%, #120206 90%)',
        }}
      />

      {/* Mandir Frame */}
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[540px] flex-1 overflow-hidden sm:my-4 sm:flex-none sm:rounded-[28px] sm:border sm:border-[#E4BE6D]/45 sm:shadow-[0_30px_90px_rgba(0,0,0,0.88)]"
        style={{
          aspectRatio: '9 / 16',
          maxHeight: '100dvh',
        }}
      >
        <img
          src={ganpatiMandir}
          alt="Divine Ganpati Bappa inside traditional Hindu Mandir"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />

        {/* Heavenly breathing divine halo behind Ganpati Bappa's crown */}
        <div
          aria-hidden="true"
          className="divine-glow-breathe pointer-events-none absolute top-[26%] left-1/2 h-[48%] w-[86%] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 236, 162, 0.38) 0%, rgba(242, 178, 56, 0.14) 44%, transparent 72%)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Subtle golden light beams from top */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[55%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,228,150,0.22) 0%, rgba(255,198,90,0.06) 55%, transparent 100%)',
          }}
        />

        {/* Top dark soft vignette for sacred title contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[25%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(22, 4, 8, 0.84) 0%, rgba(30, 6, 10, 0.42) 55%, transparent 100%)',
          }}
        />

        {/* Bottom warm maroon floor glow anchoring the lit diyas & subtitle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
          style={{
            background:
              'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(38, 8, 13, 0.62) 52%, transparent 100%)',
          }}
        />

        {/* Sacred Opening Invocations */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[4.5%] z-20 flex flex-col items-center px-5 text-center"
        >
          <div className="mb-1 flex items-center gap-2 text-[#F5D688]">
            <Sparkles className="h-3 w-3" />
            <span className="h-px w-8 bg-gradient-to-r from-[#F5D688] to-transparent" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FFF0BE]" />
            <span className="h-px w-8 bg-gradient-to-l from-[#F5D688] to-transparent" />
            <Sparkles className="h-3 w-3" />
          </div>

          <h2 className="font-hindi text-royal-gold-shimmer text-[2rem] leading-[1.32] font-bold sm:text-[2.45rem]">
            {WEDDING_TEXT.ganpatiHindi}
          </h2>
          <p className="font-hindi text-royal-gold mt-0.5 text-[1.15rem] font-semibold tracking-wide sm:text-[1.35rem]">
            {WEDDING_TEXT.ganpatiMorya}
          </p>
        </motion.div>

        {/* 8 Traditional Brass Diyas lighting up gradually in front of Ganpati Bappa */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {diyaPositions.map((d, idx) => (
            <div
              key={d.id}
              className="absolute -translate-x-1/2"
              style={{ left: d.left, bottom: d.bottom }}
            >
              <BrassDiya lit={litCount >= idx + 1} size={d.size} delay={0.05} />
            </div>
          ))}
        </div>

        {/* Bottom Blessing Message & Replay Control */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 bottom-[3%] z-30 flex flex-col items-center gap-3 px-5 text-center"
        >
          <p className="font-serif-royal text-[1.22rem] italic tracking-wide text-[#FFF1CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-[1.38rem]">
            {WEDDING_TEXT.ganpatiSubtitle}
          </p>

          <p className="font-cinzel text-[10px] font-semibold tracking-[0.28em] uppercase text-[#E4BE6D]/95 sm:text-[11px]">
            {WEDDING_TEXT.coupleTitle}
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="mt-1 inline-flex min-h-[42px] cursor-pointer touch-manipulation items-center gap-2 rounded-full border border-[#E4BE6D]/55 bg-[#20050A]/80 px-5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16] active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Entrance</span>
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
