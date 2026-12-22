import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import calendarRoomBg from '../assets/calendar-room-bg.webp';
import kidsPlaying from '../assets/kids-playing.webp';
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

/** Ornate turned teakwood & antique-gold scroll roller stick */
function ScrollStick({ position = 'top' }) {
  return (
    <div className="relative flex w-[112%] -translate-x-[5.35%] items-center select-none">
      {/* Left antique gold turned finial */}
      <div
        className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#5D3908]/80 shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #FFF0BA 0%, #E5B85A 48%, #7A4B0E 100%)',
        }}
      />
      <div
        className="h-5 w-1.5 shrink-0 rounded-[2px] border border-[#543208]/70"
        style={{
          background:
            'linear-gradient(to bottom, #FCE6A2 0%, #BA8528 52%, #593608 100%)',
        }}
      />
      {/* Cylindrical turned wooden dowel */}
      <div
        className={`relative h-[18px] flex-1 border-y border-[#3B1E08]/70 ${
          position === 'top'
            ? 'shadow-[0_6px_14px_rgba(0,0,0,0.62)]'
            : 'shadow-[0_8px_18px_rgba(0,0,0,0.72)]'
        }`}
        style={{
          background:
            'linear-gradient(to bottom, #8A5325 0%, #B8793E 26%, #6B3C17 62%, #3D1F09 100%)',
        }}
      >
        {/* Subtle brass ring collars near ends */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-3 w-1.5"
          style={{
            background: 'linear-gradient(to bottom, #FCE6A2, #B98324, #593508)',
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-3 w-1.5"
          style={{
            background: 'linear-gradient(to bottom, #FCE6A2, #B98324, #593508)',
          }}
        />
      </div>
      {/* Right antique gold turned finial */}
      <div
        className="h-5 w-1.5 shrink-0 rounded-[2px] border border-[#543208]/70"
        style={{
          background:
            'linear-gradient(to bottom, #FCE6A2 0%, #BA8528 52%, #593608 100%)',
        }}
      />
      <div
        className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#5D3908]/80 shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, #FFF0BA 0%, #E5B85A 48%, #7A4B0E 100%)',
        }}
      />
    </div>
  );
}

/**
 * Slide 4 — Old-Style Interactive Rolled Parchment Scroll Calendar (December 2027)
 * Set inside a cozy Gujarati Rajwadi drawing room with Jiyaan & Bhatriji playing on the carpet below.
 * Merged seamlessly from Slide 3 via matching #280811 royal maroon velvet top fade.
 */
export default function CalendarScrollScene() {
  const [isOpen, setIsOpen] = useState(false);

  const cells = [];
  for (let i = 0; i < DEC_2027_START_OFFSET; i++) cells.push(null);
  for (let d = 1; d <= DEC_2027_DAYS; d++) cells.push(d);

  return (
    <div
      className="relative z-10 w-full overflow-hidden bg-[#280811]"
      style={{ aspectRatio: '9 / 16' }}
    >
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

      {/* INTERACTIVE OLD-STYLE ROLLED PARCHMENT SCROLL CALENDAR — framed perfectly inside the carved sandstone arch */}
      <div className="absolute top-[23.5%] left-1/2 z-30 flex w-[56%] max-w-[300px] -translate-x-1/2 flex-col items-center">
        {/* Hanging silk cord & antique gold pin */}
        <div className="relative mb-0.5 flex flex-col items-center">
          <span className="h-2.5 w-2.5 rounded-full border border-[#5D3908] bg-gradient-to-br from-[#FFF0BA] via-[#DFAF4E] to-[#7A4B0E] shadow-[0_2px_6px_rgba(0,0,0,0.65)]" />
          <svg viewBox="0 0 120 20" className="-mt-0.5 h-4 w-28 overflow-visible" fill="none">
            <path d="M60 0 L8 19 M60 0 L112 19" stroke="#D9A84C" strokeWidth="1.5" opacity="0.9" />
          </svg>
        </div>

        {/* Clickable scroll wrapper — tap to unroll / re-roll! */}
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Roll up the wedding calendar scroll' : 'Tap to open the December 2027 wedding calendar scroll'}
          className="group relative flex w-full cursor-pointer touch-manipulation flex-col items-center bg-transparent p-0 focus:outline-none"
        >
          {/* TOP STICK */}
          <div className="relative z-20 w-full">
            <ScrollStick position="top" />
          </div>

          {/* UNFURLING AGED PARCHMENT BODY */}
          <motion.div
            initial={false}
            animate={{
              height: isOpen ? 'auto' : 24,
              opacity: 1,
            }}
            transition={{
              height: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
            }}
            className="relative z-10 w-[94%] overflow-hidden border-x border-[#9F713A]/70 shadow-[0_14px_30px_rgba(0,0,0,0.55)]"
            style={{
              background:
                'linear-gradient(180deg, #CFA469 0%, #F3E2BA 7%, #F7EAD0 50%, #EFE0BC 92%, #CBA167 100%)',
            }}
          >
            {/* Subtle aged paper fiber & warm border frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, rgba(130,86,38,0.14) 0px, rgba(130,86,38,0.14) 1px, transparent 1px, transparent 14px)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-[2px] border border-[#8D5A2A]/45"
            />

            {/* Rolled-closed wax seal pulse hint */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  key="closed-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-6 w-full items-center justify-center"
                >
                  <div className="relative flex items-center justify-center">
                    <motion.span
                      className="absolute h-6 w-6 rounded-full border border-[#8E1E36]/75"
                      animate={{ scale: [0.5, 1.55], opacity: [0.85, 0] }}
                      transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut' }}
                    />
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-[#B82D49] to-[#5E0E21] shadow-[0_0_8px_rgba(110,15,36,0.65)]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Full December 2027 Calendar content revealed smoothly as scroll unrolls */}
            <motion.div
              animate={{ opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.45, delay: isOpen ? 0.28 : 0 }}
              className={`relative px-2 py-2.5 text-[#4A0E1C] sm:px-3 sm:py-3 ${
                isOpen ? 'pointer-events-auto' : 'pointer-events-none select-none'
              }`}
            >
              {/* Month Title */}
              <div className="mb-1 flex flex-col items-center">
                <p
                  className="text-[10.5px] font-bold tracking-[0.14em] text-[#5B1223] uppercase sm:text-[12px]"
                  style={{ fontFamily: "'Tiro Devanagari Hindi', Georgia, serif" }}
                >
                  December 2027
                </p>
                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="h-px w-6 bg-[#8D5A2A]/55" />
                  <span className="h-1 w-1 rotate-45 bg-[#8E1E36]" />
                  <span className="h-px w-6 bg-[#8D5A2A]/55" />
                </div>
              </div>

              {/* Weekday Headers */}
              <div className="grid grid-cols-7 text-center text-[8.5px] font-bold tracking-wider text-[#7A3F20] sm:text-[9.5px]">
                {WEEKDAYS.map((wd, idx) => (
                  <span key={`${wd}-${idx}`}>{wd}</span>
                ))}
              </div>

              {/* December 2027 Date Cells */}
              <div className="mt-0.5 grid grid-cols-7 gap-y-[1px] text-center">
                {cells.map((day, idx) => {
                  if (!day) return <span key={`empty-${idx}`} />;
                  const fn = FUNCTION_MAP[day];
                  return (
                    <div key={day} className="relative flex items-center justify-center py-[1px]">
                      {fn ? (
                        <motion.span
                          initial={{ scale: 0.75 }}
                          animate={{ scale: isOpen ? 1 : 0.75 }}
                          transition={{ duration: 0.35, delay: 0.45 }}
                          title={`${day} Dec 2027 — ${fn.title}`}
                          className="relative flex h-[18px] w-[18px] items-center justify-center rounded-full text-[9px] font-bold shadow-[0_1px_4px_rgba(74,14,28,0.28)] sm:h-[21px] sm:w-[21px] sm:text-[10px]"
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
                        <span className="text-[8.8px] font-medium text-[#4A2218]/90 sm:text-[9.8px]">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Highlighted Wedding Function Legend */}
              <div className="mt-1.5 border-t border-[#9B6B38]/35 pt-1">
                <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-left">
                  {DECEMBER_2027_FUNCTIONS.map((fn) => (
                    <div key={fn.day} className="flex items-center gap-1">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full border border-[#4A0E1C]/20"
                        style={{ backgroundColor: fn.color }}
                      />
                      <span className="truncate text-[7.2px] leading-tight font-semibold text-[#4A0E1C] sm:text-[8.4px]">
                        {fn.day} Dec • {fn.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* BOTTOM STICK */}
          <div className="relative z-20 w-full">
            <ScrollStick position="bottom" />
          </div>
        </button>
      </div>

      {/* Soft grounded carpet shadow right underneath Jiyaan, Bhatriji & their toys */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[6.8%] left-1/2 z-20 h-6 w-[58%] -translate-x-1/2 rounded-full blur-[9px]"
        style={{ background: 'radial-gradient(ellipse, rgba(28,8,10,0.62) 0%, transparent 74%)' }}
      />

      {/* JIYAAN & BHATRIJI PLAYING WITH TRADITIONAL WOODEN TOYS — seated squarely on the royal carpet */}
      <motion.div
        className="pointer-events-none absolute bottom-[6.4%] left-1/2 z-30 w-[64%] max-w-[340px] origin-bottom -translate-x-1/2"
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

      {/* Subtle warm royal maroon velvet bottom finish matching Slides 1–3 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[10%]"
        style={{
          background:
            'linear-gradient(to top, #280811 0%, rgba(40, 8, 17, 0.72) 45%, transparent 100%)',
        }}
      />
    </div>
  );
}
