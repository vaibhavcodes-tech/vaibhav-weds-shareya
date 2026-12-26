import { motion } from 'framer-motion';
import varmalaBg from '../assets/varmala-bg.webp';
import vaibhavVarmala from '../assets/vaibhav-varmala.webp';
import shreyaVarmala from '../assets/shreya-varmala.webp';
import { WEDDING_TEXT } from '../data/weddingData';

const SKY_TWINKLES = [
  { x: '16%', y: '10%', d: 0.2 },
  { x: '31%', y: '5%', d: 1.0 },
  { x: '52%', y: '7%', d: 0.6 },
  { x: '70%', y: '4%', d: 1.4 },
  { x: '85%', y: '12%', d: 0.8 },
  { x: '10%', y: '22%', d: 1.6 },
  { x: '90%', y: '24%', d: 0.4 },
];

/** Live glowing golden celebration fireworks (fatakda) layered naturally over the sunset sky */
const FIREWORK_BURSTS = [
  { id: 1, x: '14%', y: '31%', size: 84, delay: 0.3, repeatDelay: 3.1 },
  { id: 2, x: '83%', y: '28%', size: 96, delay: 1.5, repeatDelay: 3.4 },
  { id: 3, x: '26%', y: '36%', size: 58, delay: 2.6, repeatDelay: 4.2 },
  { id: 4, x: '74%', y: '35%', size: 64, delay: 0.9, repeatDelay: 4.0 },
  { id: 5, x: '92%', y: '35%', size: 52, delay: 3.0, repeatDelay: 3.8 },
];

/** Subtle rising warm golden sparks / floating celebration embers */
const LANTERN_GLOWS = [
  { x: '24%', y: '46%', delay: 0 },
  { x: '33%', y: '44%', delay: 1.2 },
  { x: '68%', y: '45%', delay: 0.7 },
  { x: '76%', y: '43%', delay: 1.8 },
  { x: '50%', y: '50%', delay: 0.4 },
];

function LiveFireworkBurst({ x, y, size, delay, repeatDelay }) {
  const rays = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: x, top: y, width: size, height: size, mixBlendMode: 'screen' }}
      initial={{ opacity: 0, scale: 0.2 }}
      animate={{
        opacity: [0, 0.58, 0.45, 0],
        scale: [0.2, 0.9, 1.15, 1.28],
      }}
      transition={{
        duration: 2.6,
        delay,
        repeat: Infinity,
        repeatDelay,
        ease: 'easeOut',
      }}
    >
      {/* Core warm champagne flash */}
      <div
        className="absolute inset-0 rounded-full blur-[2px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,242,190,0.72) 0%, rgba(255,196,92,0.28) 36%, rgba(242,152,56,0) 74%)',
        }}
      />
      {/* Delicate golden spark rays */}
      {rays.map((deg) => (
        <span
          key={deg}
          className="absolute top-1/2 left-1/2 h-[42%] w-[1px] origin-bottom -translate-x-1/2 -translate-y-full rounded-full"
          style={{
            transform: `translate(-50%, -100%) rotate(${deg}deg)`,
            background:
              'linear-gradient(to top, rgba(255,232,160,0) 0%, rgba(255,222,138,0.52) 60%, rgba(255,246,204,0.88) 100%)',
          }}
        />
      ))}
    </motion.div>
  );
}

/**
 * Slide 3 — Destination Wedding Mountain Sunset Varmala Scene
 * Seamlessly merged from Ganpati Mandir using exact #280811 royal maroon velvet top/bottom fades,
 * unified #FCE6AA champagne gold typography, live animated fireworks (fatakda),
 * and matching Pixar 3D Vaibhav (left, facing right) & Shreya (right, facing left) holding varmalas.
 */
export default function VarmalaScene() {
  return (
    <div className="relative z-10 flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-[#280811] sm:aspect-auto sm:h-[100dvh] lg:h-auto lg:aspect-[9/16]">
      {/* Seamless full-bleed blurred backdrop on tablets only (zero hard side cuts, zero distortion!) */}
      <img
        src={varmalaBg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full scale-125 object-cover object-center opacity-85 blur-3xl sm:block lg:hidden"
        draggable={false}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block lg:hidden"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, transparent 32%, rgba(40,8,17,0.48) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[28%] sm:block lg:hidden"
        style={{ background: 'linear-gradient(to bottom, #280811 0%, #280811 26%, rgba(40,8,17,0.7) 64%, transparent 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-[16%] sm:block lg:hidden"
        style={{ background: 'linear-gradient(to top, #280811 0%, rgba(40,8,17,0.72) 45%, transparent 100%)' }}
      />
      <div className="tablet-feather-edges relative z-10 h-full w-full sm:w-auto sm:aspect-[9/16] lg:h-full lg:w-full">
      {/* 3D Mountain Sunset Destination Wedding Backdrop */}
      <img
        src={varmalaBg}
        alt="Outdoor mountain sunset destination wedding varmala stage with fireworks"
        className="h-full w-full object-cover object-center select-none"
        draggable={false}
      />

      {/* Seamless top royal maroon velvet fade bridging directly from Slide 2 (ZERO visible line!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[28%]"
        style={{
          background:
            'linear-gradient(to bottom, #280811 0%, #280811 26%, rgba(43, 9, 19, 0.90) 48%, rgba(48, 10, 22, 0.48) 74%, transparent 100%)',
        }}
      />

      {/* Live twinkling stars in the upper twilight sky */}
      {SKY_TWINKLES.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-1 w-1 rounded-full bg-[#FFF6D4] shadow-[0_0_8px_#FFE59C]"
          style={{ left: s.x, top: s.y }}
          animate={{ opacity: [0.2, 0.95, 0.2], scale: [0.7, 1.35, 0.7] }}
          transition={{ duration: 2.8, repeat: Infinity, delay: s.d }}
        />
      ))}

      {/* Animated celebration fireworks (fatakda) bursting gently in the sunset sky */}
      {FIREWORK_BURSTS.map((fw) => (
        <LiveFireworkBurst key={fw.id} {...fw} />
      ))}

      {/* Warm breathing glows over floating sky lanterns */}
      {LANTERN_GLOWS.map((lg, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="pointer-events-none absolute z-10 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
          style={{
            left: lg.x,
            top: lg.y,
            background: 'radial-gradient(circle, rgba(255,220,130,0.48) 0%, transparent 72%)',
            mixBlendMode: 'screen',
          }}
          animate={{ y: [0, -14, 0], opacity: [0.35, 0.85, 0.35] }}
          transition={{ duration: 4.8, repeat: Infinity, delay: lg.delay, ease: 'easeInOut' }}
        />
      ))}

      {/* Soft warm sunset atmospheric light shimmer behind mandap */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-[32%] left-1/2 z-10 h-[32%] w-[78%] -translate-x-1/2 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(ellipse, rgba(255,214,132,0.28) 0%, rgba(255,158,92,0.12) 48%, transparent 78%)',
          mixBlendMode: 'screen',
        }}
        animate={{ opacity: [0.45, 0.8, 0.45], scale: [0.95, 1.06, 0.95] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* TOP HEADER — Vaibhav ♥ Shreya + Save the Date + XX-XX-XXX in unified #FCE6AA champagne gold */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[7.2%] z-30 flex flex-col items-center px-4 text-center"
      >
        <div className="mb-1 flex items-center gap-2.5">
          <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#FCE6AA]/85" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#FCE6AA] shadow-[0_0_8px_#F5D688]" />
          <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#FCE6AA]/85" />
        </div>

        <div
          className="font-en flex items-center justify-center gap-2 text-[2.05rem] font-bold leading-[1.2] tracking-[0.02em] text-[#FCE6AA] sm:text-[2.38rem]"
          style={{ filter: 'drop-shadow(0 3px 12px rgba(0,0,0,0.92))' }}
        >
          <span>{WEDDING_TEXT.groom}</span>
          <motion.span
            aria-hidden="true"
            className="inline-flex items-center justify-center"
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-[#FCE6AA] drop-shadow-[0_0_8px_rgba(252,230,170,0.85)] sm:h-[19px] sm:w-[19px]"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.span>
          <span>{WEDDING_TEXT.bride}</span>
        </div>

        <p
          className="font-en mt-1.5 text-[1.42rem] font-semibold leading-[1.15] tracking-[0.03em] text-[#FCE6AA] sm:text-[1.62rem]"
          style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.92))' }}
        >
          {WEDDING_TEXT.saveTheDateLabel}
        </p>

        <div className="my-1.5 flex items-center gap-2.5">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCE6AA]/75" />
          <span className="h-1 w-1 rotate-45 bg-[#FCE6AA]/95" />
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCE6AA]/75" />
        </div>

        <p
          className="text-[1.32rem] font-semibold tracking-[0.22em] text-[#FCE6AA] sm:text-[1.5rem]"
          style={{
            fontFamily: "'Tiro Devanagari Hindi', Georgia, serif",
            filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.94))',
          }}
        >
          {WEDDING_TEXT.weddingDate}
        </p>
      </motion.div>

      {/* VAIBHAV — Bottom Left, facing RIGHT, full sherwani & varmala crisp, ONLY lower legs fade softly */}
      <motion.div
        className="pointer-events-none absolute -bottom-[5.5%] left-0 z-30 h-[54%] origin-bottom"
        initial={{ opacity: 0, x: -22 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="h-full"
          style={{
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.55) 13%, #000 22%)',
            maskImage:
              'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.55) 13%, #000 22%)',
          }}
        >
          <motion.img
            src={vaibhavVarmala}
            alt="Vaibhav wearing cream sherwani and safa holding a wedding varmala"
            className="h-full w-auto max-w-none select-none"
            style={{
              filter:
                'brightness(0.99) contrast(1.03) sepia(0.04) drop-shadow(0 10px 20px rgba(0,0,0,0.42))',
            }}
            animate={{ y: [0, -2.5, 0], rotate: [0, 0.45, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
            draggable={false}
          />
        </div>
      </motion.div>

      {/* SHREYA — Bottom Right, facing LEFT, full chaniyacholi & varmala crisp, ONLY lower legs fade softly */}
      <motion.div
        className="pointer-events-none absolute right-0 -bottom-[5.5%] z-30 h-[50.5%] origin-bottom"
        initial={{ opacity: 0, x: 22 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="h-full"
          style={{
            WebkitMaskImage:
              'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.55) 13%, #000 22%)',
            maskImage:
              'linear-gradient(to top, transparent 0%, transparent 4%, rgba(0,0,0,0.55) 13%, #000 22%)',
          }}
        >
          <motion.img
            src={shreyaVarmala}
            alt="Shreya wearing light pink chaniyacholi holding a wedding varmala"
            className="h-full w-auto max-w-none select-none"
            style={{
              filter:
                'brightness(0.99) contrast(1.03) sepia(0.04) drop-shadow(0 10px 20px rgba(0,0,0,0.42))',
            }}
            animate={{ y: [0, -2.5, 0], rotate: [0, -0.45, 0] }}
            transition={{ duration: 4.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
            draggable={false}
          />
        </div>
      </motion.div>

      {/* Short, light royal maroon velvet bottom fade hiding only the bottom legs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[14%]"
        style={{
          background:
            'linear-gradient(to top, #280811 0%, rgba(40, 8, 17, 0.82) 28%, rgba(48, 10, 22, 0.34) 62%, transparent 100%)',
        }}
      />
      </div>
    </div>
  );
}
