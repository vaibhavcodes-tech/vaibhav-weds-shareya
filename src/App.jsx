import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RoyalScene from './components/RoyalScene';
import { weddingAudio } from './utils/weddingAudio';

export default function App() {
  // Smooth movie-like sequence:
  // 'closed' (soft welcome music) -> 'opening' -> 'entering' -> 'mandir' (Ganpati shloka ambience + bell ducking)
  const [phase, setPhase] = useState('closed');
  const [mandirStage, setMandirStage] = useState('arrive');
  const phaseRef = useRef('closed');
  const timersRef = useRef([]);
  phaseRef.current = phase;

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    // Attempt gentle welcome music right away; on mobile browsers that block autoplay,
    // unlock seamlessly on the guest's very first touch anywhere on the page.
    weddingAudio.playWelcomeMusic();

    const unlockOnFirstTouch = () => {
      weddingAudio.ensureContext();
      if (phaseRef.current === 'closed') {
        weddingAudio.playWelcomeMusic();
      }
      window.removeEventListener('pointerdown', unlockOnFirstTouch);
      window.removeEventListener('touchstart', unlockOnFirstTouch);
    };

    window.addEventListener('pointerdown', unlockOnFirstTouch, { passive: true });
    window.addEventListener('touchstart', unlockOnFirstTouch, { passive: true });

    return () => {
      clearTimers();
      window.removeEventListener('pointerdown', unlockOnFirstTouch);
      window.removeEventListener('touchstart', unlockOnFirstTouch);
      weddingAudio.stopAll();
    };
  }, []);

  const handleOpenDoor = () => {
    if (phase !== 'closed') return;
    clearTimers();
    weddingAudio.ensureContext();
    setPhase('opening');

    // 1. After doors swing wide open & family fades gently away, smooth camera dolly zooms straight inside
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entering');
      }, 1500)
    );

    // 2. Arrive seamlessly inside Ganpati Mandir -> crossfade smoothly into Ganpati Shloka music!
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('mandir');
        setMandirStage('arrive');
        weddingAudio.playGanpatiShlokaMusic();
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
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#140307] text-[#FAF3E5]">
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
