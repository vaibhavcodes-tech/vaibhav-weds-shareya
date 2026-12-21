import { motion } from 'framer-motion';

/**
 * Articulated, charming Indian cartoon character rig.
 * Supports 5 genuine animated poses:
 * - 'namaste' : folded hands pulsing gently at chest, warm blinking smile
 * - 'walk'    : alternating swinging legs, subtle arm swing & vertical walk bounce
 * - 'diya'    : extends a glowing lit brass diya forward (Deep Pragatya!)
 * - 'pray'    : peaceful eyes closed/smiling, hands folded high, gentle devotional sway
 * - 'clap'    : rhythmic open-and-shut clapping hands with golden clap spark bursts!
 */
export default function CartoonCharacter({
  member,
  pose = 'namaste',
  showNameplate = true,
  className = '',
  size = 'gate',
}) {
  const {
    id,
    name,
    relation,
    skin,
    hair,
    outfit,
    outfitDark,
    pants,
    accent,
    stole,
    gender,
    isGroom,
    isElder,
    isKid,
    mustache,
    carriesBaby,
    holdsFatherFrame,
    slotOrder = 1,
  } = member;

  const isWalking = pose === 'walk';
  const isNamaste = pose === 'namaste';
  const isPray = pose === 'pray';
  const isClap = pose === 'clap';
  const isDiya = pose === 'diya';

  const baseW =
    size === 'mandir'
      ? Math.round(58 * member.scale)
      : Math.round(48 * member.scale);
  const baseH =
    size === 'mandir'
      ? Math.round(126 * member.scale)
      : Math.round(108 * member.scale);

  // Stagger blink/sway slightly so every family member feels alive & natural
  const phaseOffset = (slotOrder % 5) * 0.27;

  return (
    <motion.div
      className={`relative flex shrink-0 flex-col items-center select-none ${className}`}
      style={{ width: `${baseW}px` }}
      animate={
        isWalking
          ? { y: [0, -5, 0, -5, 0] }
          : isClap
            ? { y: [0, -2.5, 0, -2.5, 0] }
            : isPray
              ? { y: [0, -1, 0], rotate: [-1.2, 1.2, -1.2] }
              : { y: [0, -1.6, 0] }
      }
      transition={{
        duration: isWalking ? 0.52 : isClap ? 0.58 : isPray ? 2.8 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: isClap ? 0 : phaseOffset,
      }}
    >
      {/* Articulated SVG Character */}
      <svg
        viewBox="0 0 100 185"
        width={baseW}
        height={baseH}
        className="overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
        aria-label={`${name} (${relation})`}
      >
        <defs>
          <linearGradient id={`body-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={outfit} />
            <stop offset="100%" stopColor={outfitDark} />
          </linearGradient>
          <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF0B8" />
            <stop offset="100%" stopColor="#B88326" />
          </linearGradient>
        </defs>

        {/* Ground contact shadow */}
        <ellipse cx="50" cy="179" rx="22" ry="4.5" fill="rgba(0,0,0,0.45)" />

        {/* === LEGS (animated walking cycle!) === */}
        {gender === 'male' ? (
          <>
            {/* Left Leg */}
            <motion.g
              style={{ transformOrigin: '41px 128px' }}
              animate={isWalking ? { rotate: [-22, 22, -22] } : { rotate: 0 }}
              transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
            >
              <rect x="35" y="126" width="12" height="44" rx="5" fill={pants} stroke={accent} strokeWidth="0.8" />
              {/* Traditional mojari shoe */}
              <path d="M32 169 Q41 165 49 170 Q49 176 34 176 Q28 175 32 169 Z" fill="#6F2B12" stroke={accent} strokeWidth="1" />
            </motion.g>
            {/* Right Leg */}
            <motion.g
              style={{ transformOrigin: '59px 128px' }}
              animate={isWalking ? { rotate: [22, -22, 22] } : { rotate: 0 }}
              transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
            >
              <rect x="53" y="126" width="12" height="44" rx="5" fill={pants} stroke={accent} strokeWidth="0.8" />
              <path d="M51 170 Q59 165 68 169 Q72 175 66 176 Q51 176 51 170 Z" fill="#6F2B12" stroke={accent} strokeWidth="1" />
            </motion.g>
          </>
        ) : (
          /* Female saree / lehenga skirt with gentle walk glide */
          <motion.g
            style={{ transformOrigin: '50px 108px' }}
            animate={isWalking ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
            transition={{ duration: 0.52, repeat: isWalking ? Infinity : 0, ease: 'easeInOut' }}
          >
            <path
              d="M30 108 L20 172 Q50 179 80 172 L70 108 Z"
              fill={`url(#body-${id})`}
              stroke={accent}
              strokeWidth="1.6"
            />
            {/* Decorative bottom zari border */}
            <path d="M22 163 Q50 169 78 163" stroke={accent} strokeWidth="4" fill="none" opacity="0.88" />
            {/* Tiny peeking gold sandals */}
            <ellipse cx="38" cy="175" rx="6" ry="3" fill="#B57B20" />
            <ellipse cx="62" cy="175" rx="6" ry="3" fill="#B57B20" />
          </motion.g>
        )}

        {/* === TORSO / TRADITIONAL OUTFIT === */}
        {gender === 'male' ? (
          <g>
            {/* Kurta body */}
            <path
              d="M27 78 C27 68, 37 64, 50 64 C63 64, 73 68, 73 78 L75 138 Q50 144 25 138 Z"
              fill={`url(#body-${id})`}
              stroke={accent}
              strokeWidth="1.5"
            />
            {/* Embroidered neckline & placket */}
            <path d="M43 65 L50 75 L57 65" stroke={accent} strokeWidth="2.2" fill="none" />
            <line x1="50" y1="75" x2="50" y2="104" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
            {/* Groom's royal maroon stole & golden kanthi necklace */}
            {stole && (
              <>
                <path d="M32 66 Q50 96 68 66 L73 118 Q62 124 59 102 Q50 112 41 102 Q38 124 27 118 Z" fill={stole} opacity="0.88" />
                <path d="M38 67 Q50 86 62 67" stroke="#FFF1BD" strokeWidth="2" fill="none" />
              </>
            )}
            {/* Bottom kurta zari edge */}
            <path d="M26 132 Q50 137 74 132" stroke={accent} strokeWidth="2.5" fill="none" opacity="0.8" />
          </g>
        ) : (
          <g>
            {/* Blouse / Kurti top */}
            <path
              d="M31 76 C31 66, 39 63, 50 63 C61 63, 69 66, 69 76 L71 112 Q50 117 29 112 Z"
              fill={`url(#body-${id})`}
              stroke={accent}
              strokeWidth="1.5"
            />
            {/* Diagonal saree pallu / dupatta with gold zari */}
            <path
              d="M28 69 L72 110 L66 116 L24 76 Z"
              fill={outfitDark}
              stroke={accent}
              strokeWidth="1.6"
              opacity="0.92"
            />
            {/* Traditional gold haar necklace */}
            <path d="M40 66 Q50 80 60 66" stroke="#FFE89C" strokeWidth="2.2" fill="none" />
            <circle cx="50" cy="75" r="2.5" fill="#FFE89C" />
          </g>
        )}

        {/* === LITTLE NIECE (BHATRIJI, 1–1.5 yrs) carried joyfully by Neela === */}
        {carriesBaby && (
          <motion.g
            transform="translate(15, 62)"
            animate={
              isClap
                ? { rotate: [-4, 4, -4], y: [0, -2, 0] }
                : isWalking
                  ? { y: [0, -1.5, 0] }
                  : { rotate: [-2, 2, -2] }
            }
            transition={{ duration: isClap ? 0.58 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '16px 30px' }}
          >
            {/* Cute baby frock */}
            <path d="M4 32 L1 52 Q16 57 31 52 L28 32 Z" fill="#F05D95" stroke="#FFE599" strokeWidth="1.4" />
            {/* Tiny baby hands clapping / waving */}
            <motion.circle
              cx="4"
              cy="34"
              r="3.2"
              fill="#EAC09E"
              animate={isClap ? { cx: [3, 12, 3] } : { cy: [34, 30, 34] }}
              transition={{ duration: isClap ? 0.58 : 1.5, repeat: Infinity }}
            />
            <motion.circle
              cx="28"
              cy="34"
              r="3.2"
              fill="#EAC09E"
              animate={isClap ? { cx: [29, 20, 29] } : { cy: [34, 30, 34] }}
              transition={{ duration: isClap ? 0.58 : 1.5, repeat: Infinity }}
            />
            {/* Baby head */}
            <circle cx="16" cy="21" r="11.5" fill="#E8BA96" />
            {/* Cute baby top-knot + pink bow */}
            <circle cx="16" cy="9.5" r="4" fill="#1F1614" />
            <path d="M11 10 L16 12 L21 10 L18 6 L16 9 L14 6 Z" fill="#FFD166" />
            {/* Big sparkling cute eyes & smile */}
            <circle cx="12.5" cy="21" r="1.6" fill="#23120B" />
            <circle cx="19.5" cy="21" r="1.6" fill="#23120B" />
            <circle cx="9.8" cy="24" r="2" fill="#E87A90" opacity="0.55" />
            <circle cx="22.2" cy="24" r="2" fill="#E87A90" opacity="0.55" />
            <path d="M13 25 Q16 28.5 19 25" stroke="#7A2A2A" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </motion.g>
        )}

        {/* === HEAD === */}
        <motion.g
          style={{ transformOrigin: '50px 58px' }}
          animate={
            isPray
              ? { rotate: [0, 3, 0, -2, 0] }
              : isNamaste
                ? { rotate: [0, 2, 0] }
                : { rotate: 0 }
          }
          transition={{ duration: isPray ? 3 : 2.8, repeat: Infinity, ease: 'easeInOut', delay: phaseOffset }}
        >
          {/* Neck */}
          <rect x="44" y="54" width="12" height="12" rx="4" fill={skin} />

          {/* Back hair for women */}
          {gender === 'female' && (
            <>
              <circle cx="50" cy="36" r="20" fill={hair} />
              {isElder && (
                /* Graceful low bun with tiny jasmine gajra accent */
                <g>
                  <circle cx="50" cy="48" r="9" fill={hair} />
                  <path d="M42 46 Q50 53 58 46" stroke="#FFF9E8" strokeWidth="2.5" strokeDasharray="3 2" fill="none" />
                </g>
              )}
              {/* Gold jhumka earrings */}
              <circle cx="31" cy="42" r="2.6" fill="#F6D072" />
              <circle cx="69" cy="42" r="2.6" fill="#F6D072" />
            </>
          )}

          {/* Face */}
          <ellipse cx="50" cy="39" rx="17" ry="18.5" fill={skin} />

          {/* Warm rosy cheeks */}
          <circle cx="38.5" cy="44" r="3" fill="#DE7A78" opacity="0.32" />
          <circle cx="61.5" cy="44" r="3" fill="#DE7A78" opacity="0.32" />

          {/* Hair front */}
          {gender === 'male' ? (
            <>
              <path
                d="M32.5 34 C33 16, 67 16, 67.5 34 C62 24, 38 24, 32.5 34 Z"
                fill={hair}
              />
              {isKid && <path d="M44 19 L49 12 L53 19 L58 14 L57 22 Z" fill={hair} />}
              {/* Groom subtle royal safa/turban crest */}
              {isGroom && (
                <g>
                  <path d="M31 32 C31 11, 69 11, 69 32 Q50 22 31 32 Z" fill="#F4CF74" stroke="#9B6E1C" strokeWidth="1.2" />
                  <path d="M34 26 Q50 18 66 26" stroke="#7B1124" strokeWidth="3.5" fill="none" />
                  <circle cx="50" cy="21" r="4" fill="#FFF3C6" stroke="#B68020" strokeWidth="1.1" />
                  <path d="M50 17 Q54 9 59 10 Q55 15 52 18 Z" fill="#FFF3C6" opacity="0.92" />
                </g>
              )}
            </>
          ) : (
            <>
              <path
                d="M32.5 34 C34 17, 66 17, 67.5 34 C60 26, 40 26, 32.5 34 Z"
                fill={hair}
              />
              {/* Traditional red bindi */}
              <circle cx="50" cy="31.5" r={isElder ? '2.4' : '1.9'} fill="#B91C1C" />
            </>
          )}

          {/* Eyes (peaceful closed happy curve during Prayer, expressive blinking otherwise!) */}
          {isPray ? (
            <>
              <path d="M39 39 Q43 42 47 39" stroke="#23120B" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M53 39 Q57 42 61 39" stroke="#23120B" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <motion.g
              style={{ transformOrigin: '50px 38px' }}
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.45, 0.48, 0.51, 1], delay: phaseOffset }}
            >
              <circle cx="43" cy="38.5" r="2.6" fill="#1F120C" />
              <circle cx="57" cy="38.5" r="2.6" fill="#1F120C" />
              <circle cx="43.8" cy="37.6" r="0.85" fill="#FFFFFF" />
              <circle cx="57.8" cy="37.6" r="0.85" fill="#FFFFFF" />
            </motion.g>
          )}

          {/* Mustache for adult men */}
          {mustache && (
            <path d="M43 46 Q50 43.5 57 46 Q53.5 48.5 50 47 Q46.5 48.5 43 46 Z" fill={hair} />
          )}

          {/* Warm smile (bigger happy grin during clapping!) */}
          {isClap ? (
            <path d="M44 48.5 Q50 56 56 48.5 Z" fill="#8C2A2A" stroke="#5A1515" strokeWidth="0.9" />
          ) : (
            <path
              d="M44 48.5 Q50 53.5 56 48.5"
              stroke="#6B2525"
              strokeWidth="1.7"
              fill="none"
              strokeLinecap="round"
            />
          )}
        </motion.g>

        {/* === ARMS & HANDS (Namaste / Walk / Deep Pragatya Diya / Pray / Clap!) === */}
        {isClap ? (
          /* Rhythmic CLAPPING hands with golden spark burst on every clap! */
          <>
            <motion.g
              animate={{ x: [-11, 1, -11] }}
              transition={{ duration: 0.58, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M29 76 Q32 92 43 92" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
              <ellipse cx="45" cy="91" rx="5.5" ry="6.5" fill={skin} />
            </motion.g>
            <motion.g
              animate={{ x: [11, -1, 11] }}
              transition={{ duration: 0.58, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M71 76 Q68 92 57 92" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
              <ellipse cx="55" cy="91" rx="5.5" ry="6.5" fill={skin} />
            </motion.g>
            {/* Golden clap burst rays flashing on each beat */}
            <motion.g
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.35, 0.5] }}
              transition={{ duration: 0.58, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '50px 88px' }}
            >
              <line x1="50" y1="73" x2="50" y2="66" stroke="#FFF0A8" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="40" y1="77" x2="34" y2="71" stroke="#FFD15C" strokeWidth="2" strokeLinecap="round" />
              <line x1="60" y1="77" x2="66" y2="71" stroke="#FFD15C" strokeWidth="2" strokeLinecap="round" />
            </motion.g>
          </>
        ) : isDiya ? (
          /* Deep Pragatya pose: holding a glowing brass diya forward! */
          <>
            <path d="M29 76 Q34 94 46 92" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M71 76 Q66 94 54 92" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
            <ellipse cx="47" cy="92" rx="5" ry="4.5" fill={skin} />
            <ellipse cx="53" cy="92" rx="5" ry="4.5" fill={skin} />
            {/* Small glowing brass diya */}
            <g transform="translate(50, 86)">
              <circle cx="0" cy="-6" r="14" fill="#FFD166" opacity="0.38" />
              <path d="M-9 2 C-8 8, 8 8, 9 2 Z" fill="#D49A3A" stroke="#FFF0BA" strokeWidth="1" />
              <motion.path
                d="M0 -11 C-3.5 -5, -3.5 1, 0 2 C3.5 1, 3.5 -5, 0 -11 Z"
                fill="#FFE680"
                animate={{ scaleY: [0.9, 1.18, 0.94] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                style={{ transformOrigin: '0px 2px' }}
              />
            </g>
          </>
        ) : isWalking ? (
          /* Natural swinging walking arms */
          <>
            <motion.g
              style={{ transformOrigin: '29px 76px' }}
              animate={{ rotate: [18, -18, 18] }}
              transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="29" y1="76" x2="21" y2="112" stroke={outfit} strokeWidth="9" strokeLinecap="round" />
              <circle cx="20.5" cy="115" r="5" fill={skin} />
            </motion.g>
            <motion.g
              style={{ transformOrigin: '71px 76px' }}
              animate={{ rotate: [-18, 18, -18] }}
              transition={{ duration: 0.52, repeat: Infinity, ease: 'easeInOut' }}
            >
              <line x1="71" y1="76" x2="79" y2="112" stroke={outfit} strokeWidth="9" strokeLinecap="round" />
              <circle cx="79.5" cy="115" r="5" fill={skin} />
            </motion.g>
          </>
        ) : (
          /* NAMASTE / PRAYER pose — folded hands pulsing gently! */
          <motion.g
            animate={{ y: isPray ? [0, -2.5, 0] : [0, -1.5, 0] }}
            transition={{ duration: isPray ? 2.2 : 2.6, repeat: Infinity, ease: 'easeInOut', delay: phaseOffset }}
          >
            <path d="M29 76 Q31 94 46 89" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M71 76 Q69 94 54 89" stroke={outfit} strokeWidth="9" strokeLinecap="round" fill="none" />
            {/* Pressed palms in Namaste */}
            <path
              d={isPray ? 'M47 73 Q50 67 53 73 L53 89 L47 89 Z' : 'M47 78 Q50 72 53 78 L53 93 L47 93 Z'}
              fill={skin}
              stroke="#B27A54"
              strokeWidth="0.9"
            />
          </motion.g>
        )}

        {/* === DIGNIFIED FRAMED MEMORIAL PORTRAIT OF LATE ARVINDBHAI (held by Vaibhav) === */}
        {holdsFatherFrame && (
          <g transform="translate(-8, 86)">
            {/* Ornate antique gold outer frame */}
            <rect
              x="0"
              y="0"
              width="31"
              height="38"
              rx="3"
              fill="#2D070F"
              stroke="#F4CF74"
              strokeWidth="2.4"
            />
            <rect x="3" y="3" width="25" height="32" rx="1.5" fill="#180308" stroke="#D9A844" strokeWidth="0.9" />
            {/* Subtle marigold garland across top of frame */}
            <path
              d="M2 1 Q15.5 7 29 1"
              stroke="#F59E0B"
              strokeWidth="3"
              strokeDasharray="3 2"
              fill="none"
            />
            {/* Dignified minimal halo & warm tribute emblem (NO fictional face invented) */}
            <circle cx="15.5" cy="14" r="6" fill="#F4CF74" opacity="0.22" />
            <circle cx="15.5" cy="14" r="2.6" fill="#FFE8A3" />
            <text
              x="15.5"
              y="26"
              textAnchor="middle"
              fill="#FFF0C4"
              fontSize="4.6"
              fontWeight="700"
              fontFamily="serif"
            >
              Arvindbhai
            </text>
            <text
              x="15.5"
              y="32"
              textAnchor="middle"
              fill="#E5BE67"
              fontSize="3.4"
              fontFamily="sans-serif"
            >
              Late Father
            </text>
          </g>
        )}
      </svg>

      {/* Crisp compact nameplate */}
      {showNameplate && (
        <div className="-mt-0.5 rounded-full border border-[#E4BE6D]/40 bg-[#1B0409]/88 px-1.5 py-0.5 text-center backdrop-blur-sm">
          <p className="font-cinzel whitespace-nowrap text-[6px] font-semibold tracking-[0.05em] text-[#FFF0C4] sm:text-[7.5px]">
            {name}
          </p>
          <p className="whitespace-nowrap text-[5px] tracking-[0.04em] text-[#E4BE6D]/85 sm:text-[6px]">
            {relation}
          </p>
        </div>
      )}
    </motion.div>
  );
}
