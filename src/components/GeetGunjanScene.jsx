import { motion } from 'framer-motion';
import geetGunjanBg from '../assets/geet-gunjan-bg.webp';
import geetGunjanHosts from '../assets/geet-gunjan-hosts.webp';
import { GEET_GUNJAN_DATA } from '../data/weddingData';

/** Subtle rising golden musical-note sparkles evoking melodies of Geet Gunjan (no audio) */
const MUSIC_SPARKLES = [
  { id: 1, x: '16%', y: '56%', glyph: '♪', delay: 0.2, dur: 4.8 },
  { id: 2, x: '84%', y: '54%', glyph: '♫', delay: 1.4, dur: 5.2 },
  { id: 3, x: '28%', y: '44%', glyph: '♪', delay: 2.6, dur: 4.6 },
  { id: 4, x: '74%', y: '42%', glyph: '♪', delay: 0.9, dur: 5.0 },
  { id: 5, x: '50%', y: '40%', glyph: '♫', delay: 2.0, dur: 5.4 },
];

const LAMP_GLOWS = [
  { x: '14%', y: '38%', size: 58, delay: 0.2 },
  { x: '86%', y: '38%', size: 58, delay: 0.8 },
  { x: '50%', y: '33%', size: 96, delay: 0.4 },
];

/**
 * Slide 5 — Geet Gunjan (Musical Evening)
 * Cozy Rajwadi mehfil room with Geetaben, Neela & ladies singing in the background,
 * and Urvashi (holding baby Bhatriji) + Jiyaan in fresh emerald & marigold festive outfits
 * warmly welcoming guests in the foreground.
 */
export default function GeetGunjanScene() {
  return (
    <div className="relative z-10 aspect-[9/16] w-full overflow-hidden bg-[#280811] sm:h-[100dvh] sm:w-auto lg:h-auto lg:w-full">
      <div className="relative z-10 h-full w-full">
        {/* 3D Rajwadi Geet Gunjan Mehfil Backdrop */}
        <img
          src={geetGunjanBg}
          alt="Cozy Gujarati Rajwadi mehfil room with Geetaben, Neela and family ladies singing and playing dholak"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />

        {/* Seamless top royal maroon velvet fade bridging directly from Slide 4 (ZERO seam/line!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[25%]"
          style={{
            background:
              'linear-gradient(to bottom, #280811 0%, #280811 34%, rgba(43, 9, 19, 0.86) 62%, rgba(48, 10, 22, 0.34) 85%, transparent 100%)',
          }}
        />

        {/* Warm breathing fairy-light & brass lamp shimmer */}
        {LAMP_GLOWS.map((l, i) => (
          <motion.div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: l.x,
              top: l.y,
              width: l.size,
              height: l.size,
              background:
                'radial-gradient(circle, rgba(255,236,170,0.42) 0%, rgba(255,186,78,0.16) 48%, transparent 74%)',
              mixBlendMode: 'screen',
            }}
            animate={{ opacity: [0.35, 0.78, 0.42, 0.82, 0.35], scale: [0.95, 1.08, 0.96, 1.06, 0.95] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: l.delay, ease: 'easeInOut' }}
          />
        ))}

        {/* Delicate rising champagne-gold musical notes (no audio) */}
        {MUSIC_SPARKLES.map((m) => (
          <motion.span
            key={m.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-20 select-none text-[14px] text-[#FCE6AA] sm:text-[16px]"
            style={{
              left: m.x,
              top: m.y,
              filter: 'drop-shadow(0 0 8px rgba(252,230,170,0.75))',
            }}
            initial={{ opacity: 0, y: 8, scale: 0.75 }}
            animate={{ opacity: [0, 0.85, 0.55, 0], y: [8, -26, -54], x: [0, 6, -4], scale: [0.75, 1.05, 0.85] }}
            transition={{ duration: m.dur, repeat: Infinity, delay: m.delay, ease: 'easeInOut' }}
          >
            {m.glyph}
          </motion.span>
        ))}

        {/* TOP HEADER — Unified #FCE6AA champagne gold typography matching Slides 1–4 */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[4.4%] z-30 flex flex-col items-center px-5 text-center"
        >
          <div className="mb-1 flex items-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCE6AA]/85" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FCE6AA] shadow-[0_0_8px_#F5D688]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCE6AA]/85" />
          </div>

          <h2
            className="font-en text-[2.05rem] font-bold leading-[1.14] tracking-[0.02em] text-[#FCE6AA] sm:text-[2.38rem]"
            style={{ filter: 'drop-shadow(0 3px 12px rgba(0,0,0,0.94))' }}
          >
            {GEET_GUNJAN_DATA.heading}
          </h2>

          <p
            className="font-hindi mt-0.5 text-[12px] tracking-[0.14em] text-[#FCE6AA]/92 sm:text-[13.5px]"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))' }}
          >
            {GEET_GUNJAN_DATA.hindiTitle}
          </p>

          <p
            className="mt-1.5 text-[10.5px] font-medium tracking-[0.18em] text-[#FCE6AA] uppercase sm:text-[11.8px]"
            style={{
              fontFamily: "'Tiro Devanagari Hindi', Georgia, serif",
              filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))',
            }}
          >
            {GEET_GUNJAN_DATA.dateTime}
          </p>

          <p className="font-gujarati mt-0.5 text-[10px] tracking-wide text-[#FCE6AA]/86 drop-shadow-[0_2px_6px_rgba(0,0,0,0.94)] sm:text-[11px]">
            {GEET_GUNJAN_DATA.venue}
          </p>

          <div className="my-1 flex items-center gap-2">
            <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#FCE6AA]/65" />
            <span className="h-1 w-1 rotate-45 bg-[#FCE6AA]/90" />
            <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#FCE6AA]/65" />
          </div>

          <p className="font-gujarati max-w-[88%] text-[10.2px] leading-[1.35] text-[#FCE6AA]/92 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-[11.4px]">
            {GEET_GUNJAN_DATA.welcomeLine}
          </p>
        </motion.div>

        {/* Soft grounded carpet shadow right underneath Urvashi, Bhatriji, Jiyaan & dholak */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2.8%] left-1/2 z-20 h-7 w-[78%] -translate-x-1/2 rounded-full blur-[11px]"
          style={{ background: 'radial-gradient(ellipse, rgba(24,6,10,0.68) 0%, transparent 74%)' }}
        />

        {/* LARGE FOREGROUND HOSTS: Urvashi (holding Bhatriji) + Jiyaan + decorated dholak & marigold bowl */}
        <motion.div
          className="pointer-events-none absolute -bottom-[2%] left-1/2 z-30 h-[42%] origin-bottom -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="h-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.55) 6%, #000 13%)',
              maskImage:
                'linear-gradient(to top, transparent 0%, rgba(0,0,0,0.55) 6%, #000 13%)',
            }}
          >
            <motion.img
              src={geetGunjanHosts}
              alt="Urvashi holding baby Bhatriji and Jiyaan welcoming guests to Geet Gunjan with a dholak and marigold basket"
              className="h-full w-auto max-w-none select-none"
              style={{
                filter:
                  'brightness(0.98) contrast(1.03) sepia(0.04) drop-shadow(0 10px 20px rgba(0,0,0,0.52))',
              }}
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Short warm royal maroon velvet bottom fade matching Slides 1–4 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[12%]"
          style={{
            background:
              'linear-gradient(to top, #280811 0%, rgba(40, 8, 17, 0.76) 34%, rgba(48, 10, 22, 0.26) 72%, transparent 100%)',
          }}
        />
      </div>
    </div>
  );
}
