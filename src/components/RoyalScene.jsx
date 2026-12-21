import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import palaceCutout from '../assets/palace-3d-cutout.webp';
import door3d from '../assets/door-3d.jpg';
import mandir3d from '../assets/mandir-3d.jpg';
import familyGroup from '../assets/family-group.webp';
import { WEDDING_TEXT } from '../data/weddingData';
import TempleBell from './TempleBell';

/** Exact measured coordinates of the 5 visible real clay diyas encircling the rangoli */
const RANGOLI_DIYAS = [
  { id: 1, x: '14.0%', y: '69.9%', size: 22 },
  { id: 2, x: '27.8%', y: '66.8%', size: 22 },
  { id: 3, x: '50.0%', y: '65.9%', size: 25 },
  { id: 4, x: '72.1%', y: '66.8%', size: 22 },
  { id: 5, x: '85.9%', y: '69.9%', size: 22 },
];

const MANDIR_LAMPS = [
  { x: '5.5%', y: '30.5%', w: 50 },
  { x: '94.5%', y: '30.5%', w: 50 },
  { x: '15.5%', y: '49.1%', w: 80 },
  { x: '84.5%', y: '49.1%', w: 80 },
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
      style={{ left: x, top: y, width: `${size * 2.1}px`, height: `${size * 2.1}px` }}
      initial={{ opacity: 0, scale: 0.35 }}
      animate={
        lit
          ? { opacity: [0.55, 0.96, 0.65, 1, 0.55], scale: [0.92, 1.14, 0.98, 1.1, 0.92] }
          : { opacity: 0, scale: 0.35 }
      }
      transition={{ duration: 1.9, repeat: lit ? Infinity : 0, delay, ease: 'easeInOut' }}
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,248,200,0.9) 0%, rgba(255,190,64,0.44) 38%, rgba(235,120,20,0) 72%)',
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
          'linear-gradient(to top, rgba(255,246,225,0.2) 0%, rgba(255,235,195,0.07) 60%, transparent 100%)',
      }}
      animate={{
        y: [0, -54, -96],
        x: [0, 8, -6],
        opacity: [0, 0.5, 0],
        scaleX: [0.8, 1.3, 1.7],
      }}
      transition={{ duration: 5.6, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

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
 * Seamless one-take royal wedding animation:
 * 1. closed   -> Full palace gate, unified 3D family flush at bottom, clean calligraphy titles & Tap to Open
 * 2. opening  -> Family gently fades down ONCE (never reappears twice!) as 3D carved wooden doors swing wide
 * 3. entering -> Buttery-smooth camera dolly-zoom glides directly through the open scalloped archway into the mandir
 * 4. mandir   -> Pure Ganpati Darshan: ZERO text overlapping murti, temple pillars, or rangoli!
 *                Compact Mandir Ghant at top, Ganpati Bappa & rangoli 100% open, all sacred text cleanly on bottom floor.
 */
export default function RoyalScene({ phase, mandirStage, onOpenDoor }) {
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
    if (!isMandir) {
      setLitCount(0);
      return;
    }
    if (isPray || isClap) {
      setLitCount(RANGOLI_DIYAS.length);
      return;
    }
    const timers = [];
    for (let i = 1; i <= RANGOLI_DIYAS.length; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 500 + i * 320));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [isMandir, isDiya, isPray, isClap]);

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
        {/* LAYER A: RAJWADI PALACE + DOORS (SMOOTH SINGLE CAMERA DOLLY-IN) */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-20 overflow-hidden"
          style={{ transformOrigin: '50% 65.5%' }}
          animate={
            isMandir
              ? { scale: 3.9, opacity: 0, pointerEvents: 'none' }
              : isEntering
                ? { scale: 3.4, opacity: 0.15 }
                : isOpening
                  ? { scale: 1.1, opacity: 1 }
                  : { scale: 1, opacity: 1 }
          }
          transition={
            isMandir
              ? { duration: 0.8, ease: [0.45, 0.05, 0.55, 0.95] }
              : isEntering
                ? { duration: 2.15, ease: [0.4, 0.0, 0.2, 1] }
                : { duration: 1.55, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Inner glowing Ganpati Mandir visible directly inside the open scalloped arch */}
          <motion.div
            className="absolute overflow-hidden bg-[#1C0409]"
            style={{ left: '36.4%', top: '51.8%', width: '27.2%', height: '26.6%' }}
            animate={{
              filter: isOpening || isEntering ? 'brightness(1.22)' : 'brightness(0.4)',
            }}
            transition={{ duration: 1.15 }}
          >
            <img
              src={mandir3d}
              alt="Inner Ganpati Mandir"
              className="h-full w-full scale-[1.16] object-cover object-center"
              draggable={false}
            />
            <motion.div
              aria-hidden="true"
              animate={{ opacity: isOpening ? 0.55 : isEntering ? 0.9 : 0 }}
              transition={{ duration: 0.9 }}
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
              animate={{ rotateY: isOpening || isEntering || isMandir ? -112 : 0 }}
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

            {/* Golden volumetric light burst right as doors part */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-12 -translate-x-1/2 blur-md"
              style={{
                background:
                  'linear-gradient(to right, transparent, rgba(255,244,196,0.95), transparent)',
              }}
              animate={{
                opacity: isOpening ? [0, 0.9, 0.35] : 0,
                scaleX: isOpening ? [0.2, 2.2, 3.6] : 0.2,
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

          {/* Top sky vignette behind calligraphy titles */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[25%]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(16, 2, 6, 0.92) 0%, rgba(26, 4, 10, 0.62) 48%, transparent 100%)',
            }}
          />

          {/* TOP HEADER — Consistent 2-font pairing: Tiro Devanagari Hindi (Hindi) + Cormorant Garamond (English) */}
          <motion.div
            animate={{ opacity: isClosed ? 1 : 0, y: isClosed ? 0 : -14 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-none absolute inset-x-0 top-[2.8%] z-30 flex flex-col items-center px-5 text-center"
          >
            <div className="mb-1 flex items-center gap-2.5">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#F0C86E]/90" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FFF0BE] shadow-[0_0_8px_#F5D688]" />
              <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#F0C86E]/90" />
            </div>

            <h1
              className="font-hindi text-royal-gold-shimmer text-[2.25rem] leading-[1.2] tracking-wide sm:text-[2.7rem]"
              style={{ filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.94))' }}
            >
              {WEDDING_TEXT.hindiTitle}
            </h1>

            <div
              className="font-en mt-0.5 flex items-center justify-center gap-2 text-[1.95rem] font-bold leading-[1.25] tracking-[0.02em] text-[#FCE6AA] sm:text-[2.3rem]"
              style={{ filter: 'drop-shadow(0 3px 12px rgba(0,0,0,0.98))' }}
            >
              <span>Vaibhav</span>
              <motion.span
                aria-hidden="true"
                className="inline-flex items-center justify-center"
                animate={{ scale: [1, 1.18, 1] }}
                transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 text-[#F6C867] drop-shadow-[0_0_8px_rgba(246,200,103,0.85)] sm:h-[19px] sm:w-[19px]"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.span>
              <span>Shreya</span>
            </div>
          </motion.div>

          {/* Wordless golden touch-ripple hint & full-entrance tap target (tap ANYWHERE to open!) */}
          <AnimatePresence>
            {isClosed && (
              <motion.div
                key="tap-anywhere-layer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                {/* Full-scene tap button so tapping anywhere on the door or palace opens it */}
                <button
                  type="button"
                  onClick={onOpenDoor}
                  aria-label="Open the Rajwadi palace door"
                  className="absolute inset-0 z-40 cursor-pointer touch-manipulation bg-transparent focus:outline-none"
                />

                {/* Subtle wordless pulsing golden ripple rings right between the door knockers */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
                  style={{ top: '55.5%' }}
                >
                  <motion.span
                    className="absolute top-1/2 left-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFE59C]/80"
                    animate={{ scale: [0.55, 1.9], opacity: [0.85, 0] }}
                    transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.span
                    className="absolute top-1/2 left-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFF3CB]/70"
                    animate={{ scale: [0.55, 1.9], opacity: [0.7, 0] }}
                    transition={{ duration: 2.1, delay: 0.9, repeat: Infinity, ease: 'easeOut' }}
                  />
                  <motion.span
                    className="block h-3 w-3 rounded-full bg-[#FFF2C4] shadow-[0_0_16px_rgba(255,216,102,0.95),0_0_28px_rgba(244,180,58,0.65)]"
                    animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.75, 1, 0.75] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Unified 3D family group — seamless bottom alpha dissolve so ZERO hard cutout edge shows! */}
          <motion.div
            className="pointer-events-none absolute left-1/2 bottom-[2.2%] z-30 w-[96%] origin-bottom -translate-x-1/2"
            animate={
              isClosed
                ? { opacity: 1, y: [0, -2, 0] }
                : { opacity: 0, y: 24 }
            }
            transition={
              isClosed
                ? { opacity: { duration: 0.5 }, y: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' } }
                : { duration: 0.55, ease: 'easeOut' }
            }
          >
            <div
              className="relative"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.5) 13%, #000 28%)',
                maskImage:
                  'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.5) 13%, #000 28%)',
              }}
            >
              <img
                src={familyGroup}
                alt="Family welcoming guests together in front of the Rajwadi gate"
                className="relative h-auto w-full select-none"
                style={{
                  filter: 'brightness(0.92) contrast(1.05) sepia(0.08) drop-shadow(0 10px 20px rgba(0,0,0,0.85))',
                }}
                draggable={false}
              />
              <FatherFrameEmblem fatherPhoto={fatherPhoto} />
            </div>
          </motion.div>

          {/* Rich deep royal maroon bottom velvet fade — merges lower legs seamlessly with crisp text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[28%]"
            style={{
              background:
                'linear-gradient(to top, #120206 0%, #1C040A 24%, rgba(26, 4, 10, 0.86) 48%, rgba(38, 7, 14, 0.34) 76%, transparent 100%)',
            }}
          />

          <motion.div
            animate={{ opacity: isClosed ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-x-0 bottom-[2.8%] z-40 flex flex-col items-center px-5 text-center"
          >
            <p className="font-gujarati max-w-[380px] text-[12px] leading-relaxed font-medium text-[#FFF4DA] drop-shadow-[0_2px_10px_rgba(0,0,0,0.98)] sm:text-[13.5px]">
              {WEDDING_TEXT.gujaratiWelcome}
            </p>
          </motion.div>
        </motion.div>

        {/* ============================================================== */}
        {/* LAYER B: PURE GANPATI MANDIR — ZERO OVERLAP OVER MURTI/RANGOLI  */}
        {/* ============================================================== */}
        <motion.div
          className="absolute inset-0 z-10 overflow-hidden"
          initial={{ opacity: 0, scale: 1.18 }}
          animate={{
            opacity: isMandir || isEntering ? 1 : 0,
            scale: isMandir ? 1 : isEntering ? 1.1 : 1.18,
          }}
          transition={{ duration: isMandir ? 1.65 : 2.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={mandir3d}
            alt="3D Animated Lord Ganesha inside Hindu Mandir"
            className="h-full w-full object-cover object-top select-none"
            draggable={false}
          />

          {/* Subtle swaying golden sunbeam */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[10%] left-[8%] h-[78%] w-[52%] origin-top -rotate-12 blur-2xl"
            style={{
              background:
                'linear-gradient(180deg, rgba(255,238,175,0.34) 0%, rgba(255,204,96,0.08) 58%, transparent 100%)',
              mixBlendMode: 'screen',
            }}
            animate={{ opacity: [0.32, 0.65, 0.32], rotate: [-14, -9, -14] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Soft breathing divine halo behind Ganpati Bappa (NO dashed ring crossing temple!) */}
          <div
            aria-hidden="true"
            className="divine-glow-breathe pointer-events-none absolute top-[20%] left-1/2 h-[42%] w-[80%] -translate-x-1/2 rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(255,238,168,0.34) 0%, rgba(242,178,56,0.12) 45%, transparent 74%)',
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

          {/* Live Deep Pragatya lighting up the 5 real clay rangoli diyas */}
          {isDiya &&
            RANGOLI_DIYAS.map((d, idx) => (
              <motion.span
                key={`spark-${d.id}`}
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFF2AC] shadow-[0_0_12px_#FFC83C]"
                initial={{ left: '50%', top: '86%', opacity: 0, scale: 0.5 }}
                animate={{ left: d.x, top: d.y, opacity: [0, 1, 0], scale: [0.5, 1.3, 0.4] }}
                transition={{ duration: 0.85, delay: 0.08 + idx * 0.3, ease: 'easeOut' }}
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

          {/* Compact swinging brass Mandir Ghant hanging cleanly inside top archway (above crown!) */}
          {isMandir && <TempleBell />}

          {/* Deep rich bottom gradient strictly below the front rangoli clay diya (y = 77%..100%) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[24%]"
            style={{
              background:
                'linear-gradient(to top, #120206 0%, #1C040A 38%, rgba(28, 5, 11, 0.88) 72%, transparent 100%)',
            }}
          />

          {/* Redesigned 2-font sacred typography block — ZERO overlap with rangoli or clay diyas */}
          <motion.div
            animate={{ opacity: isMandir ? 1 : 0, y: isMandir ? 0 : 12 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="pointer-events-none absolute inset-x-0 bottom-[2.6%] z-30 flex flex-col items-center px-5 text-center"
          >
            <h2
              className="font-hindi text-royal-gold-shimmer text-[1.48rem] leading-[1.2] tracking-wide sm:text-[1.72rem]"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))' }}
            >
              {WEDDING_TEXT.ganpatiHindi}
            </h2>

            <div className="my-1.5 flex items-center gap-2.5">
              <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E8C26A]/85" />
              <span className="h-1 w-1 rotate-45 bg-[#FFF0BE]" />
              <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E8C26A]/85" />
            </div>

            <p className="font-hindi text-[11.5px] leading-[1.68] tracking-wide text-[#FFF3D8] drop-shadow-[0_2px_6px_rgba(0,0,0,0.96)] sm:text-[13px]">
              {WEDDING_TEXT.ganpatiShlokaLine1}
              <br />
              {WEDDING_TEXT.ganpatiShlokaLine2}
            </p>

            <p className="font-en mt-1 text-[1.35rem] font-semibold leading-[1.3] tracking-[0.02em] text-[#F6DA8F] drop-shadow-[0_2px_8px_rgba(0,0,0,0.96)] sm:text-[1.55rem]">
              {WEDDING_TEXT.ganpatiSubtitle}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
