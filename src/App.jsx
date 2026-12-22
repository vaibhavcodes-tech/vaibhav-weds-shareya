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
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    // Preload both real MP3 tracks & start soft Indian wedding bansuri music right on reload.
    // Mobile browsers that block autoplay until first interaction unlock cleanly on first touch/click/key.
    weddingAudio.playWelcomeMusic();

    const unlockOnFirstGesture = () => {
      weddingAudio.unlockOnGesture();
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('touchstart', unlockOnFirstGesture);
      window.removeEventListener('click', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
    };

    window.addEventListener('pointerdown', unlockOnFirstGesture, { passive: true });
    window.addEventListener('touchstart', unlockOnFirstGesture, { passive: true });
    window.addEventListener('click', unlockOnFirstGesture, { passive: true });
    window.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    return () => {
      clearTimers();
      window.removeEventListener('pointerdown', unlockOnFirstGesture);
      window.removeEventListener('touchstart', unlockOnFirstGesture);
      window.removeEventListener('click', unlockOnFirstGesture);
      window.removeEventListener('keydown', unlockOnFirstGesture);
      weddingAudio.stopAll();
    };
  }, []);

  const handleOpenDoor = () => {
    if (phase !== 'closed') return;
    clearTimers();
    // Start the real chanted Ganpati Shloka song IMMEDIATELY inside the door-tap gesture!
    weddingAudio.playGanpatiShlokaMusic();
    setPhase('opening');

    // 1. After doors swing wide open & family fades gently away, smooth camera dolly zooms straight inside
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entering');
      }, 1500)
    );

    // 2. Arrive seamlessly inside Ganpati Mandir while the sacred shloka continues playing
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
