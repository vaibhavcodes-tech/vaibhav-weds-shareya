import { motion, AnimatePresence } from 'framer-motion';
import { DoorOpen } from 'lucide-react';
import palaceCutout from '../assets/palace-facade-cutout.webp';
import rajwadiDoor from '../assets/rajwadi-door.jpg';
import ganpatiMandir from '../assets/ganpati-mandir.jpg';
import { FAMILY_MEMBERS, WEDDING_TEXT } from '../data/weddingData';
import FamilyMemberFigure from './FamilyMemberFigure';

/**
 * Grand Gujarati Rajwadi palace entrance with:
 * - Exact scalloped archway cutout letting Ganpati Mandir shine behind the doors
 * - Two true 3D carved wooden gate panels swinging outward from the stone jambs
 * - Full family welcome stage arranged harmoniously across the marble steps
 * - Cinematic dolly-in camera movement passing directly through the open doorway
 */
export default function RajwadiEntrance({
  phase,
  onOpenDoor,
  photos,
  onSelectFamily,
}) {
  const isClosed = phase === 'closed';
  const isOpening = phase === 'opening';
  const isEntering = phase === 'entering';

  const leftMembers = FAMILY_MEMBERS.filter((m) => m.wing === 'left');
  const centerMembers = FAMILY_MEMBERS.filter((m) => m.wing === 'center');
  const rightMembers = FAMILY_MEMBERS.filter((m) => m.wing === 'right');

  return (
    <motion.section
      key="rajwadi-entrance"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]"
    >
      {/* Ambient royal twilight backdrop around palace frame on wide desktops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(212, 162, 68, 0.2) 0%, rgba(72, 14, 24, 0.45) 45%, #120206 88%)',
        }}
      />

      {/* Cinematic Camera Stage (zooms directly through the doorway center at 50% 65%) */}
      <motion.div
        className="relative w-full max-w-[540px] flex-1 overflow-hidden sm:my-4 sm:flex-none sm:rounded-[28px] sm:border sm:border-[#E4BE6D]/35 sm:shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        style={{
          aspectRatio: '9 / 16',
          transformOrigin: '50% 65.5%',
          maxHeight: '100dvh',
        }}
        animate={
          isEntering
            ? { scale: 3.35, opacity: 0.25 }
            : isOpening
              ? { scale: 1.07, opacity: 1 }
              : { scale: 1, opacity: 1 }
        }
        transition={
          isEntering
            ? { duration: 1.75, ease: [0.55, 0.06, 0.68, 0.19] }
            : { duration: 2.1, ease: [0.22, 1, 0.36, 1] }
        }
      >
        {/* LAYER 1: Inner Ganpati Mandir glowing softly inside the open doorway */}
        <motion.div
          className="absolute overflow-hidden bg-[#1C0409]"
          style={{
            left: '36.6%',
            top: '52.2%',
            width: '26.8%',
            height: '25.8%',
          }}
          animate={{
            filter: isOpening || isEntering ? 'brightness(1.22)' : 'brightness(0.42)',
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          <img
            src={ganpatiMandir}
            alt="Inner Ganpati Mandir"
            className="h-full w-full scale-[1.18] object-cover object-center"
            draggable={false}
          />
          {/* Warm golden light beam burst spilling outward when doors part */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: isOpening ? 0.8 : isEntering ? 1 : 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 48%, rgba(255,244,196,0.75) 0%, rgba(242,188,78,0.34) 48%, rgba(164,86,16,0.08) 80%)',
            }}
          />
        </motion.div>

        {/* LAYER 2: Two Massive 3D Carved Wooden Rajwadi Gate Panels */}
        <div
          className="absolute z-10 overflow-visible"
          style={{
            left: '36.9%',
            top: '52.5%',
            width: '26.2%',
            height: '25.2%',
            perspective: '900px',
          }}
        >
          {/* Left Wooden Gate Leaf (hinged on left stone jamb) */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: isOpening || isEntering ? -108 : 0 }}
            transition={{ duration: 2.05, ease: [0.32, 0.04, 0.24, 1] }}
            className="absolute top-0 left-0 h-full w-1/2 overflow-hidden"
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              boxShadow: 'inset -3px 0 10px rgba(0,0,0,0.65), 4px 0 18px rgba(0,0,0,0.6)',
            }}
          >
            <img
              src={rajwadiDoor}
              alt="Left carved Rajwadi wooden door"
              className="h-full w-full object-cover object-right"
              draggable={false}
            />
            {/* Warm golden seam highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-[#FFE6A3]/60 via-[#C6933A]/80 to-[#6B4310]"
            />
          </motion.div>

          {/* Right Wooden Gate Leaf (horizontally mirrored, hinged on right stone jamb) */}
          <motion.div
            initial={{ rotateY: 0 }}
            animate={{ rotateY: isOpening || isEntering ? 108 : 0 }}
            transition={{ duration: 2.05, ease: [0.32, 0.04, 0.24, 1] }}
            className="absolute top-0 right-0 h-full w-1/2 overflow-hidden"
            style={{
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
              boxShadow: 'inset 3px 0 10px rgba(0,0,0,0.65), -4px 0 18px rgba(0,0,0,0.6)',
            }}
          >
            <img
              src={rajwadiDoor}
              alt="Right carved Rajwadi wooden door"
              className="h-full w-full -scale-x-100 object-cover object-right"
              draggable={false}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#FFE6A3]/60 via-[#C6933A]/80 to-[#6B4310]"
            />
          </motion.div>
        </div>

        {/* LAYER 3: Razor-sharp Carved Palace Facade with Transparent Scalloped Archway */}
        <img
          src={palaceCutout}
          alt="Gujarati Rajwadi Royal Palace Entrance"
          className="pointer-events-none relative z-20 h-full w-full object-cover object-center select-none"
          draggable={false}
        />

        {/* Warm spilling threshold light cast onto the marble steps when doors open */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scaleY: 0.4 }}
          animate={{
            opacity: isOpening || isEntering ? 0.78 : 0,
            scaleY: isOpening || isEntering ? 1 : 0.4,
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-[18%] bottom-[8%] z-20 h-[22%] origin-top rounded-b-full blur-xl"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(255,224,132,0.85) 0%, rgba(224,148,42,0.3) 55%, transparent 82%)',
          }}
        />

        {/* Top soft sky vignette for luminous Hindi & English royal header */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[24%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(18, 3, 7, 0.78) 0%, rgba(24, 5, 10, 0.38) 55%, transparent 100%)',
          }}
        />

        {/* Bottom soft vignette so the welcome text & CTA stay crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[34%]"
          style={{
            background:
              'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(28, 5, 11, 0.72) 52%, transparent 100%)',
          }}
        />

        {/* TOP OF GATE: Prominent Royal Hindi + English Titles */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: isEntering ? 0 : 1, y: isEntering ? -24 : 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-[4.5%] z-30 flex flex-col items-center px-4 text-center"
        >
          <div className="mb-1 flex items-center gap-2">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#F0C86E]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#F5D688] shadow-[0_0_8px_#F5D688]" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#F0C86E]" />
          </div>

          <h1 className="font-hindi text-royal-gold-shimmer text-[2.15rem] leading-[1.3] font-bold tracking-wide sm:text-[2.65rem]">
            {WEDDING_TEXT.hindiTitle}
          </h1>

          <p className="font-cinzel text-royal-gold mt-0.5 text-[0.9rem] font-semibold tracking-[0.26em] sm:text-[1.08rem]">
            {WEDDING_TEXT.coupleTitle}
          </p>
        </motion.div>

        {/* FAMILY WELCOME SCENE arranged gracefully in front of the palace steps */}
        <motion.div
          className="absolute inset-x-0 bottom-[19.5%] z-30 flex items-end justify-center px-1 sm:bottom-[19%] sm:px-2"
          animate={{
            opacity: isEntering ? 0 : 1,
          }}
          transition={{ duration: 0.65 }}
        >
          {/* Left Wing: Avnish & Neela (holding Little Niece) */}
          <motion.div
            animate={{
              x: isOpening || isEntering ? -14 : 0,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-end gap-1 pr-2.5 sm:gap-1.5 sm:pr-3.5"
          >
            {leftMembers.map((member) => (
              <FamilyMemberFigure
                key={member.id}
                member={member}
                photos={photos}
                isWelcoming={isOpening}
                onSelect={onSelectFamily}
              />
            ))}
          </motion.div>

          {/* Center Prominent: Vaibhav (holding Late Arvindbhai's Framed Photo) & Geetaben */}
          <motion.div
            animate={{
              scale: isOpening ? 1.03 : 1,
            }}
            transition={{ duration: 1.3 }}
            className="mx-0.5 flex items-end gap-1 sm:mx-1.5 sm:gap-2"
          >
            {centerMembers.map((member) => (
              <FamilyMemberFigure
                key={member.id}
                member={member}
                photos={photos}
                isWelcoming={isOpening}
                onSelect={onSelectFamily}
              />
            ))}
          </motion.div>

          {/* Right Wing: Urvashi, Jiyaan (front child height), Niket Kumar */}
          <motion.div
            animate={{
              x: isOpening || isEntering ? 14 : 0,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-end gap-0.5 pl-1 sm:gap-1.5 sm:pl-2"
          >
            {rightMembers.map((member) => (
              <FamilyMemberFigure
                key={member.id}
                member={member}
                photos={photos}
                isWelcoming={isOpening}
                onSelect={onSelectFamily}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Welcome Instruction & OPEN THE DOOR Button */}
        <AnimatePresence>
          {isClosed && (
            <motion.div
              key="welcome-cta"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="absolute inset-x-0 bottom-[3%] z-40 flex flex-col items-center gap-3 px-4 text-center"
            >
              <p className="font-gujarati max-w-[340px] text-[12.5px] leading-relaxed font-medium text-[#FFF1CC] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-[13.5px]">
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

        {/* Subtle welcome banner while doors swing open */}
        <AnimatePresence>
          {isOpening && (
            <motion.div
              key="opening-toast"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              className="pointer-events-none absolute inset-x-0 bottom-[6%] z-40 flex justify-center px-4 text-center"
            >
              <p className="font-serif-royal rounded-full border border-[#E4BE6D]/45 bg-[#1B0409]/78 px-5 py-1.5 text-[1.05rem] italic tracking-wide text-[#FFF0C2] backdrop-blur-sm">
                Welcome into our home...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}
