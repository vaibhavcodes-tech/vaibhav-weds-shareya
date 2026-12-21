import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RoyalScene from './components/RoyalScene';

export default function App() {
  // Smooth movie-like sequence (silent for now; sound will be added later):
  // 'closed' -> 'opening' -> 'entering' -> 'mandir' ('arrive' -> 'diya' -> 'pray' -> 'clap')
  const [phase, setPhase] = useState('closed');
  const [mandirStage, setMandirStage] = useState('arrive');
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, []);

  const handleOpenDoor = () => {
    if (phase !== 'closed') return;
    clearTimers();
    setPhase('opening');

    // Smooth dolly-in straight through the open scalloped doorway
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entering');
      }, 2800)
    );

    // Reveal grand animated Ganpati Mandir
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('mandir');
        setMandirStage('arrive');
      }, 4550)
    );

    // Deep Pragatya across real clay rangoli diyas
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('diya');
      }, 6750)
    );

    // Peaceful Prayer
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('pray');
      }, 10200)
    );

    // Joyful glowing finale
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('clap');
      }, 13400)
    );
  };

  const handleReplay = () => {
    clearTimers();
    setPhase('closed');
    setMandirStage('arrive');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#140307] text-[#FAF3E5]">
        <RoyalAtmosphere
          mode={phase === 'mandir' ? 'darshan' : phase === 'entering' ? 'entering' : 'gate'}
        />

        <RoyalScene
          phase={phase}
          mandirStage={mandirStage}
          onOpenDoor={handleOpenDoor}
          onReplay={handleReplay}
        />
      </div>
    </MotionConfig>
  );
}
