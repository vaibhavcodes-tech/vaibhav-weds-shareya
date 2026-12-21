import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

/**
 * Refined traditional Indian attire silhouette bust used ONLY until real
 * family reference photos are provided (so zero random fictional faces are invented).
 */
function TraditionalSilhouette({ id, garment, accent, tone }) {
  const isFemale = garment === 'saree-elder' || garment === 'saree-with-baby' || garment === 'dress-female';
  const isGroom = garment === 'groom-kurta';
  const gId = `garment-${id}`;
  const tId = `trim-${id}`;

  return (
    <svg viewBox="0 0 100 130" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tone} />
          <stop offset="100%" stopColor="#1E060C" />
        </linearGradient>
        <linearGradient id={tId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF0BC" />
          <stop offset="50%" stopColor={accent} />
          <stop offset="100%" stopColor="#8A611C" />
        </linearGradient>
      </defs>

      {/* Soft halo behind head */}
      <circle cx="50" cy="34" r="24" fill={accent} opacity="0.16" />

      {/* Traditional hair / head contour (dignified faceless portrait medallion) */}
      {isFemale ? (
        <>
          <circle cx="50" cy="34" r="15" fill="#2B1410" />
          <ellipse cx="50" cy="36" rx="11.5" ry="13.5" fill={`url(#${tId})`} opacity="0.28" />
          <circle cx="50" cy="25" r="2.2" fill="#E8BE63" opacity="0.85" />
          {/* Dupatta / pallu drape */}
          <path
            d="M32 22 C24 38, 22 66, 20 128 L80 128 C78 66, 76 38, 68 22 C63 14, 37 14, 32 22 Z"
            fill={`url(#${gId})`}
            opacity="0.34"
          />
        </>
      ) : (
        <>
          <ellipse cx="50" cy="35" rx="11.5" ry="13.5" fill={`url(#${tId})`} opacity="0.28" />
          <path d="M38.5 31 C39 18, 61 18, 61.5 31 C58 24, 42 24, 38.5 31 Z" fill="#26130E" opacity="0.9" />
          {isGroom && (
            /* Subtle royal groom safa/turban hint */
            <path
              d="M36 28 C37 14, 63 14, 64 28 C58 22, 42 22, 36 28 Z"
              fill={`url(#${tId})`}
              opacity="0.85"
            />
          )}
        </>
      )}

      {/* Shoulders & traditional garment */}
      <path
        d={
          isFemale
            ? 'M18 128 L24 72 C26 57, 36 52, 50 52 C64 52, 74 57, 76 72 L82 128 Z'
            : 'M14 128 L21 68 C23 54, 34 50, 50 50 C66 50, 77 54, 79 68 L86 128 Z'
        }
        fill={`url(#${gId})`}
        stroke={`url(#${tId})`}
        strokeWidth="1.5"
      />

      {/* Embroidered collar / dupatta diagonal gold trim */}
      {isFemale ? (
        <path
          d="M28 56 C38 74, 58 96, 77 118"
          stroke={`url(#${tId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.82"
        />
      ) : (
        <>
          <path d="M44 51 L50 61 L56 51" stroke={`url(#${tId})`} strokeWidth="2.2" fill="none" />
          <line x1="50" y1="61" x2="50" y2="96" stroke={`url(#${tId})`} strokeWidth="1.6" strokeDasharray="3 3" opacity="0.85" />
          {isGroom && (
            /* Royal pearl/gold kanthi necklace */
            <path d="M36 53 Q50 76 64 53" stroke="#FFF0BE" strokeWidth="1.8" fill="none" opacity="0.9" />
          )}
        </>
      )}

      {/* Delicate Namaste folded hands motif */}
      <g transform="translate(50, 86)">
        <path
          d="M0 -13 C-4 -6, -6 2, -2 10 L0 10 L2 10 C6 2, 4 -6, 0 -13 Z"
          fill={`url(#${tId})`}
          opacity="0.9"
        />
      </g>
    </svg>
  );
}

export default function FamilyMemberFigure({
  member,
  photos,
  isWelcoming,
  onSelect,
}) {
  const realPhoto = photos[member.id];
  const babyPhoto = member.carries ? photos[member.carries.id] : null;
  const memorialPhoto = member.holdsMemorial ? photos[member.holdsMemorial.id] : null;

  const isCenter = member.prominent;
  const delay = member.slotOrder * 0.08;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{
        opacity: 1,
        y: isWelcoming ? [0, -5, 0] : [0, -2, 0],
        scale: isWelcoming && isCenter ? 1.04 : 1,
      }}
      transition={{
        opacity: { duration: 0.7, delay },
        y: {
          duration: isWelcoming ? 1.6 : 4.2 + (member.slotOrder % 3) * 0.6,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: isWelcoming ? member.slotOrder * 0.06 : delay,
        },
        scale: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`group relative flex flex-col items-center ${isCenter ? 'z-20' : 'z-10'}`}
    >
      {/* Clickable Portrait Arch Frame */}
      <button
        type="button"
        onClick={() => onSelect(member.id)}
        className={`relative cursor-pointer touch-manipulation overflow-hidden rounded-t-[999px] rounded-b-[12px] transition-transform duration-300 hover:-translate-y-1 focus:outline-none ${member.widthClass} ${member.heightClass}`}
        style={{
          border: isCenter
            ? '2px solid rgba(248, 214, 128, 0.92)'
            : '1.5px solid rgba(226, 186, 102, 0.72)',
          boxShadow: isCenter
            ? '0 0 22px rgba(242, 198, 96, 0.35), 0 12px 26px rgba(0, 0, 0, 0.78)'
            : '0 10px 22px rgba(0, 0, 0, 0.72)',
          background:
            'linear-gradient(180deg, rgba(64, 14, 24, 0.92) 0%, rgba(28, 6, 11, 0.96) 100%)',
        }}
        title={`${member.name} (${member.relation}) — Tap to view or add photo`}
      >
        {realPhoto ? (
          <img
            src={realPhoto}
            alt={`${member.name} — ${member.relation}`}
            className="h-full w-full object-cover object-top"
            draggable={false}
          />
        ) : (
          <TraditionalSilhouette
            id={member.id}
            garment={member.garment}
            accent={member.accent}
            tone={member.tone}
          />
        )}

        {/* Subtle golden inner arch rim */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2px] rounded-t-[999px] rounded-b-[9px] border border-[#FFF0BE]/30"
        />

        {/* Subtle photo upload badge visible on hover (or tiny gold hint) */}
        {!realPhoto && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#1C0409]/70 text-[#F4D688] opacity-65 transition group-hover:opacity-100 sm:h-5 sm:w-5"
          >
            <Camera className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </span>
        )}
      </button>

      {/* Little Niece (Bhatriji) cradled lovingly beside Neela */}
      {member.carries && (
        <button
          type="button"
          onClick={() => onSelect(member.carries.id)}
          className="absolute top-[22%] -right-3 z-30 flex h-[40px] w-[30px] cursor-pointer touch-manipulation flex-col items-center justify-center overflow-hidden rounded-t-full rounded-b-lg border border-[#F8D98A] bg-[#46111F] shadow-[0_8px_18px_rgba(0,0,0,0.75)] transition hover:scale-105 sm:-right-4 sm:h-[58px] sm:w-[44px]"
          title={`${member.carries.name} (${member.carries.ageLabel})`}
        >
          {babyPhoto ? (
            <img
              src={babyPhoto}
              alt={member.carries.name}
              className="h-full w-full object-cover object-top"
              draggable={false}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#B35A6A] to-[#4A1220] px-0.5 text-center">
              <span className="h-3 w-3 rounded-full border border-[#FFF0BE]/70 bg-[#F7D794]/40 sm:h-4 sm:w-4" />
              <span className="mt-0.5 text-[5px] font-semibold tracking-wider uppercase text-[#FFF1C9] sm:text-[6.5px]">
                Bhatriji
              </span>
            </div>
          )}
        </button>
      )}

      {/* Dignified Gold-Framed Memorial Photograph of Late Arvindbhai held by Vaibhav */}
      {member.holdsMemorial && (
        <motion.button
          type="button"
          onClick={() => onSelect(member.holdsMemorial.id)}
          animate={isWelcoming ? { scale: [1, 1.04, 1] } : {}}
          transition={{ duration: 2.2, repeat: isWelcoming ? Infinity : 0 }}
          className="absolute bottom-[28%] -left-4 z-30 flex h-[48px] w-[36px] cursor-pointer touch-manipulation flex-col items-center justify-center rounded-[5px] border-[1.8px] border-[#F4D078] bg-[#2D0810] p-[2px] shadow-[0_0_16px_rgba(248,210,112,0.5),0_8px_18px_rgba(0,0,0,0.85)] transition hover:scale-105 sm:-left-5 sm:h-[68px] sm:w-[52px]"
          title="Late Arvindbhai (Father) — Tap to add real photograph"
        >
          {/* Delicate marigold garland arch across top of frame */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-1.5 inset-x-0.5 h-2 rounded-full bg-[repeating-linear-gradient(90deg,#F59E0B_0_5px,#FFF3C4_5px_8px,#DC2626_8px_11px)] shadow"
          />
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[2px] border border-[#E4BE6D]/60 bg-[#1B0409] px-0.5 text-center">
            {memorialPhoto ? (
              <img
                src={memorialPhoto}
                alt="Late Arvindbhai"
                className="h-full w-full object-cover object-top"
                draggable={false}
              />
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFE396] shadow-[0_0_8px_#FFD25C]" />
                <span className="font-serif-royal mt-1 text-[6.5px] leading-tight font-semibold text-[#FFF0C6] sm:text-[8px]">
                  Late
                  <br />
                  Arvindbhai
                </span>
                <span className="mt-0.5 text-[4.5px] tracking-wider uppercase text-[#E4BE6D]/85 sm:text-[5.5px]">
                  Father
                </span>
              </>
            )}
          </div>
        </motion.button>
      )}

      {/* Grounded contact shadow on marble floor */}
      <span
        aria-hidden="true"
        className="pointer-events-none -mt-1 h-2.5 w-[88%] rounded-full bg-black/60 blur-[3px]"
      />

      {/* Crisp royal nameplate */}
      <div className="mt-0.5 rounded-full border border-[#E4BE6D]/35 bg-[#1B0409]/85 px-1.5 py-0.5 text-center backdrop-blur-sm sm:px-2">
        <p className="font-cinzel whitespace-nowrap text-[6.5px] font-semibold tracking-[0.06em] text-[#FFF0C2] sm:text-[8px] lg:text-[9px]">
          {member.name}
        </p>
        <p className="whitespace-nowrap text-[5.5px] tracking-[0.05em] text-[#E4BE6D]/85 sm:text-[6.5px] lg:text-[7.5px]">
          {member.relation}
        </p>
      </div>
    </motion.div>
  );
}
