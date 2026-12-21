import { motion, AnimatePresence } from 'framer-motion';
import { Camera, RotateCcw, X } from 'lucide-react';
import { PHOTO_SLOTS } from '../data/weddingData';

/**
 * Lightweight client-side drawer allowing the family to attach their REAL
 * photographs (including Late Arvindbhai's dignified framed photo) on-device.
 * No fictional faces are generated and nothing is uploaded to any server.
 */
function compressPortrait(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const maxDim = 640;
      let { width, height } = img;
      if (Math.max(width, height) > maxDim) {
        const s = maxDim / Math.max(width, height);
        width = Math.round(width * s);
        height = Math.round(height * s);
      }
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = c.toDataURL('image/jpeg', 0.84);
      URL.revokeObjectURL(url);
      c.width = 0;
      c.height = 0;
      resolve(dataUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not load photo.'));
    };
    img.src = url;
  });
}

export default function FamilyPhotoDrawer({
  isOpen,
  onClose,
  photos,
  onUpdatePhoto,
  focusId,
}) {
  const handleFile = async (id, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const compressed = await compressPortrait(file);
      onUpdatePhoto(id, compressed);
    } catch {
      // Ignore unreadable files gracefully
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="photo-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#E4BE6D]/35 bg-[#1E050B] text-[#FAF3E5] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E4BE6D]/25 px-5 py-4">
              <div>
                <p className="font-cinzel text-[10px] tracking-[0.28em] uppercase text-[#E4BE6D]">
                  Authentic Family Portraits
                </p>
                <h2 className="font-serif-royal text-2xl font-semibold text-[#FFF4D6]">
                  Family Photographs
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close family photos panel"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E4BE6D]/40 bg-[#320812] text-[#FFF0C2] transition hover:bg-[#49101D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[#E4BE6D]/15 bg-[#2A0710]/80 px-5 py-3 text-[12px] leading-relaxed text-[#E9D7C2]">
              No fictional faces are invented. Add real photos below (or place files in{' '}
              <code className="rounded bg-black/35 px-1.5 py-0.5 text-[11px] text-[#F5D78A]">
                public/family/&lt;name&gt;.jpg
              </code>
              ). Saved privately inside this browser.
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {PHOTO_SLOTS.map((slot) => {
                const current = photos[slot.id];
                const isFocused = focusId === slot.id;
                const inputId = `family-photo-${slot.id}`;
                return (
                  <div
                    key={slot.id}
                    className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                      slot.important || isFocused
                        ? 'border-[#F0CB74]/65 bg-[#310913]'
                        : 'border-[#E4BE6D]/22 bg-[#25060E]'
                    }`}
                  >
                    <div className="flex h-14 w-12 shrink-0 items-center justify-center overflow-hidden rounded-t-full rounded-b-md border border-[#E4BE6D]/50 bg-[#180308]">
                      {current ? (
                        <img
                          src={current}
                          alt={slot.label}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <Camera className="h-4 w-4 text-[#E4BE6D]/65" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-medium text-[#FFF3D2]">
                        {slot.label}
                      </p>
                      <p className="text-[11px] text-[#CBB59F]">
                        {current ? 'Custom photo added' : `Default: /family/${slot.id}.jpg`}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <input
                        id={inputId}
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFile(slot.id, e)}
                        className="pointer-events-none absolute h-0 w-0 opacity-0"
                      />
                      <label
                        htmlFor={inputId}
                        className="flex min-h-[38px] cursor-pointer touch-manipulation items-center gap-1.5 rounded-full bg-[#E4BE6D] px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#24050B] transition hover:bg-[#F5D687]"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>{current ? 'Change' : 'Add'}</span>
                      </label>
                      {current && (
                        <button
                          type="button"
                          onClick={() => onUpdatePhoto(slot.id, null)}
                          aria-label={`Remove ${slot.label} photo`}
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4BE6D]/35 bg-[#1B0409] text-[#E4BE6D] hover:bg-[#3A0B16]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
