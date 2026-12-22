import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RoyalScene from './components/RoyalScene';

export default function App() {
  // Smooth movie-like sequence:
  // 'closed' -> 'opening' -> 'entering' -> 'mandir'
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

    // 1. After doors swing wide open & family fades gently away, smooth camera dolly zooms straight inside
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entering');
      }, 1500)
    );

    // 2. Arrive seamlessly inside Ganpati Mandir
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('mandir');
        setMandirStage('arrive');
      }, 3400)
    );

    // 3. Deep Pragatya across all 8 real clay rangoli diyas
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('diya');
      }, 4200)
    );

    // 4. Peaceful glowing finale
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('pray');
      }, 7200)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('clap');
      }, 10200)
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100dvh] w-full bg-[#140307] text-[#FAF3E5] ${
          phase === 'mandir' ? 'overflow-y-auto overflow-x-clip' : 'overflow-hidden'
        }`}
      >
        <RoyalAtmosphere
          mode={phase === 'mandir' ? 'darshan' : phase === 'entering' ? 'entering' : 'gate'}
        />

        <RoyalScene
          phase={phase}
          mandirStage={mandirStage}
          onOpenDoor={handleOpenDoor}
        />
      </div>
    </MotionConfig>
  );
}
