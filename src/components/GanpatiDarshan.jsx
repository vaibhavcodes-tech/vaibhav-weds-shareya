import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import ganpatiMandir from '../assets/ganpati-mandir.jpg';
import { FAMILY_MEMBERS, WEDDING_TEXT } from '../data/weddingData';
import { templeAudio } from '../utils/templeAudio';
import BrassDiya from './BrassDiya';
import CartoonCharacter from './CartoonCharacter';

/**
 * Inside Ganpati Mandir full story sequence:
 * 1. 'walk-in' -> All cartoon family members walk inside from the lower edge
 *                 and take their respectful semicircle places facing Ganpati Bappa!
 * 2. 'diya'    -> Deep Pragatya: Vaibhav & Geetaben hold glowing diyas as all 8 brass
 *                 diyas light up sequentially one by one.
 * 3. 'pray'    -> Peaceful Prayer: All characters fold hands high with closed happy eyes.
 * 4. 'clap'    -> Joyful Aarti Clapping: All characters clap rhythmically in exact sync
 *                 with soft manjira & clap audio + golden spark bursts!
 */
const MANDIR_SPOTS = {
  avnish: { left: 9, bottom: 13.5, z: 22 },
  neela: { left: 21.5, bottom: 12.2, z: 24 },
  vaibhav: { left: 36, bottom: 11.2, z: 28 },
  geetaben: { left: 64, bottom: 11.2, z: 28 },
  jiyaan: { left: 50, bottom: 9.8, z: 30 },
  urvashi: { left: 78.5, bottom: 12.2, z: 24 },
  niket: { left: 91, bottom: 13.5, z: 22 },
};

const DIYA_POSITIONS = [
  { id: 1, left: '12%', bottom: '29.5%', size: 'sm' },
  { id: 2, left: '24%', bottom: '27.8%', size: 'md' },
  { id: 3, left: '35%', bottom: '26.5%', size: 'md' },
  { id: 4, left: '44.5%', bottom: '25.8%', size: 'lg' },
  { id: 5, left: '55.5%', bottom: '25.8%', size: 'lg' },
  { id: 6, left: '65%', bottom: '26.5%', size: 'md' },
  { id: 7, left: '76%', bottom: '27.8%', size: 'md' },
  { id: 8, left: '88%', bottom: '29.5%', size: 'sm' },
];

export default function GanpatiDarshan({ onReplay }) {
  // 'walk-in' -> 'diya' -> 'pray' -> 'clap'
  const [stage, setStage] = useState('walk-in');
  const [litCount, setLitCount] = useState(0);

  useEffect(() => {
    const timers = [];

    // 1. After walking onto the marble floor, begin Deep Pragatya
    timers.push(window.setTimeout(() => setStage('diya'), 1450));

    // Light all 8 brass diyas sequentially during Deep Pragatya
    for (let i = 1; i <= 8; i++) {
      timers.push(window.setTimeout(() => setLitCount(i), 1600 + i * 330));
    }

    // 2. Serene group prayer moment
    timers.push(
      window.setTimeout(() => {
        setStage('pray');
        templeAudio.playTempleBell(587.33, 0.25);
      }, 4850)
    );

    // 3. Joyful rhythmic Aarti clapping!
    timers.push(
      window.setTimeout(() => {
        setStage('clap');
        templeAudio.startAartiClaps();
      }, 8100)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      templeAudio.stopAartiClaps();
    };
  }, []);

  const getPose = (member) => {
    if (stage === 'walk-in') return 'walk';
    if (stage === 'diya') {
      return member.id === 'vaibhav' || member.id === 'geetaben' ? 'diya' : 'namaste';
    }
    if (stage === 'pray') return 'pray';
    return 'clap';
  };

  const stageBanner =
    stage === 'diya'
      ? WEDDING_TEXT.deepPragatyaLabel
      : stage === 'pray'
        ? WEDDING_TEXT.prayLabel
        : stage === 'clap'
          ? WEDDING_TEXT.clapLabel
          : 'Entering the Sacred Mandir...';

  return (
    <motion.section
      key="ganpati-darshan"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#140307]"
    >
      {/* Warm surrounding sanctuary glow on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(255, 200, 92, 0.25) 0%, rgba(86, 18, 28, 0.48) 46%, #120206 90%)',
        }}
      />

      {/* Mandir Frame */}
      <motion.div
        initial={{ scale: 1.09 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[540px] flex-1 overflow-hidden sm:my-4 sm:flex-none sm:rounded-[28px] sm:border sm:border-[#E4BE6D]/45 sm:shadow-[0_30px_90px_rgba(0,0,0,0.88)]"
        style={{
          aspectRatio: '9 / 16',
          maxHeight: '100dvh',
        }}
      >
        <img
          src={ganpatiMandir}
          alt="Divine Ganpati Bappa inside traditional Hindu Mandir"
          className="h-full w-full object-cover object-top select-none"
          draggable={false}
        />

        {/* Breathing divine golden halo behind Ganpati Bappa */}
        <div
          aria-hidden="true"
          className="divine-glow-breathe pointer-events-none absolute top-[23%] left-1/2 h-[44%] w-[86%] -translate-x-1/2 rounded-full"
          style={{
            background:
              stage === 'clap'
                ? 'radial-gradient(circle, rgba(255, 240, 170, 0.52) 0%, rgba(245, 182, 54, 0.22) 45%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255, 236, 162, 0.36) 0%, rgba(242, 178, 56, 0.14) 44%, transparent 72%)',
            mixBlendMode: 'screen',
          }}
        />

        {/* Soft top & bottom vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[25%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(22, 4, 8, 0.86) 0%, rgba(30, 6, 10, 0.44) 55%, transparent 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
          style={{
            background:
              'linear-gradient(to top, rgba(18, 3, 7, 0.94) 0%, rgba(38, 8, 13, 0.65) 56%, transparent 100%)',
          }}
        />

        {/* Sacred Top Invocations */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25 }}
          className="pointer-events-none absolute inset-x-0 top-[4%] z-20 flex flex-col items-center px-5 text-center"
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

          {/* Active Ritual Badge (Deep Pragatya / Prayer / Clapping Aarti) */}
          <AnimatePresence mode="wait">
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="mt-2 rounded-full border border-[#E4BE6D]/45 bg-[#1D0409]/78 px-3.5 py-1 text-[10.5px] font-medium tracking-wider text-[#FFF0C6] backdrop-blur-sm sm:text-[11.5px]"
            >
              {stageBanner}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* 8 Traditional Brass Diyas lighting up one by one in front of Ganpati Bappa */}
        <div className="pointer-events-none absolute inset-0 z-20">
          {DIYA_POSITIONS.map((d, idx) => (
            <div
              key={d.id}
              className="absolute -translate-x-1/2"
              style={{ left: d.left, bottom: d.bottom }}
            >
              <BrassDiya lit={litCount >= idx + 1} size={d.size} delay={0.05} />
            </div>
          ))}
        </div>

        {/* All Cartoon Family Characters walking in -> Deep Pragatya -> Pray -> Clapping! */}
        <div className="pointer-events-none absolute inset-0 z-30">
          {FAMILY_MEMBERS.map((member) => {
            const spot = MANDIR_SPOTS[member.id];
            return (
              <motion.div
                key={member.id}
                className="absolute -translate-x-1/2"
                style={{ zIndex: spot.z }}
                initial={{
                  left: '50%',
                  bottom: '-18%',
                  scale: 0.72,
                  opacity: 0,
                }}
                animate={{
                  left: `${spot.left}%`,
                  bottom: `${spot.bottom}%`,
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  duration: 1.2,
                  delay: member.walkDelay * 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <CartoonCharacter
                  member={member}
                  pose={getPose(member)}
                  showNameplate={stage !== 'walk-in'}
                  size="mandir"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Subtitle & Controls */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="absolute inset-x-0 bottom-[2.2%] z-40 flex flex-col items-center gap-2 px-4 text-center"
        >
          <p className="font-serif-royal text-[1.1rem] italic tracking-wide text-[#FFF1CC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[1.28rem]">
            {WEDDING_TEXT.ganpatiSubtitle}
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#E4BE6D]/55 bg-[#20050A]/85 px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16] active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay</span>
          </button>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
