import { useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RoyalScene from './components/RoyalScene';
import { templeAudio } from './utils/templeAudio';

export default function App() {
  // Smooth movie-like sequence:
  // 'closed' (full door + TAP TO OPEN) -> 'opening' (doors swing + unified family group appears)
  // -> 'entering' (cinema dolly-in through doorway) -> 'mandir' ('arrive' -> 'diya' -> 'pray' -> 'clap')
  const [phase, setPhase] = useState('closed');
  const [mandirStage, setMandirStage] = useState('arrive');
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
        templeAudio.playTempleBell(587.33, 0.28);
      }, 4550)
    );

    // Deep Pragatya across the real clay rangoli diyas after family walks up to Ganpati Bappa
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('diya');
      }, 6750)
    );

    // Peaceful Prayer
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('pray');
        templeAudio.playTempleBell(659.25, 0.24);
      }, 10200)
    );

    // Joyful rhythmic clapping aarti
    timersRef.current.push(
      window.setTimeout(() => {
        setMandirStage('clap');
        templeAudio.startAartiClaps();
      }, 13400)
    );
  };

  const handleReplay = () => {
    clearTimers();
    templeAudio.stopAartiClaps();
    setPhase('closed');
    setMandirStage('arrive');
    templeAudio.playTempleBell(523.25, 0.2);
  };

  const handleToggleMute = () => {
    const nextMuted = templeAudio.toggleMute();
    setMuted(nextMuted);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#140307] text-[#FAF3E5]">
        <RoyalAtmosphere
          mode={phase === 'mandir' ? 'darshan' : phase === 'entering' ? 'entering' : 'gate'}
        />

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
