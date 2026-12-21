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

/**
 * Exact measured coordinates of the REAL clay diyas encircling the floral rangoli
 * inside `mandir-3d.jpg` — zero floating icons covering the family!
 */
const RANGOLI_DIYAS = [
  { id: 1, x: '14.0%', y: '69.9%', size: 22 },
  { id: 2, x: '27.8%', y: '66.8%', size: 22 },
  { id: 3, x: '50.0%', y: '65.9%', size: 25 },
  { id: 4, x: '72.1%', y: '66.8%', size: 22 },
  { id: 5, x: '85.9%', y: '69.9%', size: 22 },
];

/** Exact brass hanging & standing lamps inside `mandir-3d.jpg` */
const MANDIR_LAMPS = [
  { x: '5.5%', y: '30.5%', w: 54 },
  { x: '94.5%', y: '30.5%', w: 54 },
  { x: '15.5%', y: '49.1%', w: 86 },
  { x: '84.5%', y: '49.1%', w: 86 },
];

/** Exact lanterns & brass peacock deepams inside `palace-3d-cutout.webp` */
const PALACE_LIGHTS = [
  { x: '5.3%', y: '57.8%', w: 72 },
  { x: '94.7%', y: '57.8%', w: 72 },
  { x: '5.2%', y: '82.8%', w: 78 },
  { x: '94.8%', y: '82.8%', w: 78 },
];

/** Twinkling magical twilight stars in upper palace sky */
const SKY_STARS = [
  { x: '14%', y: '7%', d: 0.2 },
  { x: '27%', y: '4%', d: 1.1 },
  { x: '43%', y: '6%', d: 0.6 },
  { x: '61%', y: '5%', d: 1.5 },
  { x: '76%', y: '8%', d: 0.4 },
  { x: '88%', y: '11%', d: 1.2 },
];

/** Animated golden flame glow overlay synced to real painted diyas & lamps */
function LiveFlameGlow({ x, y, size = 24, lit = true, delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y, width: `${size * 2.2}px`, height: `${size * 2.2}px` }}
      initial={{ opacity: 0, scale: 0.35 }}
      animate={
        lit
          ? { opacity: [0.6, 0.98, 0.68, 1, 0.6], scale: [0.92, 1.16, 0.98, 1.12, 0.92] }
          : { opacity: 0, scale: 0.35 }
      }
      transition={{
        duration: 1.8,
        repeat: lit ? Infinity : 0,
        delay,
        ease: 'easeInOut',
      }}
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,200,0.92) 0%, rgba(255,190,64,0.48) 38%, rgba(235,120,20,0) 72%)',
          mixBlendMode: 'screen',
        }}
      />
    </motion.div>
  );
}

/** Gentle rising incense smoke wisp inside the Ganpati Mandir */
function IncenseWisp({ left, bottom, delay = 0 }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-20 h-20 w-8 -translate-x-1/2 rounded-full blur-md"
      style={{
        left,
        bottom,
        background:
          'linear-gradient(to top, rgba(255,246,225,0.22) 0%, rgba(255,235,195,0.08) 60%, transparent 100%)',
      }}
      animate={{
        y: [0, -54, -96],
        x: [0, 8, -6],
        opacity: [0, 0.55, 0],
        scaleX: [0.8, 1.3, 1.7],
      }}
      transition={{ duration: 5.4, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

/** Golden clap sparkle burst above each family group during joyful aarti */
function ClapSparkles({ active, leftPct, bottomPct }) {
  if (!active) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute z-30 -translate-x-1/2"
      style={{ left: leftPct, bottom: bottomPct }}
    >
      {[
        { x: -16, y: -12, d: 0 },
        { x: 0, y: -22, d: 0.14 },
        { x: 16, y: -12, d: 0.07 },
      ].map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-[#FFF2AC] shadow-[0_0_12px_#FFD056]"
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.5, 0.4], x: [0, s.x], y: [0, s.y] }}
          transition={{ duration: 0.58, repeat: Infinity, delay: s.d, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

/**
 * Respectful golden frame tribute centered precisely inside Vaibhav's tilted maroon velvet frame.
 * Automatically displays `/family/arvindbhai.jpg` if placed in `public/family/arvindbhai.jpg`.
 */
function FatherFrameContent({ fatherPhoto, compact = false }) {
  return (
    <div
      aria-hidden={!fatherPhoto}
      className="pointer-events-none absolute flex flex-col items-center justify-center overflow-hidden rounded-[2px] text-center"
      style={{
        left: '24.4%',
        top: '35.6%',
        width: '18.0%',
        height: '12.6%',
        transform: 'rotate(-5deg)',
      }}
    >
      {fatherPhoto ? (
        <img
          src={fatherPhoto}
          alt="Late Arvindbhai (Father)"
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center px-0.5">
          <span
            className="rounded-full bg-[#FFE69E] shadow-[0_0_8px_rgba(255,216,100,0.95)]"
            style={{ width: compact ? '4px' : '5px', height: compact ? '4px' : '5px' }}
          />
          <span
            className="font-serif-royal mt-0.5 font-bold leading-[1.06] text-[#FFF3CE] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
            style={{ fontSize: compact ? '4.8px' : '6.6px' }}
          >
            Late
            <br />
            Arvindbhai
          </span>
          {!compact && (
            <span className="mt-0.5 text-[3.7px] font-medium tracking-[0.12em] uppercase text-[#E8C26A]">
              Father
            </span>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Single continuous animated 3D Rajwadi Palace -> Doors Open -> Walk Inside ->
 * Ganpati Mandir (Deep Pragatya on real painted rangoli diyas -> Prayer -> Clapping Aarti).
 */
export default function RoyalScene({ phase, mandirStage, onOpenDoor, onReplay }) {
  const [litCount, setLitCount] = useState(0);
  const [fatherPhoto, setFatherPhoto] = useState(null);

  const isClosed = phase === 'closed';
  const isOpening = phase === 'opening';
  const isWalking = phase === 'walking';
  const isMandir = phase === 'mandir';

  const isDiya = isMandir && mandirStage === 'diya';
  const isPray = isMandir && mandirStage === 'pray';
  const isClap = isMandir && mandirStage === 'clap';

  // Silently check if user placed a real father portrait in `public/family/arvindbhai.jpg`
  useEffect(() => {
    fetch('/family/arvindbhai.jpg', { method: 'HEAD' })
      .then((res) => {
        if (res.ok && res.headers.get('content-type')?.startsWith('image/')) {
          setFatherPhoto('/family/arvindbhai.jpg');
        }
      })
      .catch(() => {});
  }, []);

  // Light up all 8 real rangoli clay diyas one by one during Deep Pragatya
  useEffect(() => {
    if (!isMandir) {
      setLitCount(0);
      return;
    }
    const timers = [];
    for (let i = 1; i <= RANGOLI_DIYAS.length; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 850 + i * 320));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isMandir]);

  const warmMatch = 'brightness(0.97) saturate(1.06) sepia(0.06)';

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
        rotate: [-1.5, 1.5, -1.5],
        transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay },
      };
    }
    return {
      y: [0, -2.5, 0],
      transition: { duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay },
    };
  };

  const mandirBanner = isDiya
    ? WEDDING_TEXT.deepPragatyaLabel
    : isPray
      ? WEDDING_TEXT.prayLabel
      : isClap
        ? WEDDING_TEXT.clapLabel
        : 'Welcome to Ganpati Darshan...';

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]">
      {/* Warm royal twilight surround */}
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
        {/* LAYER A: ANIMATED 3D RAJWADI PALACE & SWINGING DOUBLE DOORS     */}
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
          {/* Inner glowing Ganpati Mandir preview seen right inside the opening archway */}
          <motion.div
            className="absolute overflow-hidden bg-[#1C0409]"
            style={{ left: '36.4%', top: '51.8%', width: '27.2%', height: '26.6%' }}
            animate={{
              filter: isOpening || isWalking ? 'brightness(1.22)' : 'brightness(0.4)',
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
              animate={{ opacity: isOpening ? 0.62 : isWalking ? 0.9 : 0 }}
              transition={{ duration: 1.0 }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 48%, rgba(255,244,196,0.78) 0%, rgba(242,188,78,0.34) 52%, transparent 82%)',
              }}
            />
          </motion.div>

          {/* Two 3D Hinged Carved Wooden Gate Panels + Brass Light Sheen Sweep */}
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
            {/* Left Carved Leaf */}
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
              {/* Animated golden sheen sweeping across carved wood & brass */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#FFE8A0]/28 to-transparent"
                animate={{ left: ['-40%', '140%'] }}
                transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Right Carved Leaf (mirrored) */}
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
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#FFE8A0]/28 to-transparent"
                animate={{ right: ['-40%', '140%'] }}
                transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Vertical golden light shaft bursting out right as the doors part */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 blur-md"
              style={{
                background:
                  'linear-gradient(to right, transparent, rgba(255,244,196,0.92), transparent)',
              }}
              animate={{
                opacity: isOpening ? [0, 0.9, 0.45] : 0,
                scaleX: isOpening ? [0.2, 2.2, 3.4] : 0.2,
              }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </div>

          {/* 3D Animated Palace Facade with Transparent Scalloped Archway */}
          <img
            src={palaceCutout}
            alt="Gujarati Rajwadi Royal Palace Entrance"
            className="pointer-events-none relative z-20 h-full w-full object-cover object-center select-none"
            draggable={false}
          />

          {/* Live Twinkling Sky Stars */}
          {SKY_STARS.map((s, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute z-20 h-1 w-1 rounded-full bg-[#FFF6D4] shadow-[0_0_8px_#FFE59C]"
              style={{ left: s.x, top: s.y }}
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.35, 0.7] }}
              transition={{ duration: 2.8, repeat: Infinity, delay: s.d }}
            />
          ))}

          {/* Live Flickering Glows on Palace Brass Lanterns & Peacock Deepams */}
          {PALACE_LIGHTS.map((l, i) => (
            <LiveFlameGlow key={i} x={l.x} y={l.y} size={l.w / 2} lit delay={i * 0.3} />
          ))}

          {/* Spilling warm golden light onto the marble steps */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isOpening || isWalking ? 0.8 : 0,
              scaleY: isOpening || isWalking ? 1 : 0.4,
            }}
            transition={{ duration: 1.15 }}
            className="pointer-events-none absolute inset-x-[18%] bottom-[8%] z-20 h-[24%] origin-top rounded-b-full blur-xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(255,224,132,0.85) 0%, rgba(224,148,42,0.28) 56%, transparent 82%)',
            }}
          />

          {/* Soft top & bottom readability vignettes */}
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

          {/* === GROUNDED 3D FAMILY GROUPS STANDING ON THE REAL MARBLE STEPS === */}
          {/* Left Wing: Avnish, Neela & Little Niece */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '26.5%', filter: warmMatch }}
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
                    left: isOpening ? '18.5%' : '20.5%',
                    bottom: '13.5%',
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
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[84%] -translate-x-1/2 rounded-full bg-black/55 blur-sm"
            />
            <img
              src={familyLeft}
              alt="Avnish, Neela, and Little Niece welcoming with Namaste"
              className="relative h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.68)] select-none"
              draggable={false}
            />
          </motion.div>

          {/* Right Wing: Urvashi, Jiyaan & Niket Kumar */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '28.5%', filter: warmMatch }}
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
                    left: isOpening ? '81.5%' : '79.5%',
                    bottom: '13.5%',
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
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[86%] -translate-x-1/2 rounded-full bg-black/55 blur-sm"
            />
            <img
              src={familyRight}
              alt="Urvashi, Jiyaan, and Niket Kumar welcoming with Namaste"
              className="relative h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.68)] select-none"
              draggable={false}
            />
          </motion.div>

          {/* Center Prominent: Vaibhav (holding Late Arvindbhai's exact aligned frame) & Geetaben */}
          <motion.div
            className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
            style={{ width: '31%', filter: warmMatch }}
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
                    bottom: '11.4%',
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
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-1 left-1/2 h-3.5 w-[88%] -translate-x-1/2 rounded-full bg-black/60 blur-sm"
              />
              <img
                src={familyCenter}
                alt="Vaibhav holding Late Arvindbhai's framed tribute and Geetaben welcoming with Namaste"
                className="relative h-auto w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.74)] select-none"
                draggable={false}
              />
              <FatherFrameContent fatherPhoto={fatherPhoto} />
            </div>
          </motion.div>

          {/* Compact family name badges cleanly beneath shoes */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="family-tags"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute inset-x-0 bottom-[10.8%] z-30 flex items-center justify-between px-2 text-center sm:px-3.5"
              >
                <span className="rounded-full border border-[#E4BE6D]/35 bg-[#1B0409]/82 px-2 py-0.5 font-cinzel text-[5.8px] font-semibold tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[7px]">
                  Avnish • Neela • Bhatriji
                </span>
                <span className="rounded-full border border-[#F4D078]/60 bg-[#2C0710]/88 px-2.5 py-0.5 font-cinzel text-[6.2px] font-semibold tracking-wider text-[#FFF3CE] backdrop-blur-sm sm:text-[7.5px]">
                  Vaibhav • Geetaben
                </span>
                <span className="rounded-full border border-[#E4BE6D]/35 bg-[#1B0409]/82 px-2 py-0.5 font-cinzel text-[5.8px] font-semibold tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[7px]">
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
                className="absolute inset-x-0 bottom-[2.2%] z-40 flex flex-col items-center gap-2 px-4 text-center"
              >
                <p className="font-gujarati max-w-[350px] text-[11.5px] leading-relaxed font-medium text-[#FFF1CC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-[13px]">
                  {WEDDING_TEXT.gujaratiWelcome}
                </p>

                <button
                  type="button"
                  onClick={onOpenDoor}
                  className="cta-royal-pulse inline-flex min-h-[46px] cursor-pointer touch-manipulation select-none items-center gap-2.5 rounded-full border border-[#FFF0BA]/85 bg-gradient-to-b from-[#F5D687] via-[#D8A543] to-[#9E6E1E] px-8 py-2.5 font-cinzel text-[12px] font-bold tracking-[0.22em] uppercase text-[#23050A] transition hover:brightness-110 active:scale-[0.97] sm:text-[13px]"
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
        {/* LAYER B: ANIMATED INNER GANPATI MANDIR                          */}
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

          {/* Animated swaying diagonal golden sunbeams from ceiling onto Ganpati Bappa */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[10%] left-[8%] h-[78%] w-[52%] origin-top -rotate-12 blur-2xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,238,175,0.38) 0%, rgba(255,204,96,0.1) 58%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
            animate={{ opacity: [0.35, 0.72, 0.35], rotate: [-14, -9, -14] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Slowly rotating delicate sacred mandala aura ring behind Ganpati Bappa's crown */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-[20%] left-1/2 h-[34%] w-[60%] -translate-x-1/2 rounded-full border border-dashed border-[#FFE89C]/35"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            style={{
              boxShadow: 'inset 0 0 36px rgba(255,220,120,0.22), 0 0 42px rgba(255,205,92,0.18)',
            }}
          />

          {/* Breathing divine halo */}
          <div
            aria-hidden="true"
            className="divine-glow-breathe pointer-events-none absolute top-[20%] left-1/2 h-[44%] w-[86%] -translate-x-1/2 rounded-full"
            style={{
              background: isClap
                ? 'radial-gradient(circle, rgba(255,240,170,0.52) 0%, rgba(245,182,54,0.22) 45%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255,236,162,0.34) 0%, rgba(242,178,56,0.14) 44%, transparent 72%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Live flickering glows on Mandir brass standing lamps & upper pillar lamps */}
          {MANDIR_LAMPS.map((l, i) => (
            <LiveFlameGlow key={`lamp-${i}`} x={l.x} y={l.y} size={l.w / 2} lit={isMandir} delay={i * 0.28} />
          ))}

          {/* Live rising wispy incense smoke curls beside both tall standing lamps */}
          {isMandir && (
            <>
              <IncenseWisp left="15.5%" bottom="47%" delay={0} />
              <IncenseWisp left="16.5%" bottom="48%" delay={2.1} />
              <IncenseWisp left="84.5%" bottom="47%" delay={1.1} />
              <IncenseWisp left="83.5%" bottom="48%" delay={3.2} />
            </>
          )}

          {/* LIVE DEEP PRAGATYA: 8 REAL clay diyas encircling the rangoli light up one by one! */}
          {RANGOLI_DIYAS.map((d, idx) => (
            <LiveFlameGlow
              key={d.id}
              x={d.x}
              y={d.y}
              size={d.size}
              lit={isMandir && litCount >= idx + 1}
              delay={0.05}
            />
          ))}

          {/* Soft top & bottom readability vignettes */}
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
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%]"
            style={{
              background:
                'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(38, 8, 13, 0.48) 56%, transparent 100%)',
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

          {/* Grounded 3D Family Groups along the marble foreground (ZERO overlap with rangoli diyas!) */}
          {isMandir && (
            <>
              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '25.5%', filter: warmMatch }}
                initial={{ left: '18%', bottom: '-12%', opacity: 0, scale: 0.9 }}
                animate={{ left: '14%', bottom: '7.5%', opacity: 1, scale: 1, ...getGroupMotion(0.1) }}
                transition={{ duration: 1.25, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[84%] -translate-x-1/2 rounded-full bg-black/55 blur-sm"
                />
                <img
                  src={familyLeft}
                  alt="Avnish, Neela, and Little Niece praying to Ganpati Bappa"
                  className="relative h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.8)] select-none"
                  draggable={false}
                />
              </motion.div>

              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '27.5%', filter: warmMatch }}
                initial={{ left: '82%', bottom: '-12%', opacity: 0, scale: 0.9 }}
                animate={{ left: '86%', bottom: '7.5%', opacity: 1, scale: 1, ...getGroupMotion(0.22) }}
                transition={{ duration: 1.25, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[86%] -translate-x-1/2 rounded-full bg-black/55 blur-sm"
                />
                <img
                  src={familyRight}
                  alt="Urvashi, Jiyaan, and Niket Kumar praying to Ganpati Bappa"
                  className="relative h-auto w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.8)] select-none"
                  draggable={false}
                />
              </motion.div>

              <motion.div
                className="pointer-events-none absolute z-30 origin-bottom -translate-x-1/2"
                style={{ width: '28.5%', filter: warmMatch }}
                initial={{ left: '50%', bottom: '-15%', opacity: 0, scale: 0.92 }}
                animate={{ left: '50%', bottom: '6.8%', opacity: 1, scale: 1, ...getGroupMotion(0) }}
                transition={{ duration: 1.25, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-1/2 h-3 w-[86%] -translate-x-1/2 rounded-full bg-black/60 blur-sm"
                  />
                  <img
                    src={familyCenter}
                    alt="Vaibhav and Geetaben praying to Ganpati Bappa"
                    className="relative h-auto w-full drop-shadow-[0_12px_20px_rgba(0,0,0,0.84)] select-none"
                    draggable={false}
                  />
                  <FatherFrameContent fatherPhoto={fatherPhoto} compact />
                </div>
              </motion.div>

              <ClapSparkles active={isClap} leftPct="14%" bottomPct="23%" />
              <ClapSparkles active={isClap} leftPct="50%" bottomPct="24%" />
              <ClapSparkles active={isClap} leftPct="86%" bottomPct="23%" />
            </>
          )}

          {/* Bottom Blessing & Replay */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : 14 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="absolute inset-x-0 bottom-[1.6%] z-40 flex flex-col items-center gap-1.5 px-4 text-center"
          >
            <p className="font-serif-royal text-[1.05rem] italic tracking-wide text-[#FFF1CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[1.22rem]">
              {WEDDING_TEXT.ganpatiSubtitle}
            </p>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[36px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#E4BE6D]/55 bg-[#20050A]/85 px-4 py-1 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16] active:scale-95"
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
