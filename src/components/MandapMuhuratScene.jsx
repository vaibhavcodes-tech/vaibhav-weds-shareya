import { motion } from 'framer-motion';
import mandapMuhuratBg from '../assets/mandap-muhurat-bg.webp';
import mandapMuhuratHosts from '../assets/mandap-muhurat-hosts.webp';
import { MANDAP_MUHURAT_DATA } from '../data/weddingData';

/** Gentle falling marigold petals evoking auspicious morning Mandap Muhurat blessings */
const MARIGOLD_PETALS = [
  { id: 1, left: '12%', size: 8, delay: 0.2, dur: 7.4, color: '#F59E0B', drift: 18 },
  { id: 2, left: '26%', size: 7, delay: 1.8, dur: 8.2, color: '#FBBF24', drift: -14 },
  { id: 3, left: '44%', size: 9, delay: 3.1, dur: 7.8, color: '#EA580C', drift: 16 },
  { id: 4, left: '63%', size: 7, delay: 0.9, dur: 8.5, color: '#F59E0B', drift: -18 },
  { id: 5, left: '78%', size: 8, delay: 2.5, dur: 7.2, color: '#FB923C', drift: 12 },
  { id: 6, left: '89%', size: 6, delay: 4.0, dur: 8.0, color: '#FDE047', drift: -12 },
];

/**
 * Slide 6 — મંડપ મુહૂર્ત (Morning Auspicious Courtyard Ceremony)
 * - Sunlit outdoor Rajwadi home courtyard with carved mandap, marigold & asopalav torans,
 *   brass mangal kalash, glowing havan kund, rangoli, urlis & festive dhol
 * - Background: Geetaben, Vaibhav & Late Arvindbhai's garlanded portrait (left),
 *   Urvashi, Niket Kumar & Jiyaan (right) — all wearing fresh morning yellow/coral outfits
 * - Foreground: Avnishbhai holding baby Bhatriji & Neela Bhabhi in Namaste (fresh Bandhani/yellow outfits),
 *   positioned at left-[52.5%] h-[48.5%] so all 9 family members & father's portrait stay 100% visible!
 */
export default function MandapMuhuratScene() {
  return (
    <div className="relative z-10 aspect-[9/16] w-full overflow-hidden bg-[#280811] sm:h-[100dvh] sm:w-auto lg:h-auto lg:w-full">
      <div className="relative z-10 h-full w-full">
        {/* 3D Sunlit Outdoor Rajwadi Mandap Muhurat Backdrop */}
        <img
          src={mandapMuhuratBg}
          alt="Sunlit Gujarati Rajwadi courtyard decorated for Mandap Muhurat with Geetaben, Vaibhav, Late Arvindbhai's garlanded portrait, Urvashi, Niket Kumar and Jiyaan"
          className="h-full w-full object-cover object-center select-none"
          draggable={false}
        />

        {/* Seamless top royal maroon velvet fade bridging directly from Slide 5 (ZERO seam/line!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[24%]"
          style={{
            background:
              'linear-gradient(to bottom, #280811 0%, #280811 32%, rgba(43, 9, 19, 0.85) 60%, rgba(48, 10, 22, 0.34) 84%, transparent 100%)',
          }}
        />

        {/* Soft diagonal golden morning sunbeam drifting across the courtyard */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute top-[14%] -left-[8%] z-10 h-[60%] w-[55%] origin-top -rotate-12 blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,244,196,0.28) 0%, rgba(255,208,108,0.08) 58%, transparent 100%)',
            mixBlendMode: 'screen',
          }}
          animate={{ opacity: [0.3, 0.62, 0.3], rotate: [-15, -10, -15] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Warm flickering sacred havan kund glow peeking above the foreground */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            left: '49.5%',
            top: '58.5%',
            width: 58,
            height: 58,
            background:
              'radial-gradient(circle, rgba(255,232,158,0.52) 0%, rgba(255,152,48,0.2) 50%, transparent 74%)',
            mixBlendMode: 'screen',
          }}
          animate={{ opacity: [0.45, 0.9, 0.55, 0.95, 0.45], scale: [0.92, 1.12, 0.96, 1.08, 0.92] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Subtle drifting golden marigold petals */}
        {MARIGOLD_PETALS.map((p) => (
          <motion.span
            key={p.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-20 rounded-full opacity-80"
            style={{
              left: p.left,
              top: '18%',
              width: p.size,
              height: p.size * 0.62,
              backgroundColor: p.color,
              boxShadow: '0 0 6px rgba(251,191,36,0.5)',
            }}
            initial={{ y: -10, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: [0, 320, 620],
              x: [0, p.drift, -p.drift * 0.5],
              opacity: [0, 0.85, 0.65, 0],
              rotate: [0, 140, 290],
            }}
            transition={{
              duration: p.dur,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
          />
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
            {MANDAP_MUHURAT_DATA.heading}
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
            {MANDAP_MUHURAT_DATA.dateTime}
          </p>

          <p className="font-gujarati mt-0.5 text-[11px] font-medium tracking-wide text-[#FCE6AA]/88 drop-shadow-[0_2px_6px_rgba(0,0,0,0.94)] sm:text-[12.2px]">
            {MANDAP_MUHURAT_DATA.venue}
          </p>
        </motion.div>

        {/* FOREGROUND HOSTS: Avnishbhai holding baby Bhatriji & Neela Bhabhi — framed cleanly so father's portrait stays 100% visible */}
        <motion.div
          className="pointer-events-none absolute bottom-[1%] left-[52.5%] z-30 h-[48.5%] origin-bottom -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="h-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to top, transparent 0%, transparent 8%, rgba(0,0,0,0.62) 19%, #000 28%)',
              maskImage:
                'linear-gradient(to top, transparent 0%, transparent 8%, rgba(0,0,0,0.62) 19%, #000 28%)',
            }}
          >
            <motion.img
              src={mandapMuhuratHosts}
              alt="Avnishbhai holding smiling baby Bhatriji alongside Neela Bhabhi warmly welcoming guests with Namaste to Mandap Muhurat"
              className="h-full w-auto max-w-none select-none"
              style={{
                filter:
                  'brightness(0.99) contrast(1.03) sepia(0.03) drop-shadow(0 10px 20px rgba(0,0,0,0.42))',
              }}
              animate={{ y: [0, -2.5, 0] }}
              transition={{ duration: 3.9, repeat: Infinity, ease: 'easeInOut' }}
              draggable={false}
            />
          </div>
        </motion.div>

        {/* Rich warm royal maroon velvet bottom gradient matching Slides 1 & 5 */}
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
          className="pointer-events-none absolute inset-x-0 bottom-[2.2%] z-40 flex flex-col items-center px-3.5 text-center"
        >
          <p
            className="font-gujarati-cute text-[12px] font-semibold tracking-wide text-[#FCE6AA]/92 sm:text-[13.5px]"
            style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.94))' }}
          >
            {MANDAP_MUHURAT_DATA.footerLine1}
          </p>
          <div className="my-1 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCE6AA]/75" />
            <span className="h-1 w-1 rotate-45 bg-[#FCE6AA]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCE6AA]/75" />
          </div>
          <p
            className="font-gujarati text-[12.6px] font-bold leading-[1.35] tracking-wide text-[#FCE6AA] sm:text-[14.4px]"
            style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.96))' }}
          >
            {MANDAP_MUHURAT_DATA.footerLine2}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
