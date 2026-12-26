import { motion } from 'framer-motion';
import geetGunjanBg from '../assets/geet-gunjan-bg.webp';
import geetGunjanHosts from '../assets/geet-gunjan-hosts.webp';
import { GEET_GUNJAN_DATA } from '../data/weddingData';

/** Subtle rising golden musical-note sparkles evoking melodies of Geet Gunjan (no audio) */
const MUSIC_SPARKLES = [
  { id: 1, x: '14%', y: '58%', glyph: '♪', delay: 0.2, dur: 4.8 },
  { id: 2, x: '86%', y: '55%', glyph: '♫', delay: 1.4, dur: 5.2 },
  { id: 3, x: '28%', y: '44%', glyph: '♪', delay: 2.6, dur: 4.6 },
  { id: 4, x: '72%', y: '42%', glyph: '♪', delay: 0.9, dur: 5.0 },
  { id: 5, x: '50%', y: '38%', glyph: '♫', delay: 2.0, dur: 5.4 },
];

/** Warm breathing halos matched precisely to both golden chandeliers, center lantern & fairy lights */
const ROOM_LIGHTS = [
  { x: '17%', y: '27.5%', size: 84, delay: 0.2 },
  { x: '83%', y: '27.5%', size: 84, delay: 0.8 },
  { x: '50%', y: '36%', size: 62, delay: 0.45 },
  { x: '11%', y: '43.5%', size: 46, delay: 1.1 },
  { x: '89%', y: '43.5%', size: 46, delay: 0.6 },
];

/**
 * Slide 5 — ગીત ગુંજન (Musical Mehfil Evening)
 * - Richly decorated Gujarati Rajwadi hall with twin chandeliers, floral-wrapped pillars & fairy lights
 * - Background: Geetaben (left), 3 joyful ladies singing/playing dholak (center), Neela holding baby Bhatriji (right)
 * - Foreground: Large Urvashi & Jiyaan in matching emerald/ivory festive outfits welcoming guests in Gujarati
 * - Smooth #280811 velvet top merge (from Slide 4) & warm bottom dissolve behind the Gujarati welcome footer
 */
export default function GeetGunjanScene() {
  return (
    <div className="relative z-10 aspect-[9/16] w-full overflow-hidden bg-[#280811] sm:h-[100dvh] sm:w-auto lg:h-auto lg:w-full">
      <div className="relative z-10 h-full w-full">
        {/* 3D Heavily Decorated Rajwadi Geet Gunjan Backdrop */}
        <img
          src={geetGunjanBg}
          alt="Decorated Gujarati Rajwadi palace Geet Gunjan evening with Geetaben, Neela holding baby Bhatriji, and ladies playing dholak"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />

        {/* Seamless top royal maroon velvet fade bridging directly from Slide 4 (ZERO seam/line!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[23%]"
          style={{
            background:
              'linear-gradient(to bottom, #280811 0%, #280811 32%, rgba(43, 9, 19, 0.84) 60%, rgba(48, 10, 22, 0.32) 84%, transparent 100%)',
          }}
        />

        {/* Warm breathing chandelier, lantern & sconce glows */}
        {ROOM_LIGHTS.map((l, i) => (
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
                'radial-gradient(circle, rgba(255,238,176,0.46) 0%, rgba(255,186,78,0.18) 48%, transparent 74%)',
              mixBlendMode: 'screen',
            }}
            animate={{ opacity: [0.38, 0.82, 0.45, 0.86, 0.38], scale: [0.95, 1.08, 0.96, 1.06, 0.95] }}
            transition={{ duration: 3.4, repeat: Infinity, delay: l.delay, ease: 'easeInOut' }}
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

        {/* TOP HEADER — Pure Gujarati royal typography in unified #FCE6AA champagne gold */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[4.6%] z-30 flex flex-col items-center px-5 text-center"
        >
          <div className="mb-1 flex items-center gap-2.5">
            <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#FCE6AA]/85" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#FCE6AA] shadow-[0_0_8px_#F5D688]" />
            <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#FCE6AA]/85" />
          </div>

          <h2
            className="font-gujarati text-[2.3rem] font-bold leading-[1.15] tracking-wide text-[#FCE6AA] sm:text-[2.7rem]"
            style={{ filter: 'drop-shadow(0 3px 12px rgba(0,0,0,0.94))' }}
          >
            {GEET_GUNJAN_DATA.heading}
          </h2>

          <div className="my-1 flex items-center gap-2">
            <span className="h-px w-7 bg-gradient-to-r from-transparent to-[#FCE6AA]/65" />
            <span className="h-1 w-1 rotate-45 bg-[#FCE6AA]/90" />
            <span className="h-px w-7 bg-gradient-to-l from-transparent to-[#FCE6AA]/65" />
          </div>

          <p
            className="font-gujarati text-[12px] font-semibold tracking-wide text-[#FCE6AA] sm:text-[13.5px]"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))' }}
          >
            {GEET_GUNJAN_DATA.dateTime}
          </p>

          <p className="font-gujarati mt-0.5 text-[11px] font-medium tracking-wide text-[#FCE6AA]/88 drop-shadow-[0_2px_6px_rgba(0,0,0,0.94)] sm:text-[12.2px]">
            {GEET_GUNJAN_DATA.venue}
          </p>
        </motion.div>

        {/* LARGE FOREGROUND HOSTS: Urvashi & Jiyaan in emerald-teal & ivory-emerald outfits (smooth bottom dissolve!) */}
        <motion.div
          className="pointer-events-none absolute bottom-[2.5%] left-1/2 z-30 h-[42%] origin-bottom -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="h-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to top, transparent 0%, transparent 12%, rgba(0,0,0,0.55) 24%, #000 34%)',
              maskImage:
                'linear-gradient(to top, transparent 0%, transparent 12%, rgba(0,0,0,0.55) 24%, #000 34%)',
            }}
          >
            <motion.img
              src={geetGunjanHosts}
              alt="Urvashi and Jiyaan warmly welcoming guests with Namaste to Geet Gunjan"
              className="h-full w-auto max-w-none select-none"
              style={{
                filter:
                  'brightness(0.98) contrast(1.03) sepia(0.04) drop-shadow(0 10px 20px rgba(0,0,0,0.48))',
              }}
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Rich warm royal maroon velvet bottom gradient matching Slide 1 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[23%]"
          style={{
            background:
              'linear-gradient(to top, #280811 0%, #2B0913 32%, rgba(46, 10, 20, 0.58) 65%, transparent 100%)',
          }}
        />

        {/* BOTTOM GUJARATI WELCOME FOOTER — crystal clear over solid #280811 velvet */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className="pointer-events-none absolute inset-x-0 bottom-[2.4%] z-40 flex flex-col items-center px-4 text-center"
        >
          <p
            className="font-gujarati-cute text-[12px] font-semibold tracking-wide text-[#FCE6AA]/92 sm:text-[13.5px]"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))' }}
          >
            {GEET_GUNJAN_DATA.footerLine1}
          </p>
          <div className="my-1 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCE6AA]/75" />
            <span className="h-1 w-1 rotate-45 bg-[#FCE6AA]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCE6AA]/75" />
          </div>
          <p
            className="font-gujarati text-[13.5px] font-bold leading-[1.35] tracking-wide text-[#FCE6AA] sm:text-[15.2px]"
            style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.96))' }}
          >
            {GEET_GUNJAN_DATA.footerLine2}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
