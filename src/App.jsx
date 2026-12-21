import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RajwadiEntrance from './components/RajwadiEntrance';
import GanpatiDarshan from './components/GanpatiDarshan';
import { templeAudio } from './utils/templeAudio';

export default function App() {
  // Sequence: 'closed' -> 'opening' -> 'walking' -> 'entering' -> 'darshan'
  const [phase, setPhase] = useState('closed');
  const [muted, setMuted] = useState(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      templeAudio.stop();
    };
  }, []);

  const handleOpenDoor = () => {
    if (phase !== 'closed') return;
    clearTimers();
    templeAudio.startDarshanAmbience();
    setPhase('opening');

    // Once doors swing open wide, ALL cartoon characters walk inside!
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('walking');
      }, 1550)
    );

    // Camera smoothly follows the family right through the scalloped archway
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entering');
      }, 3650)
    );

    // Reveal inner Ganpati Mandir (Deep Pragatya -> Pray -> Clapping Aarti)
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('darshan');
        templeAudio.playTempleBell(587.33, 0.28);
      }, 5000)
    );
  };

  const handleReplay = () => {
    clearTimers();
    templeAudio.stopAartiClaps();
    setPhase('closed');
    templeAudio.playTempleBell(523.25, 0.2);
  };

  const handleToggleMute = () => {
    const nextMuted = templeAudio.toggleMute();
    setMuted(nextMuted);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#140307] text-[#FAF3E5]">
        {/* Three.js 3D atmosphere (golden dust motes + falling petals) */}
        <RoyalAtmosphere
          mode={phase === 'darshan' ? 'darshan' : phase === 'entering' || phase === 'walking' ? 'entering' : 'gate'}
        />

        {/* Subtle Floating Audio Toggle (zero upload buttons!) */}
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={muted ? 'Unmute temple audio' : 'Mute temple audio'}
          className="fixed z-50 flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#E4BE6D]/45 bg-[#1E050B]/82 text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16]"
          style={{
            top: 'max(0.85rem, env(safe-area-inset-top))',
            right: 'max(0.85rem, env(safe-area-inset-right))',
          }}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {/* Full Interactive Wedding Welcome Sequence */}
        <AnimatePresence mode="wait">
          {phase !== 'darshan' ? (
            <RajwadiEntrance
              key="entrance-scene"
              phase={phase}
              onOpenDoor={handleOpenDoor}
            />
          ) : (
            <GanpatiDarshan key="darshan-scene" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
