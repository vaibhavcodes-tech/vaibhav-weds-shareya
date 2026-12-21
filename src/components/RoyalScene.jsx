import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DoorOpen, RotateCcw, Sparkles } from 'lucide-react';
import palaceCutout from '../assets/palace-3d-cutout.webp';
import door3d from '../assets/door-3d.jpg';
import mandir3d from '../assets/mandir-3d.jpg';
import familyLeft from '../assets/family-left.webp';
import familyCenter from '../assets/family-center.webp';
import familyRight from '../assets/family-right.webp';
import { WEDDING_TEXT } from '../data/weddingData';
import BrassDiya from './BrassDiya';

const DIYA_POSITIONS = [
  { id: 1, left: '11%', bottom: '28%', size: 'sm' },
  { id: 2, left: '23%', bottom: '26%', size: 'md' },
  { id: 3, left: '34%', bottom: '24.5%', size: 'md' },
  { id: 4, left: '44%', bottom: '23.6%', size: 'lg' },
  { id: 5, left: '56%', bottom: '23.6%', size: 'lg' },
  { id: 6, left: '66%', bottom: '24.5%', size: 'md' },
  { id: 7, left: '77%', bottom: '26%', size: 'md' },
  { id: 8, left: '89%', bottom: '28%', size: 'sm' },
];

/**
 * Tiny golden spark burst floating softly above family members during joyful aarti clapping.
 */
function ClapSparkles({ active, leftPct, bottomPct }) {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-30 -translate-x-1/2"
      style={{ left: leftPct, bottom: bottomPct }}
    >
      {[
        { x: -14, y: -12, d: 0 },
        { x: 0, y: -18, d: 0.12 },
        { x: 14, y: -12, d: 0.06 },
      ].map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#FFF0A6] shadow-[0_0_10px_#FFD056]"
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.4, 0.4], x: [0, s.x], y: [0, s.y] }}
          transition={{ duration: 0.58, repeat: Infinity, delay: s.d, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/**
 * Single continuous cinematic Pixar/3D-animated experience:
 * closed -> opening -> walking -> mandir (sub-stages: arrive -> diya -> pray -> clap)
 * ZERO abrupt scene cuts and ZERO clashing flat SVGs — 100% cohesive 3D animated film art.
 */
export default function RoyalScene({ phase, mandirStage, onOpenDoor, onReplay }) {
  const [litCount, setLitCount] = useState(0);

  const isClosed = phase === 'closed';
  const isOpening = phase === 'opening';
  const isWalking = phase === 'walking';
  const isMandir = phase === 'mandir';

  const isDiya = isMandir && mandirStage === 'diya';
  const isPray = isMandir && mandirStage === 'pray';
  const isClap = isMandir && mandirStage === 'clap';

  // Light up 8 brass diyas sequentially during Deep Pragatya
  useEffect(() => {
    if (!isMandir) {
      setLitCount(0);
      return;
    }
    const timers = [];
    for (let i = 1; i <= 8; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 900 + i * 320));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isMandir]);

  // Subtle natural life/ritual motion shared by all 3 cohesive 3D family cutouts
  const getGroupMotion = (delay = 0) => {
    if (isClap) {
      return {
        y: [0, -6, 0, -6, 0],
        rotate: [-1.2, 1.2, -1.2],
        transition: {
          y: { duration: 0.58, repeat: Infinity, ease: 'easeInOut', delay },
          rotate: { duration: 1.16, repeat: Infinity, ease: 'easeInOut', delay },
        },
      };
    }
    if (isPray) {
      return {
        y: [0, -2, 0],
        rotate: [-1.6, 1.6, -1.6],
        transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay },
      };
    }
    return {
      y: [0, -2.5, 0],
      transition: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay },
    };
  };

  const mandirBanner =
    isDiya
      ? WEDDING_TEXT.deepPragatyaLabel
      : isPray
        ? WEDDING_TEXT.prayLabel
        : isClap
          ? WEDDING_TEXT.clapLabel
          : 'Welcome to Ganpati Darshan...';

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]">
      {/* Warm royal twilight ambience on wide screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(224, 174, 76, 0.22) 0%, rgba(74, 14, 24, 0.48) 46%, #120206 90%)',
        }}
      />

      {/* Shared 9:16 Cinema Frame */}
      <div
        className="relative w-full max-w-[540px] flex-1 overflow-hidden sm:my-4 sm:flex-none sm:rounded-[28px] sm:border sm:border-[#E4BE6D]/40 sm:shadow-[0_32px_96px_rgba(0,0,0,0.88)]"
        style={{ aspectRatio: '9 / 16', maxHeight: '100dvh' }}
      >
        {/* ============================================================== */}
        {/* LAYER A: CONTINUOUS ENTRANCE (Rajwadi Palace + 3D Doors + Walk) */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-20 overflow-hidden"
          style={{ transformOrigin: '50% 65.5%' }}
          animate={
            isMandir
              ? { scale: 3.5, opacity: 0, pointerEvents: 'none' }
              : isWalking
                ? { scale: 1.38, opacity: 1 }
                : isOpening
                  ? { scale: 1.08, opacity: 1 }
                  : { scale: 1, opacity: 1 }
          }
          transition={
            isMandir
              ? { duration: 1.35, ease: [0.45, 0.05, 0.55, 0.95] }
              : isWalking
                ? { duration: 2.35, ease: [0.28, 0.05, 0.55, 0.95] }
                : { duration: 1.65, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Inner glowing Ganpati preview seen right inside the opening scalloped arch */}
          <motion.div
            className="absolute overflow-hidden bg-[#1C0409]"
            style={{ left: '36.4%', top: '51.8%', width: '27.2%', height: '26.6%' }}
            animate={{
              filter: isOpening || isWalking ? 'brightness(1.18)' : 'brightness(0.4)',
            }}
            transition={{ duration: 1.25 }}
          >
            <img
              src={mandir3d}
              alt="Inner Ganpati Mandir"
              className="h-full w-full scale-[1.16] object-cover object-center"
              draggable={false}
            />
            <motion.div
              aria-hidden="true"
              animate={{ opacity: isOpening ? 0.55 : isWalking ? 0.85 : 0 }}
              transition={{ duration: 1.0 }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 48%, rgba(255,244,196,0.72) 0%, rgba(242,188,78,0.28) 52%, transparent 82%)',
              }}
            />
          </motion.div>

          {/* Two 3D Hinged Carved Wooden Gate Panels */}
          <div
            className="absolute z-10 overflow-visible"
            style={{
              left: '36.7%',
              top: '52.2%',
              width: '26.6%',
              height: '26%',
              perspective: '900px',
            }}
          >
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpening || isWalking || isMandir ? -112 : 0 }}
              transition={{ duration: 1.75, ease: [0.32, 0.04, 0.24, 1] }}
              className="absolute top-0 left-0 h-full w-1/2 overflow-hidden"
              style={{
                transformOrigin: 'left center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                boxShadow: 'inset -3px 0 10px rgba(0,0,0,0.65), 4px 0 18px rgba(0,0,0,0.6)',
              }}
            >
              <img
                src={door3d}
                alt="Left carved Rajwadi wooden door"
                className="h-full w-full object-cover object-right"
                draggable={false}
              />
            </motion.div>

            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpening || isWalking || isMandir ? 112 : 0 }}
              transition={{ duration: 1.75, ease: [0.32, 0.04, 0.24, 1] }}
              className="absolute top-0 right-0 h-full w-1/2 overflow-hidden"
              style={{
                transformOrigin: 'right center',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                boxShadow: 'inset 3px 0 10px rgba(0,0,0,0.65), -4px 0 18px rgba(0,0,0,0.6)',
              }}
            >
              <img
                src={door3d}
                alt="Right carved Rajwadi wooden door"
                className="h-full w-full -scale-x-100 object-cover object-right"
                draggable={false}
              />
            </motion.div>
          </div>

          {/* 3D Animated Palace Facade with Transparent Scalloped Archway */}
          <img
            src={palaceCutout}
            alt="Gujarati Rajwadi Royal Palace Entrance"
            className="pointer-events-none relative z-20 h-full w-full object-cover object-center select-none"
            draggable={false}
          />

          {/* Spilling warm golden light onto the marble steps */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isOpening || isWalking ? 0.78 : 0,
              scaleY: isOpening || isWalking ? 1 : 0.4,
            }}
            transition={{ duration: 1.15 }}
            className="pointer-events-none absolute inset-x-[18%] bottom-[8%] z-20 h-[24%] origin-top rounded-b-full blur-xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(255,224,132,0.85) 0%, rgba(224,148,42,0.28) 56%, transparent 82%)',
            }}
          />

          {/* Top & bottom soft readability vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[24%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(18, 3, 7, 0.76) 0%, rgba(24, 5, 10, 0.32) 56%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[34%]"
            style={{
              background:
                'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(28, 5, 11, 0.7) 52%, transparent 100%)',
            }}
          />

          {/* Top Golden Titles */}
          <motion.div
            animate={{ opacity: isWalking ? 0 : 1, y: isWalking ? -18 : 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute inset-x-0 top-[4%] z-30 flex flex-col items-center px-4 text-center"
          >
            <div className="mb-1 flex items-center gap-2">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#F0C86E]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#F5D688] shadow-[0_0_8px_#F5D688]" />
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#F0C86E]" />
            </div>
            <h1 className="font-hindi text-royal-gold-shimmer text-[2.2rem] leading-[1.3] font-bold tracking-wide sm:text-[2.7rem]">
              {WEDDING_TEXT.hindiTitle}
            </h1>
            <p className="font-cinzel text-royal-gold mt-0.5 text-[0.9rem] font-semibold tracking-[0.26em] sm:text-[1.08rem]">
              {WEDDING_TEXT.coupleTitle}
            </p>
          </motion.div>

          {/* === 3 COHESIVE 3D-ANIMATED FAMILY GROUPS ON THE MARBLE STEPS === */}
          {/* Left Wing: Avnish, Neela & Little Niece */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '32%' }}
            animate={
              isWalking
                ? {
                    left: '48%',
                    bottom: '26%',
                    scale: 0.36,
                    opacity: 0,
                    y: [0, -7, 0, -7, 0],
                    rotate: [-1.8, 1.8, -1.8],
                  }
                : {
                    left: isOpening ? '13.5%' : '15%',
                    bottom: '19.5%',
                    scale: 1,
                    opacity: 1,
                    y: [0, -2.5, 0],
                  }
            }
            transition={
              isWalking
                ? {
                    duration: 1.75,
                    delay: 0.25,
                    ease: [0.35, 0.05, 0.65, 0.95],
                    y: { duration: 0.55, repeat: Infinity },
                    rotate: { duration: 0.55, repeat: Infinity },
                    opacity: { duration: 0.45, delay: 1.45 },
                  }
                : {
                    duration: 1.1,
                    y: { duration: 4.1, repeat: Infinity, ease: 'easeInOut' },
                  }
            }
          >
            <img
              src={familyLeft}
              alt="Avnish, Neela, and Little Niece welcoming with Namaste"
              className="h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.72)] select-none"
              draggable={false}
            />
          </motion.div>

          {/* Right Wing: Urvashi, Jiyaan & Niket Kumar */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '35%' }}
            animate={
              isWalking
                ? {
                    left: '52%',
                    bottom: '26%',
                    scale: 0.36,
                    opacity: 0,
                    y: [0, -7, 0, -7, 0],
                    rotate: [1.8, -1.8, 1.8],
                  }
                : {
                    left: isOpening ? '86.5%' : '85%',
                    bottom: '19.5%',
                    scale: 1,
                    opacity: 1,
                    y: [0, -2.5, 0],
                  }
            }
            transition={
              isWalking
                ? {
                    duration: 1.75,
                    delay: 0.4,
                    ease: [0.35, 0.05, 0.65, 0.95],
                    y: { duration: 0.55, repeat: Infinity },
                    rotate: { duration: 0.55, repeat: Infinity },
                    opacity: { duration: 0.45, delay: 1.6 },
                  }
                : {
                    duration: 1.1,
                    y: { duration: 3.7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                  }
            }
          >
            <img
              src={familyRight}
              alt="Urvashi, Jiyaan, and Niket Kumar welcoming with Namaste"
              className="h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.72)] select-none"
              draggable={false}
            />
          </motion.div>

          {/* Center Prominent: Vaibhav (holding Late Arvindbhai's marigold-garlanded frame) & Geetaben */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '39%' }}
            animate={
              isWalking
                ? {
                    left: '50%',
                    bottom: '26%',
                    scale: 0.4,
                    opacity: 0,
                    y: [0, -8, 0, -8, 0],
                    rotate: [-1.4, 1.4, -1.4],
                  }
                : {
                    left: '50%',
                    bottom: '18.2%',
                    scale: isOpening ? 1.04 : 1,
                    opacity: 1,
                    y: [0, -3, 0],
                  }
            }
            transition={
              isWalking
                ? {
                    duration: 1.75,
                    delay: 0.05,
                    ease: [0.35, 0.05, 0.65, 0.95],
                    y: { duration: 0.55, repeat: Infinity },
                    rotate: { duration: 0.55, repeat: Infinity },
                    opacity: { duration: 0.45, delay: 1.25 },
                  }
                : {
                    duration: 1.1,
                    y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.25 },
                  }
            }
          >
            <div className="relative">
              <img
                src={familyCenter}
                alt="Vaibhav holding Late Arvindbhai's framed tribute and Geetaben welcoming with Namaste"
                className="h-auto w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.78)] select-none"
                draggable={false}
              />
              {/* Crisp respectful golden tribute inscription centered inside the maroon velvet frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute flex flex-col items-center justify-center px-0.5 text-center"
                style={{ left: '14%', top: '31%', width: '25.5%', height: '24%' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFE396] shadow-[0_0_8px_#FFD25C]" />
                <span className="font-serif-royal mt-1 text-[5.8px] leading-[1.08] font-bold text-[#FFF1C8] sm:text-[7.5px]">
                  Late
                  <br />
                  Arvindbhai
                </span>
                <span className="mt-0.5 text-[3.8px] tracking-wider uppercase text-[#E6BF67] sm:text-[4.6px]">
                  Father
                </span>
              </div>
            </div>
          </motion.div>

          {/* Compact family name badges row cleanly along bottom step when closed */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="family-tags"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-[16.4%] z-30 flex items-center justify-between px-2.5 text-center sm:px-4"
              >
                <span className="rounded-full border border-[#E4BE6D]/35 bg-[#1B0409]/82 px-2 py-0.5 font-cinzel text-[6px] font-semibold tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[7px]">
                  Avnish • Neela • Bhatriji
                </span>
                <span className="rounded-full border border-[#F4D078]/60 bg-[#2C0710]/88 px-2.5 py-0.5 font-cinzel text-[6.5px] font-semibold tracking-wider text-[#FFF3CE] backdrop-blur-sm sm:text-[7.5px]">
                  Vaibhav • Geetaben
                </span>
                <span className="rounded-full border border-[#E4BE6D]/35 bg-[#1B0409]/82 px-2 py-0.5 font-cinzel text-[6px] font-semibold tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[7px]">
                  Urvashi • Jiyaan • Niket
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Closed-Gate Welcome Line & OPEN THE DOOR Button */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="welcome-cta"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-x-0 bottom-[2.6%] z-40 flex flex-col items-center gap-2.5 px-4 text-center"
              >
                <p className="font-gujarati max-w-[350px] text-[12px] leading-relaxed font-medium text-[#FFF1CC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-[13px]">
                  {WEDDING_TEXT.gujaratiWelcome}
                </p>

                <button
                  type="button"
                  onClick={onOpenDoor}
                  className="cta-royal-pulse inline-flex min-h-[48px] cursor-pointer touch-manipulation select-none items-center gap-2.5 rounded-full border border-[#FFF0BA]/85 bg-gradient-to-b from-[#F5D687] via-[#D8A543] to-[#9E6E1E] px-8 py-3 font-cinzel text-[12px] font-bold tracking-[0.22em] uppercase text-[#23050A] transition hover:brightness-110 active:scale-[0.97] sm:text-[13px]"
                >
                  <DoorOpen className="h-4 w-4 text-[#2C070D]" />
                  <span>{WEDDING_TEXT.openButton}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Opening / Walking gentle caption */}
          <AnimatePresence>
            {(isOpening || isWalking) && (
              <motion.div
                key="walk-toast"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-[5%] z-40 flex justify-center px-4"
              >
                <p className="font-serif-royal rounded-full border border-[#E4BE6D]/45 bg-[#1B0409]/82 px-5 py-1.5 text-[1.02rem] italic tracking-wide text-[#FFF0C2] backdrop-blur-sm">
                  {isWalking ? 'Walking inside for Ganpati Darshan...' : 'Welcome into our home...'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ============================================================== */}
        {/* LAYER B: SEAMLESS INNER GANPATI MANDIR (Deep Pragatya->Pray->Clap) */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-10 overflow-hidden"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{
            opacity: isMandir ? 1 : 0,
            scale: isMandir ? 1 : 1.08,
          }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={mandir3d}
            alt="3D Animated Lord Ganesha inside Hindu Mandir"
            className="h-full w-full object-cover object-top select-none"
            draggable={false}
          />

          {/* Breathing divine golden halo behind Ganpati Bappa */}
          <div
            aria-hidden="true"
            className="divine-glow-breathe pointer-events-none absolute top-[21%] left-1/2 h-[44%] w-[86%] -translate-x-1/2 rounded-full"
            style={{
              background: isClap
                ? 'radial-gradient(circle, rgba(255,240,170,0.5) 0%, rgba(245,182,54,0.2) 45%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255,236,162,0.34) 0%, rgba(242,178,56,0.14) 44%, transparent 72%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Soft readability vignettes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[25%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(22, 4, 8, 0.85) 0%, rgba(30, 6, 10, 0.4) 56%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
            style={{
              background:
                'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(38, 8, 13, 0.56) 56%, transparent 100%)',
            }}
          />

          {/* Sacred Top Invocations + Active Ritual Badge */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : -14 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="pointer-events-none absolute inset-x-0 top-[4%] z-20 flex flex-col items-center px-4 text-center"
          >
            <div className="mb-1 flex items-center gap-2 text-[#F5D688]">
              <Sparkles className="h-3 w-3" />
              <span className="h-px w-8 bg-gradient-to-r from-[#F5D688] to-transparent" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FFF0BE]" />
              <span className="h-px w-8 bg-gradient-to-l from-[#F5D688] to-transparent" />
              <Sparkles className="h-3 w-3" />
            </div>
            <h2 className="font-hindi text-royal-gold-shimmer text-[1.95rem] leading-[1.3] font-bold sm:text-[2.4rem]">
              {WEDDING_TEXT.ganpatiHindi}
            </h2>
            <p className="font-hindi text-royal-gold mt-0.5 text-[1.1rem] font-semibold tracking-wide sm:text-[1.3rem]">
              {WEDDING_TEXT.ganpatiMorya}
            </p>
            <AnimatePresence mode="wait">
              {isMandir && (
                <motion.p
                  key={mandirStage}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="mt-2 rounded-full border border-[#E4BE6D]/45 bg-[#1D0409]/78 px-3.5 py-1 text-[10.5px] font-medium tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[11.5px]"
                >
                  {mandirBanner}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* 8 Sculpted Brass Diyas lighting up sequentially (Deep Pragatya!) */}
          <div className="pointer-events-none absolute inset-0 z-20">
            {DIYA_POSITIONS.map((d, idx) => (
              <div
                key={d.id}
                className="absolute -translate-x-1/2"
                style={{ left: d.left, bottom: d.bottom }}
              >
                <BrassDiya lit={litCount >= idx + 1} size={d.size} delay={0.04} />
              </div>
            ))}
          </div>

          {/* 3 Cohesive 3D Family Groups arriving in the open foreground facing Ganpati Bappa */}
          {isMandir && (
            <>
              {/* Left Group: Avnish, Neela & Bhatriji */}
              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '27%' }}
                initial={{ left: '18%', bottom: '-12%', opacity: 0, scale: 0.9 }}
                animate={{ left: '14%', bottom: '9.5%', opacity: 1, scale: 1, ...getGroupMotion(0.1) }}
                transition={{ duration: 1.25, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={familyLeft}
                  alt="Avnish, Neela, and Little Niece praying to Ganpati Bappa"
                  className="h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.82)] select-none"
                  draggable={false}
                />
              </motion.div>

              {/* Right Group: Urvashi, Jiyaan & Niket Kumar */}
              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '30%' }}
                initial={{ left: '82%', bottom: '-12%', opacity: 0, scale: 0.9 }}
                animate={{ left: '85.5%', bottom: '9.5%', opacity: 1, scale: 1, ...getGroupMotion(0.22) }}
                transition={{ duration: 1.25, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={familyRight}
                  alt="Urvashi, Jiyaan, and Niket Kumar praying to Ganpati Bappa"
                  className="h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.82)] select-none"
                  draggable={false}
                />
              </motion.div>

              {/* Center Foreground: Vaibhav (with Late Arvindbhai's tribute) & Geetaben */}
              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '31%' }}
                initial={{ left: '50%', bottom: '-15%', opacity: 0, scale: 0.92 }}
                animate={{ left: '50%', bottom: '8.8%', opacity: 1, scale: 1, ...getGroupMotion(0) }}
                transition={{ duration: 1.25, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative">
                  <img
                    src={familyCenter}
                    alt="Vaibhav and Geetaben praying to Ganpati Bappa"
                    className="h-auto w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.85)] select-none"
                    draggable={false}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute flex flex-col items-center justify-center px-0.5 text-center"
                    style={{ left: '14%', top: '31%', width: '25.5%', height: '24%' }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#FFE396] shadow-[0_0_8px_#FFD25C]" />
                    <span className="font-serif-royal mt-0.5 text-[4.8px] leading-[1.08] font-bold text-[#FFF1C8] sm:text-[6px]">
                      Late
                      <br />
                      Arvindbhai
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Joyful Golden Aarti Clap Sparkles above each family group */}
              <ClapSparkles active={isClap} leftPct="14%" bottomPct="26%" />
              <ClapSparkles active={isClap} leftPct="50%" bottomPct="27%" />
              <ClapSparkles active={isClap} leftPct="85.5%" bottomPct="26%" />
            </>
          )}

          {/* Bottom Blessing & Replay */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : 14 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="absolute inset-x-0 bottom-[1.8%] z-40 flex flex-col items-center gap-1.5 px-4 text-center"
          >
            <p className="font-serif-royal text-[1.08rem] italic tracking-wide text-[#FFF1CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[1.24rem]">
              {WEDDING_TEXT.ganpatiSubtitle}
            </p>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#E4BE6D]/55 bg-[#20050A]/85 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16] active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
