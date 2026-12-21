import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Images, Volume2, VolumeX } from 'lucide-react';
import RoyalAtmosphere from './components/RoyalAtmosphere';
import RajwadiEntrance from './components/RajwadiEntrance';
import GanpatiDarshan from './components/GanpatiDarshan';
import FamilyPhotoDrawer from './components/FamilyPhotoDrawer';
import { PHOTO_SLOTS } from './data/weddingData';
import { templeAudio } from './utils/templeAudio';

const PHOTOS_STORAGE_KEY = 'vws_family_photos_v1';

function loadSavedPhotos() {
  try {
    const raw = localStorage.getItem(PHOTOS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function App() {
  // Sequence: 'closed' -> 'opening' -> 'entering' -> 'darshan'
  const [phase, setPhase] = useState('closed');
  const [muted, setMuted] = useState(false);
  const [photoDrawerOpen, setPhotoDrawerOpen] = useState(false);
  const [focusedMemberId, setFocusedMemberId] = useState(null);
  const [photos, setPhotos] = useState(() => loadSavedPhotos());

  // Optionally detect real photographs placed directly inside public/family/<id>.jpg
  useEffect(() => {
    const checks = PHOTO_SLOTS.map(async (slot) => {
      if (photos[slot.id]) return null;
      const url = `/family/${slot.id}.jpg`;
      try {
        const res = await fetch(url, { method: 'HEAD' });
        if (res.ok && res.headers.get('content-type')?.startsWith('image/')) {
          return [slot.id, url];
        }
      } catch {}
      return null;
    });
    Promise.all(checks).then((results) => {
      const found = results.filter(Boolean);
      if (found.length > 0) {
        setPhotos((prev) => {
          const next = { ...prev };
          found.forEach(([id, url]) => {
            if (!next[id]) next[id] = url;
          });
          return next;
        });
      }
    });
  }, []);

  useEffect(() => {
    return () => templeAudio.stop();
  }, []);

  const handleOpenDoor = () => {
    if (phase !== 'closed') return;
    templeAudio.startDarshanAmbience();
    setPhase('opening');

    // Camera smoothly moves forward through the open gate at 2.15s
    window.setTimeout(() => {
      setPhase('entering');
    }, 2150);

    // Reveal full Divine Ganpati Darshan sanctum at 3.85s
    window.setTimeout(() => {
      setPhase('darshan');
      templeAudio.playTempleBell(587.33, 0.28);
    }, 3850);
  };

  const handleReplay = () => {
    setPhase('closed');
    templeAudio.playTempleBell(523.25, 0.2);
  };

  const handleToggleMute = () => {
    const nextMuted = templeAudio.toggleMute();
    setMuted(nextMuted);
  };

  const handleUpdatePhoto = (id, dataUrl) => {
    setPhotos((prev) => {
      const next = { ...prev };
      if (dataUrl) next[id] = dataUrl;
      else delete next[id];
      try {
        localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota error silently
      }
      return next;
    });
  };

  const handleSelectFamily = (id) => {
    setFocusedMemberId(id);
    setPhotoDrawerOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-hidden bg-[#140307] text-[#FAF3E5]">
        {/* Lightweight Three.js 3D atmosphere (golden dust motes + falling petals) */}
        <RoyalAtmosphere mode={phase === 'darshan' ? 'darshan' : phase === 'entering' ? 'entering' : 'gate'} />

        {/* Subtle Floating Royal Controls */}
        <div
          className="fixed z-40 flex items-center gap-2"
          style={{
            top: 'max(0.85rem, env(safe-area-inset-top))',
            right: 'max(0.85rem, env(safe-area-inset-right))',
          }}
        >
          <button
            type="button"
            onClick={() => {
              setFocusedMemberId(null);
              setPhotoDrawerOpen(true);
            }}
            aria-label="Manage family photos"
            className="inline-flex h-10 cursor-pointer touch-manipulation items-center gap-1.5 rounded-full border border-[#E4BE6D]/45 bg-[#1E050B]/80 px-3 text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16]"
          >
            <Images className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Family Photos</span>
          </button>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Unmute temple audio' : 'Mute temple audio'}
            className="flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-[#E4BE6D]/45 bg-[#1E050B]/80 text-[#F7DC96] backdrop-blur-md transition hover:bg-[#3A0A16]"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        {/* Main Interactive Sequence */}
        <AnimatePresence mode="wait">
          {phase !== 'darshan' ? (
            <RajwadiEntrance
              key="entrance-scene"
              phase={phase}
              onOpenDoor={handleOpenDoor}
              photos={photos}
              onSelectFamily={handleSelectFamily}
            />
          ) : (
            <GanpatiDarshan key="darshan-scene" onReplay={handleReplay} />
          )}
        </AnimatePresence>

        {/* Authentic Family Photograph Upload Drawer */}
        <FamilyPhotoDrawer
          isOpen={photoDrawerOpen}
          onClose={() => setPhotoDrawerOpen(false)}
          photos={photos}
          onUpdatePhoto={handleUpdatePhoto}
          focusId={focusedMemberId}
        />
      </div>
    </MotionConfig>
  );
}
