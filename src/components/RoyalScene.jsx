import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import palaceCutout from '../assets/palace-3d-cutout.webp';
import door3d from '../assets/door-3d.jpg';
import mandir3d from '../assets/mandir-3d.jpg';
import familyGroup from '../assets/family-group.webp';
import { WEDDING_TEXT } from '../data/weddingData';
import TempleBell from './TempleBell';

/** Exact measured coordinates of the 5 visible real clay diyas encircling the rangoli */
const RANGOLI_DIYAS = [
  { id: 1, x: '14.0%', y: '69.9%', size: 24 },
  { id: 2, x: '27.8%', y: '66.8%', size: 24 },
  { id: 3, x: '50.0%', y: '65.9%', size: 27 },
  { id: 4, x: '72.1%', y: '66.8%', size: 24 },
  { id: 5, x: '85.9%', y: '69.9%', size: 24 },
];

const MANDIR_LAMPS = [
  { x: '5.5%', y: '30.5%', w: 54 },
  { x: '94.5%', y: '30.5%', w: 54 },
  { x: '15.5%', y: '49.1%', w: 86 },
  { x: '84.5%', y: '49.1%', w: 86 },
];

const PALACE_LIGHTS = [
  { x: '5.3%', y: '57.8%', w: 72 },
  { x: '94.7%', y: '57.8%', w: 72 },
  { x: '5.2%', y: '82.8%', w: 78 },
  { x: '94.8%', y: '82.8%', w: 78 },
];

const SKY_STARS = [
  { x: '14%', y: '7%', d: 0.2 },
  { x: '27%', y: '4%', d: 1.1 },
  { x: '43%', y: '6%', d: 0.6 },
  { x: '61%', y: '5%', d: 1.5 },
  { x: '76%', y: '8%', d: 0.4 },
  { x: '88%', y: '11%', d: 1.2 },
];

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
      transition={{ duration: 1.8, repeat: lit ? Infinity : 0, delay, ease: 'easeInOut' }}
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

/**
 * Pixel-aligned slot inside Vaibhav's tilted ornate gold marigold-garlanded frame.
 * Automatically renders `/family/arvindbhai.jpg` if added to `public/family/arvindbhai.jpg`.
 */
function FatherFrameEmblem({ fatherPhoto }) {
  return (
    <div
      className="pointer-events-none absolute overflow-hidden"
      style={{
        left: '39.05%',
        top: '34.4%',
        width: '6.8%',
        height: '13.0%',
        transform: 'rotate(-3deg)',
      }}
    >
      {fatherPhoto ? (
        <img
          src={fatherPhoto}
          alt="Late Arvindbhai"
          className="h-full w-full object-cover object-top"
          draggable={false}
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full flex-col items-center justify-center"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(255,218,120,0.22) 0%, rgba(84,14,28,0.12) 65%, transparent 100%)',
          }}
        >
          <svg viewBox="0 0 40 54" className="h-[72%] w-[72%] drop-shadow-[0_0_5px_rgba(255,214,104,0.65)]">
            <circle cx="20" cy="18" r="10" fill="rgba(255,224,132,0.18)" />
            <path d="M20 8 C15 15, 15 22, 20 24 C25 22, 25 15, 20 8 Z" fill="#FFE496" />
            <path d="M11 27 C12 34, 28 34, 29 27 Z" fill="#D9A33A" />
            <line x1="12" y1="40" x2="28" y2="40" stroke="#E8C26A" strokeWidth="1" opacity="0.65" />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Refined royal wedding film sequence:
 * - Royal calligraphy font pairing (Tiro Devanagari Hindi + Great Vibes + Cormorant Garamond)
 * - No bulky pill boxes around title or Tap to Open
 * - Unified 3D family group anchored flush at bottom (legs/feet start at very bottom with clean left/right space)
 * - Smooth rich maroon gradient grounding the feet & keeping bottom Gujarati text ultra crisp
 * - Inside Ganpati Mandir: ONLY the temple, Ganpati Bappa, interactive swinging Mandir Ghant,
 *   swaying golden rays, rising incense, and real clay rangoli diyas lighting up one by one!
 */
export default function RoyalScene({ phase, mandirStage, onOpenDoor, onReplay }) {
  const [litCount, setLitCount] = useState(0);
  const [fatherPhoto, setFatherPhoto] = useState(null);

  const isClosed = phase === 'closed';
  const isOpening = phase === 'opening';
  const isEntering = phase === 'entering';
  const isMandir = phase === 'mandir';

  const isDiya = isMandir && mandirStage === 'diya';
  const isPray = isMandir && mandirStage === 'pray';
  const isClap = isMandir && mandirStage === 'clap';

  useEffect(() => {
    fetch('/family/arvindbhai.jpg', { method: 'HEAD' })
      .then((res) => {
        if (res.ok && res.headers.get('content-type')?.startsWith('image/')) {
          setFatherPhoto('/family/arvindbhai.jpg');
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!isDiya && !isPray && !isClap) {
      if (!isMandir) setLitCount(0);
      return;
    }
    if (isPray || isClap) {
      setLitCount(RANGOLI_DIYAS.length);
      return;
    }
    const timers = [];
    for (let i = 1; i <= RANGOLI_DIYAS.length; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 520 + i * 340));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isMandir, isDiya, isPray, isClap]);

  const mandirBanner = isDiya
    ? WEDDING_TEXT.deepPragatyaLabel
    : isPray
      ? WEDDING_TEXT.prayLabel
      : isClap
        ? WEDDING_TEXT.clapLabel
        : 'Sacred Darshan';

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]">
      {/* Ambient royal twilight surround */}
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
        {/* LAYER A: RAJWADI PALACE + SWINGING DOOR + FLUSH BOTTOM FAMILY   */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-20 overflow-hidden"
          style={{ transformOrigin: '50% 62%' }}
          animate={
            isMandir
              ? { scale: 3.55, opacity: 0, pointerEvents: 'none' }
              : isEntering
                ? { scale: 2.35, opacity: 0.72 }
                : isOpening
                  ? { scale: 1.07, opacity: 1 }
                  : { scale: 1, opacity: 1 }
          }
          transition={
            isMandir
              ? { duration: 1.25, ease: [0.45, 0.05, 0.55, 0.95] }
              : isEntering
                ? { duration: 2.0, ease: [0.36, 0.04, 0.55, 0.95] }
                : { duration: 1.75, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Inner glowing Ganpati Mandir glimpsed through open doorway */}
          <motion.div
            className="absolute overflow-hidden bg-[#1C0409]"
            style={{ left: '36.4%', top: '51.8%', width: '27.2%', height: '26.6%' }}
            animate={{
              filter: isOpening || isEntering ? 'brightness(1.24)' : 'brightness(0.4)',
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
              animate={{ opacity: isOpening ? 0.65 : isEntering ? 0.94 : 0 }}
              transition={{ duration: 1.0 }}
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 48%, rgba(255,244,196,0.78) 0%, rgba(242,188,78,0.34) 52%, transparent 82%)',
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
              animate={{ rotateY: isOpening || isEntering || isMandir ? -112 : 0 }}
              transition={{ duration: 1.85, ease: [0.32, 0.04, 0.24, 1] }}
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
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-[#FFE8A0]/28 to-transparent"
                animate={{ left: ['-40%', '140%'] }}
                transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
              />
            </motion.div>

            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: isOpening || isEntering || isMandir ? 112 : 0 }}
              transition={{ duration: 1.85, ease: [0.32, 0.04, 0.24, 1] }}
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

            {/* Golden volumetric light burst right as doors part */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 blur-md"
              style={{
                background:
                  'linear-gradient(to right, transparent, rgba(255,244,196,0.95), transparent)',
              }}
              animate={{
                opacity: isOpening ? [0, 0.95, 0.4] : 0,
                scaleX: isOpening ? [0.2, 2.2, 3.6] : 0.2,
              }}
              transition={{ duration: 1.6, ease: 'easeOut' }}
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

          {/* Soft golden light spill onto steps when open */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isOpening || isEntering ? 0.85 : 0,
              scaleY: isOpening || isEntering ? 1 : 0.4,
            }}
            transition={{ duration: 1.15 }}
            className="pointer-events-none absolute inset-x-[18%] bottom-[8%] z-20 h-[24%] origin-top rounded-b-full blur-xl"
            style={{
              background:
                'radial-gradient(ellipse at 50% 0%, rgba(255,224,132,0.88) 0%, rgba(224,148,42,0.3) 56%, transparent 82%)',
            }}
          />

          {/* Deep sky gradient behind the royal calligraphic titles (NO boxy borders!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[25%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(16, 2, 6, 0.92) 0%, rgba(26, 4, 10, 0.62) 48%, transparent 100%)',
            }}
          />

          {/* TOP ROYAL CALLIGRAPHY HEADER (borderless, crisp, premium!) */}
          <motion.div
            animate={{ opacity: isEntering ? 0 : 1, y: isEntering ? -16 : 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute inset-x-0 top-[2.8%] z-30 flex flex-col items-center px-5 text-center"
          >
            <div className="mb-1 flex items-center gap-2.5">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#F0C86E]/90" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FFF0BE] shadow-[0_0_8px_#F5D688]" />
              <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#F0C86E]/90" />
            </div>

            <h1
              className="font-hindi text-royal-gold-shimmer text-[2.25rem] leading-[1.2] tracking-wide sm:text-[2.7rem]"
              style={{ filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.92))' }}
            >
              {WEDDING_TEXT.hindiTitle}
            </h1>

            <p
              className="font-script text-royal-gold -mt-0.5 text-[2.1rem] leading-[1.32] px-4 sm:text-[2.5rem]"
              style={{ filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.96))' }}
            >
              Vaibhav <span className="font-serif-royal mx-0.5 text-[1.15rem] italic tracking-wider text-[#FFE8A8] sm:text-[1.35rem]">weds</span> Shreya
            </p>
          </motion.div>

          {/* Clean, borderless royal shimmer ◆ Tap to Open ◆ right inside the carved wooden arch */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="tap-to-open-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
              >
                {/* Invisible full-door tap area */}
                <button
                  type="button"
                  onClick={onOpenDoor}
                  aria-label="Tap to open the Rajwadi gate"
                  className="absolute z-30 cursor-pointer touch-manipulation bg-transparent focus:outline-none"
                  style={{ left: '34%', top: '48%', width: '32%', height: '24%' }}
                />

                {/* Sleek, delicate, borderless golden calligraphy tap prompt */}
                <motion.button
                  type="button"
                  onClick={onOpenDoor}
                  animate={{ opacity: [0.78, 1, 0.78], y: [0, -2, 0] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute left-1/2 z-40 inline-flex -translate-x-1/2 cursor-pointer touch-manipulation select-none items-center gap-2 rounded-full bg-[#1C0409]/58 px-4 py-1 backdrop-blur-[3px] transition hover:bg-[#2C060F]/75 active:scale-95"
                  style={{
                    top: '56.2%',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.6)',
                  }}
                >
                  <span className="h-1 w-1 rotate-45 bg-[#FFE396]" />
                  <span className="font-serif-royal whitespace-nowrap text-[0.95rem] font-semibold italic tracking-[0.14em] text-[#FFF3CE] sm:text-[1.06rem]">
                    Tap to Open
                  </span>
                  <span className="h-1 w-1 rotate-45 bg-[#FFE396]" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* === ONE UNIFIED 3D FAMILY GROUP — FLUSH AT VERY BOTTOM WITH EVEN L/R SPACE === */}
          <motion.div
            className="pointer-events-none absolute left-1/2 z-30 w-[86%] origin-bottom -translate-x-1/2 px-1"
            animate={
              isEntering
                ? { bottom: '18%', scale: 0.56, opacity: 0 }
                : isOpening
                  ? { bottom: '0%', scale: 1.04, opacity: 1, y: [0, -3, 0] }
                  : { bottom: '0%', scale: 1, opacity: 1, y: [0, -2, 0] }
            }
            transition={
              isEntering
                ? { duration: 1.55, ease: [0.35, 0.05, 0.65, 0.95] }
                : {
                    duration: 1.0,
                    ease: [0.22, 1, 0.36, 1],
                    y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
                  }
            }
          >
            <div className="relative">
              <img
                src={familyGroup}
                alt="Family welcoming guests together in front of the Rajwadi gate"
                className="relative h-auto w-full select-none"
                style={{
                  filter: 'brightness(0.94) contrast(1.04) sepia(0.06) drop-shadow(0 12px 24px rgba(0,0,0,0.85))',
                }}
                draggable={false}
              />
              <FatherFrameEmblem fatherPhoto={fatherPhoto} />
            </div>
          </motion.div>

          {/* Smooth rich royal maroon bottom gradient framing legs/feet seamlessly & lifting bottom text! */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[21%]"
            style={{
              background:
                'linear-gradient(to top, rgba(16, 2, 6, 0.96) 0%, rgba(28, 5, 11, 0.72) 38%, rgba(42, 8, 16, 0.22) 72%, transparent 100%)',
            }}
          />

          {/* Crisp bottom Gujarati welcome line / Namaste welcome over the smooth gradient */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[2.6%] z-40 flex flex-col items-center px-5 text-center">
            <AnimatePresence mode="wait">
              {isClosed ? (
                <motion.p
                  key="guj-welcome"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="font-gujarati max-w-[380px] text-[12px] leading-relaxed font-medium text-[#FFF3D4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)] sm:text-[13.5px]"
                >
                  {WEDDING_TEXT.gujaratiWelcome}
                </motion.p>
              ) : isOpening ? (
                <motion.p
                  key="eng-welcome"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="font-script text-[1.85rem] leading-[1.2] text-[#FFF1C8] drop-shadow-[0_2px_12px_rgba(0,0,0,0.98)] sm:text-[2.1rem]"
                >
                  Namaste &bull; Welcome to Our Home
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* ============================================================== */}
        {/* LAYER B: PURE ANIMATED GANPATI MANDIR (TEMPLE ONLY — NO FAMILY) */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-10 overflow-hidden"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{
            opacity: isMandir ? 1 : 0,
            scale: isMandir ? 1 : 1.12,
          }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={mandir3d}
            alt="3D Animated Lord Ganesha inside Hindu Mandir"
            className="h-full w-full object-cover object-top select-none"
            draggable={false}
          />

          {/* Swaying diagonal golden sunbeams */}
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

          {/* Slowly rotating sacred mandala halo ring */}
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

          {/* Live flickering temple lamps */}
          {MANDIR_LAMPS.map((l, i) => (
            <LiveFlameGlow key={`lamp-${i}`} x={l.x} y={l.y} size={l.w / 2} lit={isMandir} delay={i * 0.28} />
          ))}

          {/* Live rising incense smoke wisps */}
          {isMandir && (
            <>
              <IncenseWisp left="15.5%" bottom="47%" delay={0} />
              <IncenseWisp left="16.5%" bottom="48%" delay={2.1} />
              <IncenseWisp left="84.5%" bottom="47%" delay={1.1} />
              <IncenseWisp left="83.5%" bottom="48%" delay={3.2} />
            </>
          )}

          {/* LIVE DEEP PRAGATYA: glowing sparks gently ignite all 5 real clay rangoli diyas! */}
          {isDiya &&
            RANGOLI_DIYAS.map((d, idx) => (
              <motion.span
                key={`spark-${d.id}`}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFF2AC] shadow-[0_0_12px_#FFC83C]"
                initial={{ left: '50%', top: '86%', opacity: 0, scale: 0.5 }}
                animate={{ left: d.x, top: d.y, opacity: [0, 1, 0], scale: [0.5, 1.3, 0.4] }}
                transition={{ duration: 0.9, delay: 0.1 + idx * 0.32, ease: 'easeOut' }}
              />
            ))}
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

          {/* Top & bottom serene marble vignettes */}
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
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
            style={{
              background:
                'linear-gradient(to top, rgba(16, 2, 6, 0.94) 0%, rgba(30, 6, 12, 0.45) 54%, transparent 100%)',
            }}
          />

          {/* Interactive Hanging Brass Mandir Ghant */}
          {isMandir && <TempleBell />}

          {/* Sacred Top Invocations */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : -14 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="pointer-events-none absolute inset-x-0 top-[10.8%] z-20 flex flex-col items-center px-4 text-center"
          >
            <div className="mb-1 flex items-center gap-2 text-[#F5D688]">
              <Sparkles className="h-3 w-3" />
              <span className="h-px w-8 bg-gradient-to-r from-[#F5D688] to-transparent" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FFF0BE]" />
              <span className="h-px w-8 bg-gradient-to-l from-[#F5D688] to-transparent" />
              <Sparkles className="h-3 w-3" />
            </div>
            <h2 className="font-hindi text-royal-gold-shimmer text-[2rem] leading-[1.28] sm:text-[2.45rem]">
              {WEDDING_TEXT.ganpatiHindi}
            </h2>
            <p className="font-hindi text-royal-gold mt-0.5 text-[1.12rem] tracking-wide sm:text-[1.32rem]">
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
                  className="font-serif-royal mt-1.5 text-[1.02rem] italic tracking-wide text-[#FFF0C6] drop-shadow-[0_2px_8px_rgba(0,0,0,0.92)] sm:text-[1.12rem]"
                >
                  {mandirBanner}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Blessing & Replay (pure unobstructed temple & rangoli!) */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : 14 }}
            transition={{ duration: 0.85, delay: 0.6 }}
            className="absolute inset-x-0 bottom-[3%] z-40 flex flex-col items-center gap-2.5 px-5 text-center"
          >
            <p className="font-script text-[2rem] leading-[1.25] text-[#FFF1CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[2.3rem]">
              {WEDDING_TEXT.ganpatiSubtitle}
            </p>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#E4BE6D]/55 bg-[#20050A]/80 px-5 py-1.5 font-serif-royal text-[0.95rem] font-semibold italic tracking-wider text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16] active:scale-95"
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
