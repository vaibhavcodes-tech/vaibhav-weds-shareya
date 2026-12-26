import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import calendarRoomBg from '../assets/calendar-room-bg.webp';
import kidsPlaying from '../assets/kids-playing.webp';
import toysLeft from '../assets/toys-left.webp';
import toysRight from '../assets/toys-right.webp';
import scrollClosed from '../assets/scroll-closed.webp';
import scrollOpen from '../assets/scroll-open.webp';
import { DECEMBER_2027_FUNCTIONS, WEDDING_TEXT } from '../data/weddingData';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
// Exact real calendar for December 2027: Dec 1, 2027 is Wednesday (index 3 in Sun-first week)
const DEC_2027_START_OFFSET = 3;
const DEC_2027_DAYS = 31;

const FUNCTION_MAP = Object.fromEntries(DECEMBER_2027_FUNCTIONS.map((f) => [f.day, f]));

/** Warm live glow halos placed precisely over the Rajwadi room's brass sconces & table lamps */
const ROOM_LAMPS = [
  { x: '16.5%', y: '41.5%', size: 58, delay: 0.1 },
  { x: '83.5%', y: '41.5%', size: 58, delay: 0.7 },
  { x: '14.5%', y: '60.8%', size: 68, delay: 0.35 },
  { x: '85.5%', y: '60.8%', size: 68, delay: 1.0 },
];

function LampGlow({ x, y, size, delay }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background:
          'radial-gradient(circle, rgba(255,238,175,0.52) 0%, rgba(255,190,82,0.2) 44%, transparent 74%)',
        mixBlendMode: 'screen',
      }}
      animate={{ opacity: [0.45, 0.85, 0.52, 0.9, 0.45], scale: [0.95, 1.08, 0.98, 1.05, 0.95] }}
      transition={{ duration: 3.2, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  );
}

/**
 * Slide 4 — Realistic Luxury 3D Royal Parchment Scroll Calendar (December 2027)
 * - Displays the real 3D rolled scroll tied with a crimson-maroon satin & gold-zari ribbon bow + lotus wax seal.
 * - Holds gracefully closed for 1.0 second after entering view, then smoothly unrolls into the matching
 *   open heirloom parchment scroll revealing the highlighted December 2027 calendar.
 * - Tap anytime to roll/unroll manually. Merged seamlessly from Slide 3 via #280811 velvet top fade.
 */
export default function CalendarScrollScene() {
  const sectionRef = useRef(null);
  const autoTimersRef = useRef([]);
  const hasAutoOpenedRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);

  const clearAutoTimers = () => {
    autoTimersRef.current.forEach((t) => window.clearTimeout(t));
    autoTimersRef.current = [];
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasAutoOpenedRef.current) return undefined;

    const triggerOpenSequence = () => {
      if (hasAutoOpenedRef.current) return;
      hasAutoOpenedRef.current = true;
      // Hold the real ribbon-tied royal scroll closed for 1.0s, then gracefully unroll!
      autoTimersRef.current.push(
        window.setTimeout(() => {
          setIsOpen(true);
        }, 1000)
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          triggerOpenSequence();
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      clearAutoTimers();
    };
  }, []);

  const handleManualToggle = () => {
    clearAutoTimers();
    hasAutoOpenedRef.current = true;
    setIsOpen((prev) => !prev);
  };

  const cells = [];
  for (let i = 0; i < DEC_2027_START_OFFSET; i++) cells.push(null);
  for (let d = 1; d <= DEC_2027_DAYS; d++) cells.push(d);

  return (
    <div
      ref={sectionRef}
      className="relative z-10 flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-[#280811] sm:aspect-auto sm:h-[100dvh] lg:h-auto lg:aspect-[9/16]"
    >
      {/* Seamless full-bleed blurred backdrop on tablets only (zero hard side cuts, zero distortion!) */}
      <img
        src={calendarRoomBg}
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
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[22%] sm:block lg:hidden"
        style={{ background: 'linear-gradient(to bottom, #280811 0%, #280811 32%, rgba(40,8,17,0.68) 68%, transparent 100%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-[16%] sm:block lg:hidden"
        style={{ background: 'linear-gradient(to top, #280811 0%, rgba(40,8,17,0.72) 45%, transparent 100%)' }}
      />
      <div className="tablet-feather-edges relative z-10 h-full w-full sm:w-auto sm:aspect-[9/16] lg:h-full lg:w-full">
      {/* 3D Rajwadi Drawing Room Backdrop */}
      <img
        src={calendarRoomBg}
        alt="Gujarati Rajwadi palace drawing room with antique chairs, brass lamps, and carved sandstone arch"
        className="h-full w-full object-cover object-center select-none"
        draggable={false}
      />

      {/* Seamless top royal maroon velvet fade bridging directly from Slide 3 (ZERO seam/line!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[20%]"
        style={{
          background:
            'linear-gradient(to bottom, #280811 0%, #280811 32%, rgba(43, 9, 19, 0.85) 60%, rgba(48, 10, 22, 0.35) 84%, transparent 100%)',
        }}
      />

      {/* Live warm flickering brass sconce & table lamp glows */}
      {ROOM_LAMPS.map((l, i) => (
        <LampGlow key={i} {...l} />
      ))}

      {/* TOP HEADER — Clean #FCE6AA champagne gold typography matching Slides 1–3 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-[4.8%] z-30 flex flex-col items-center px-4 text-center"
      >
        <div className="mb-1 flex items-center gap-2.5">
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#FCE6AA]/85" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#FCE6AA] shadow-[0_0_8px_#F5D688]" />
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#FCE6AA]/85" />
        </div>
        <h2
          className="font-en text-[1.95rem] font-bold leading-[1.15] tracking-[0.02em] text-[#FCE6AA] sm:text-[2.25rem]"
          style={{ filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.92))' }}
        >
          {WEDDING_TEXT.calendarHeading}
        </h2>
        <p
          className="mt-1 text-[11px] font-medium tracking-[0.26em] text-[#FCE6AA]/90 uppercase sm:text-[12px]"
          style={{
            fontFamily: "'Tiro Devanagari Hindi', Georgia, serif",
            filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.92))',
          }}
        >
          {WEDDING_TEXT.calendarMonthLabel}
        </p>
      </motion.div>

      {/* REALISTIC 3D ROYAL HEIRLOOM PARCHMENT SCROLL — centered cleanly inside the carved sandstone arch */}
      <button
        type="button"
        onClick={handleManualToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Roll up the royal wedding calendar scroll' : 'Open the December 2027 royal wedding calendar scroll'}
        className="absolute top-[20.5%] left-1/2 z-30 w-[61%] -translate-x-1/2 cursor-pointer touch-manipulation bg-transparent p-0 focus:outline-none"
      >
        <div className="relative w-full" style={{ aspectRatio: '640 / 793' }}>
          {/* 1. REALISTIC 3D OPEN HEIRLOOM PARCHMENT SCROLL (unrolls smoothly downward!) */}
          <motion.div
            initial={false}
            animate={
              isOpen
                ? { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }
                : { clipPath: 'inset(0% 0% 72% 0%)', opacity: 0 }
            }
            transition={{
              clipPath: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.4, delay: isOpen ? 0.1 : 0 },
            }}
            className="absolute inset-0"
          >
            <img
              src={scrollOpen}
              alt="Open antique royal parchment wedding scroll"
              className="h-full w-full object-contain select-none"
              style={{ filter: 'drop-shadow(0 16px 26px rgba(0,0,0,0.58))' }}
              draggable={false}
            />

            {/* Crisp December 2027 calendar printed directly onto the real ivory parchment paper */}
            <motion.div
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.55, delay: isOpen ? 0.42 : 0 }}
              className="absolute flex flex-col justify-center text-[#4A0E1C]"
              style={{
                left: '18.5%',
                right: '18.5%',
                top: '30.5%',
                bottom: '16.5%',
              }}
            >
              <div className="mb-1.5 flex flex-col items-center sm:mb-2">
                <p
                  className="text-[10.5px] font-bold tracking-[0.16em] text-[#5B1223] uppercase sm:text-[13px] md:text-[14px]"
                  style={{ fontFamily: "'Tiro Devanagari Hindi', Georgia, serif" }}
                >
                  December 2027
                </p>
                <div className="mt-1 flex items-center gap-1.5">
                  <span className="h-px w-6 bg-[#8D5A2A]/60 sm:w-8" />
                  <span className="h-1 w-1 rotate-45 bg-[#8E1E36]" />
                  <span className="h-px w-6 bg-[#8D5A2A]/60 sm:w-8" />
                </div>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 text-center text-[8.5px] font-bold tracking-wider text-[#7A3F20] sm:text-[10px] md:text-[11px]">
                {WEEKDAYS.map((wd, idx) => (
                  <span key={`${wd}-${idx}`}>{wd}</span>
                ))}
              </div>

              {/* December 2027 Dates — highlighted function dates ONLY */}
              <div className="mt-1 grid grid-cols-7 gap-y-[2px] text-center sm:mt-1.5 sm:gap-y-1">
                {cells.map((day, idx) => {
                  if (!day) return <span key={`empty-${idx}`} />;
                  const fn = FUNCTION_MAP[day];
                  return (
                    <div key={day} className="relative flex items-center justify-center py-[1px]">
                      {fn ? (
                        <motion.span
                          initial={{ scale: 0.8 }}
                          animate={{ scale: isOpen ? 1 : 0.8 }}
                          transition={{ duration: 0.4, delay: 0.55 }}
                          className="relative flex h-[19px] w-[19px] items-center justify-center rounded-full text-[9px] font-bold shadow-[0_1px_4px_rgba(74,14,28,0.28)] sm:h-[23px] sm:w-[23px] sm:text-[10.5px] md:h-[25px] md:w-[25px] md:text-[11.5px]"
                          style={{
                            backgroundColor: fn.isMain ? fn.color : fn.badgeBg,
                            color: fn.isMain ? '#FCE6AA' : '#4A0E1C',
                            border: `1.5px solid ${fn.color}`,
                          }}
                        >
                          {day}
                          {fn.isMain && (
                            <span
                              aria-hidden="true"
                              className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#FCE6AA] shadow-[0_0_5px_#E5B85A]"
                            />
                          )}
                        </motion.span>
                      ) : (
                        <span className="text-[8.8px] font-medium text-[#4A2218]/92 sm:text-[10.2px] md:text-[11px]">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* 2. REALISTIC 3D CLOSED SCROLL TIED WITH VELVET-SATIN RIBBON BOW & LOTUS WAX SEAL */}
          <AnimatePresence>
            {!isOpen && (
              <motion.div
                key="royal-closed-scroll"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03, y: 10 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-x-0 top-[0.5%] z-20"
              >
                <motion.img
                  src={scrollClosed}
                  alt="Rolled royal wedding scroll tied with maroon velvet-satin silk ribbon and gold lotus wax seal"
                  className="h-auto w-full select-none"
                  animate={{
                    filter: [
                      'drop-shadow(0 14px 24px rgba(0,0,0,0.58))',
                      'drop-shadow(0 16px 30px rgba(252,230,170,0.28)) drop-shadow(0 14px 24px rgba(0,0,0,0.55))',
                      'drop-shadow(0 14px 24px rgba(0,0,0,0.58))',
                    ],
                  }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  draggable={false}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>

      {/* Soft grounded carpet shadows beneath toys & kids */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[6.8%] left-1/2 z-20 h-6 w-[90%] -translate-x-1/2 rounded-full blur-[10px]"
        style={{ background: 'radial-gradient(ellipse, rgba(28,8,10,0.62) 0%, transparent 76%)' }}
      />

      {/* EXTRA TRADITIONAL WOODEN & PLUSH TOYS — proportional scaling on iPad & desktop */}
      <motion.img
        src={toysLeft}
        alt="Wooden rocking horse, rainbow stacking rings, and soft teddy bear"
        className="pointer-events-none absolute bottom-[9%] left-[1.5%] z-20 w-[27%] select-none"
        style={{ filter: 'brightness(0.95) contrast(1.03) sepia(0.06) drop-shadow(0 6px 12px rgba(0,0,0,0.48))' }}
        initial={{ opacity: 0, x: -12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.12 }}
        draggable={false}
      />
      <motion.img
        src={toysRight}
        alt="Painted wooden toy train, toy dholak drum, wooden blocks, and spinning top"
        className="pointer-events-none absolute right-[1%] bottom-[9%] z-20 w-[28%] select-none"
        style={{ filter: 'brightness(0.95) contrast(1.03) sepia(0.06) drop-shadow(0 6px 12px rgba(0,0,0,0.48))' }}
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay: 0.16 }}
        draggable={false}
      />

      {/* JIYAAN & BHATRIJI PLAYING WITH TRADITIONAL WOODEN TOYS — proportional scaling on iPad & desktop */}
      <motion.div
        className="pointer-events-none absolute bottom-[6.4%] left-1/2 z-30 w-[62%] origin-bottom -translate-x-1/2"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          src={kidsPlaying}
          alt="Jiyaan and baby Bhatriji playing joyfully with traditional wooden toys"
          className="h-auto w-full select-none"
          style={{
            filter:
              'brightness(0.96) contrast(1.03) sepia(0.05) drop-shadow(0 10px 18px rgba(0,0,0,0.52))',
          }}
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          draggable={false}
        />
      </motion.div>

      {/* Compact symmetrical fluffy clouds — tight padding around text, clear gap from both kids & scroll finials */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Bhatriji's fluffy cloud (left) */}
            <motion.div
              key="bhatriji-cloud"
              aria-label="Bhatriji says: please definitely come to my Kaku's wedding"
              initial={{ opacity: 0, scale: 0.78, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -2, 0] }}
              exit={{ opacity: 0, scale: 0.82, y: 6 }}
              transition={{
                opacity: { duration: 0.45, delay: 0.95 },
                scale: { duration: 0.5, delay: 0.95, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 3.1, delay: 1.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute bottom-[27.6%] left-[1.4%] z-40 w-[24.5%]"
            >
              <motion.div
                animate={{
                  filter: [
                    'drop-shadow(0 4px 8px rgba(0,0,0,0.45))',
                    'drop-shadow(0 0 10px rgba(252,230,170,0.68)) drop-shadow(0 4px 10px rgba(0,0,0,0.45))',
                    'drop-shadow(0 4px 8px rgba(0,0,0,0.45))',
                  ],
                }}
                transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex w-full items-center justify-center"
                style={{ aspectRatio: '200 / 88' }}
              >
                <svg viewBox="0 0 200 88" className="absolute inset-0 h-full w-full overflow-visible">
                  <defs>
                    <linearGradient id="cloudGradL" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFDF5" />
                      <stop offset="100%" stopColor="#F4DFB2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M28 76 C12 76, 4 66, 8 52 C2 40, 10 24, 26 22 C34 10, 56 6, 74 14 C88 4, 118 4, 132 14 C150 6, 170 12, 176 24 C192 26, 198 42, 192 54 C196 68, 186 76, 170 76 Z"
                    fill="url(#cloudGradL)"
                    stroke="#C8963A"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Curved thought-bubble dots starting from bottom-center & arcing toward Bhatriji */}
                  <circle cx="98" cy="92" r="8.5" fill="#FBF0D2" stroke="#C8963A" strokeWidth="2" />
                  <circle cx="118" cy="111" r="6.8" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.9" />
                  <circle cx="144" cy="126" r="5.2" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.8" />
                  <circle cx="174" cy="136" r="3.8" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.6" />
                </svg>
                <p className="font-gujarati-cute relative z-10 px-[6%] pt-[5%] pb-[6%] text-center text-[7.8px] leading-[1.2] font-bold text-[#4A0E1C] sm:text-[9.2px] lg:text-[10.4px]">
                  મારા કાકુના
                  <br />
                  લગ્નમાં જરૂર આવજો!
                </p>
              </motion.div>
            </motion.div>

            {/* Jiyaan's fluffy cloud (right) */}
            <motion.div
              key="jiyaan-cloud"
              aria-label="Jiyaan says: please definitely come to my Mamu's wedding"
              initial={{ opacity: 0, scale: 0.78, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: [0, -2, 0] }}
              exit={{ opacity: 0, scale: 0.82, y: 6 }}
              transition={{
                opacity: { duration: 0.45, delay: 1.4 },
                scale: { duration: 0.5, delay: 1.4, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 3.3, delay: 1.95, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="pointer-events-none absolute right-[1.4%] bottom-[27.6%] z-40 w-[24.5%]"
            >
              <motion.div
                animate={{
                  filter: [
                    'drop-shadow(0 4px 8px rgba(0,0,0,0.45))',
                    'drop-shadow(0 0 10px rgba(252,230,170,0.68)) drop-shadow(0 4px 10px rgba(0,0,0,0.45))',
                    'drop-shadow(0 4px 8px rgba(0,0,0,0.45))',
                  ],
                }}
                transition={{ duration: 2.0, delay: 0.65, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex w-full items-center justify-center"
                style={{ aspectRatio: '200 / 88' }}
              >
                <svg viewBox="0 0 200 88" className="absolute inset-0 h-full w-full overflow-visible">
                  <defs>
                    <linearGradient id="cloudGradR" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFDF5" />
                      <stop offset="100%" stopColor="#F4DFB2" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M28 76 C12 76, 4 66, 8 52 C2 40, 10 24, 26 22 C34 10, 56 6, 74 14 C88 4, 118 4, 132 14 C150 6, 170 12, 176 24 C192 26, 198 42, 192 54 C196 68, 186 76, 170 76 Z"
                    fill="url(#cloudGradR)"
                    stroke="#C8963A"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Curved thought-bubble dots starting from bottom-center & arcing toward Jiyaan */}
                  <circle cx="102" cy="92" r="8.5" fill="#FBF0D2" stroke="#C8963A" strokeWidth="2" />
                  <circle cx="82" cy="111" r="6.8" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.9" />
                  <circle cx="56" cy="126" r="5.2" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.8" />
                  <circle cx="26" cy="136" r="3.8" fill="#FBF0D2" stroke="#C8963A" strokeWidth="1.6" />
                </svg>
                <p className="font-gujarati-cute relative z-10 px-[6%] pt-[5%] pb-[6%] text-center text-[7.8px] leading-[1.2] font-bold text-[#4A0E1C] sm:text-[9.2px] lg:text-[10.4px]">
                  મારા મામુના
                  <br />
                  લગ્નમાં જરૂર આવજો!
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Soft warm royal maroon velvet bottom gradient melting carpet edge cleanly into #280811 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[14%]"
        style={{
          background:
            'linear-gradient(to top, #280811 0%, rgba(40, 8, 17, 0.78) 25%, rgba(48, 10, 22, 0.28) 65%, transparent 100%)',
        }}
      />
      </div>
    </div>
  );
}
