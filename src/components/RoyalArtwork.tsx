import { motion } from 'framer-motion';

export function BrassDiya({ className = '' }: { className?: string }) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <div className="pointer-events-none absolute -top-4 h-12 w-12 rounded-full bg-amber-400/25 blur-xl" />
      <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(212,175,55,0.3)]">
        <defs>
          <linearGradient id="diyaBrass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5DF9A" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#7C5610" />
          </linearGradient>
          <radialGradient id="diyaFlame" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#FFFDF5" />
            <stop offset="45%" stopColor="#FFD25A" />
            <stop offset="100%" stopColor="#E86A17" />
          </radialGradient>
        </defs>
        <g className="animate-flame">
          <path
            d="M32 8 C37 16 40 23 36 29 C34 31.5 30 31.5 28 29 C24 23 27 16 32 8 Z"
            fill="url(#diyaFlame)"
          />
          <path
            d="M32 15 C34.5 20 35 24 33 27 C32.3 28 31.7 28 31 27 C29 24 29.5 20 32 15 Z"
            fill="#FFFDF6"
            opacity="0.9"
          />
        </g>
        <path
          d="M12 34 C16 44 23 48 32 48 C41 48 48 44 52 34 C44 37 20 37 12 34 Z"
          fill="url(#diyaBrass)"
        />
        <ellipse cx="32" cy="34" rx="20" ry="3.5" fill="#B58B22" stroke="#F5DF9A" strokeWidth="0.9" />
        <path d="M24 48 L40 48 L43 54 L21 54 Z" fill="url(#diyaBrass)" />
      </svg>
    </div>
  );
}

export function MarigoldToran() {
  const bells = [14, 32, 50, 68, 86];
  return (
    <div className="pointer-events-none relative mx-auto w-full max-w-5xl overflow-hidden">
      <svg viewBox="0 0 1000 105" className="h-auto w-full opacity-95">
        <defs>
          <linearGradient id="toranGold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8A6612" />
            <stop offset="50%" stopColor="#F5DF9A" />
            <stop offset="100%" stopColor="#8A6612" />
          </linearGradient>
          <radialGradient id="marigoldFlower" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFD24C" />
            <stop offset="65%" stopColor="#F28C18" />
            <stop offset="100%" stopColor="#C94E0C" />
          </radialGradient>
        </defs>

        {/* Draped garland loops */}
        <path
          d="M -10 12 Q 120 66 250 16 Q 375 66 500 16 Q 625 66 750 16 Q 880 66 1010 12"
          fill="none"
          stroke="url(#toranGold)"
          strokeWidth="2.4"
          strokeDasharray="4 4"
        />

        {/* Mango leaf & marigold clusters */}
        {[80, 165, 250, 335, 420, 500, 580, 665, 750, 835, 920].map((cx, idx) => {
          const cy = idx % 2 === 0 ? 34 : 20;
          return (
            <g key={cx} transform={`translate(${cx}, ${cy})`}>
              <path d="M-8 -4 Q0 -16 8 -4 Q0 4 -8 -4 Z" fill="#185C47" opacity="0.9" />
              <circle cx="0" cy="4" r="9" fill="url(#marigoldFlower)" />
              <circle cx="0" cy="4" r="4" fill="#FFF0A8" opacity="0.7" />
            </g>
          );
        })}

        {/* Swinging brass bells */}
        {bells.map((pct, i) => {
          const x = pct * 10;
          return (
            <g key={pct} transform={`translate(${x}, 22)`}>
              <g
                className={i % 2 === 0 ? 'animate-bell-sway' : 'animate-bell-sway-delayed'}
                style={{ transformOrigin: '0px 0px' }}
              >
                <line x1="0" y1="0" x2="0" y2="34" stroke="#D4AF37" strokeWidth="1.5" />
                <path
                  d="M-10 48 C-10 38 -5 34 0 34 C5 34 10 38 10 48 L14 55 L-14 55 Z"
                  fill="url(#toranGold)"
                />
                <circle cx="0" cy="57" r="3" fill="#FFF5D6" />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function OrnateDivider({ dark = true }: { dark?: boolean }) {
  const stroke = dark ? '#D4AF37' : '#9E7416';
  return (
    <div className="my-5 flex items-center justify-center gap-3">
      <div
        className={`h-px w-16 sm:w-28 bg-gradient-to-r from-transparent ${
          dark ? 'to-royalGold-400/70' : 'to-royalGold-600/60'
        }`}
      />
      <svg viewBox="0 0 48 24" className="h-5 w-10">
        <path
          d="M24 2 C28 9 32 12 40 12 C32 12 28 15 24 22 C20 15 16 12 8 12 C16 12 20 9 24 2 Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.4"
        />
        <circle cx="24" cy="12" r="2.6" fill={stroke} />
        <circle cx="5" cy="12" r="1.5" fill={stroke} />
        <circle cx="43" cy="12" r="1.5" fill={stroke} />
      </svg>
      <div
        className={`h-px w-16 sm:w-28 bg-gradient-to-l from-transparent ${
          dark ? 'to-royalGold-400/70' : 'to-royalGold-600/60'
        }`}
      />
    </div>
  );
}

export function GaneshaMandala() {
  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
      {/* Rotating outer mandala ring */}
      <svg
        viewBox="0 0 240 240"
        className="animate-mandala-slow absolute inset-0 h-full w-full opacity-65"
      >
        <circle
          cx="120"
          cy="120"
          r="110"
          fill="none"
          stroke="#B58B22"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {Array.from({ length: 16 }).map((_, idx) => (
          <g key={idx} transform={`rotate(${idx * 22.5} 120 120)`}>
            <path
              d="M120 12 Q128 24 120 34 Q112 24 120 12 Z"
              fill="rgba(212, 175, 55, 0.25)"
              stroke="#B58B22"
              strokeWidth="0.8"
            />
          </g>
        ))}
      </svg>

      {/* Reverse inner lotus ring */}
      <svg
        viewBox="0 0 240 240"
        className="animate-mandala-reverse absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] opacity-80"
      >
        <circle cx="120" cy="120" r="88" fill="none" stroke="#8A6612" strokeWidth="1.2" />
        {Array.from({ length: 12 }).map((_, idx) => (
          <circle
            key={idx}
            cx={120 + 88 * Math.cos((idx * Math.PI) / 6)}
            cy={120 + 88 * Math.sin((idx * Math.PI) / 6)}
            r="3"
            fill="#D4AF37"
          />
        ))}
      </svg>

      {/* Center animated Lord Ganesha line-art & lotus */}
      <svg
        viewBox="0 0 180 180"
        className="relative z-10 h-44 w-44 drop-shadow-[0_8px_18px_rgba(138,102,18,0.22)]"
      >
        <defs>
          <linearGradient id="ganeshaGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8A6612" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#6E4D0A" />
          </linearGradient>
        </defs>

        {/* Sacred Lotus Base */}
        <motion.path
          d="M42 138 Q65 122 90 134 Q115 122 138 138 Q115 154 90 148 Q65 154 42 138 Z"
          fill="rgba(158, 42, 59, 0.14)"
          stroke="#9E2A3B"
          strokeWidth="1.6"
          strokeDasharray="420"
          initial={{ strokeDashoffset: 420, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
        {/* Stylized Ganesha Crown & Ears & Trunk */}
        <motion.path
          d="M90 30 L82 48 L98 48 Z M72 52 Q90 42 108 52 M66 64 C48 60 44 86 60 96 C66 99 70 92 70 84 M114 64 C132 60 136 86 120 96 C114 99 110 92 110 84 M75 62 C75 48 105 48 105 62 C105 78 96 84 94 98 C93 110 104 114 110 108 C113 105 110 100 106 102"
          fill="none"
          stroke="url(#ganeshaGold)"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="650"
          initial={{ strokeDashoffset: 650, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
        {/* Tilak & Blessings Posture */}
        <motion.path
          d="M90 54 L90 61 M65 102 Q90 94 115 102 Q122 122 90 128 Q58 122 65 102 Z"
          fill="none"
          stroke="#9E2A3B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="420"
          initial={{ strokeDashoffset: 420, opacity: 0 }}
          whileInView={{ strokeDashoffset: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.5, delay: 0.4, ease: 'easeOut' }}
        />
      </svg>
    </div>
  );
}

export function RoyalSceneArtwork({
  variant,
  className = '',
}: {
  variant: 'mandap' | 'couple' | 'bride' | 'groom' | 'lanterns' | 'courtyard';
  className?: string;
}) {
  const paletteMap = {
    couple: {
      bg1: '#0A2E25',
      bg2: '#041410',
      accent: '#F5DF9A',
      robeA: '#9E2A3B',
      robeB: '#FAF3E3',
      tag: 'Udaipur Twilight',
    },
    bride: {
      bg1: '#4D101B',
      bg2: '#1F050A',
      accent: '#F5DF9A',
      robeA: '#C83B4B',
      robeB: '#D4AF37',
      tag: 'Royal Bride',
    },
    groom: {
      bg1: '#0D352B',
      bg2: '#051A14',
      accent: '#F5DF9A',
      robeA: '#FAF3E3',
      robeB: '#1D6B52',
      tag: 'Royal Groom',
    },
    mandap: {
      bg1: '#151C45',
      bg2: '#070A1D',
      accent: '#FFB84D',
      robeA: '#F5DF9A',
      robeB: '#9E2A3B',
      tag: 'Lake Pichola Mandap',
    },
    lanterns: {
      bg1: '#1A133C',
      bg2: '#09061A',
      accent: '#FFD97D',
      robeA: '#D4AF37',
      robeB: '#F28C18',
      tag: 'Zenana Mahal',
    },
    courtyard: {
      bg1: '#593406',
      bg2: '#291502',
      accent: '#FFE599',
      robeA: '#F28C18',
      robeB: '#FAF3E3',
      tag: 'Surya Darshan',
    },
  }[variant];

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 50% 24%, ${paletteMap.bg1} 0%, ${paletteMap.bg2} 85%)`,
      }}
    >
      <svg
        viewBox="0 0 360 440"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`archGold-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#8A6612" />
          </linearGradient>
          <radialGradient id={`halo-${variant}`} cx="50%" cy="42%" r="48%">
            <stop offset="0%" stopColor={paletteMap.accent} stopOpacity="0.34" />
            <stop offset="100%" stopColor={paletteMap.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient celestial glow */}
        <rect width="360" height="440" fill={`url(#halo-${variant})`} />

        {/* Twinkling stars */}
        {[
          [54, 62],
          [112, 38],
          [248, 42],
          [306, 70],
          [82, 128],
          [282, 118],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 2 === 0 ? 1.8 : 1.2}
            fill="#FFF5D6"
            opacity="0.7"
          />
        ))}

        {/* Palace silhouette domes in distance */}
        <path
          d="M0 325 L0 285 L38 285 L38 265 Q54 242 70 265 L70 285 L120 285 L120 250 Q145 218 170 250 L170 285 L205 285 L205 245 Q232 212 258 245 L258 285 L302 285 L302 264 Q318 245 334 264 L334 285 L360 285 L360 325 Z"
          fill="rgba(4, 15, 12, 0.42)"
        />

        {/* Lake Pichola water reflection */}
        <rect x="0" y="325" width="360" height="115" fill="rgba(4, 12, 16, 0.55)" />
        {[342, 358, 374, 392, 410].map((y, idx) => (
          <line
            key={y}
            x1={40 + idx * 14}
            y1={y}
            x2={320 - idx * 14}
            y2={y}
            stroke={paletteMap.accent}
            strokeOpacity={0.28 - idx * 0.04}
            strokeWidth="1.4"
            strokeDasharray="16 10"
          />
        ))}

        {/* Ornate Cusped Mughal Arch Frame */}
        <path
          d="M28 424 L28 168 C28 106 72 68 122 58 Q154 50 180 28 Q206 50 238 58 C288 68 332 106 332 168 L332 424"
          fill="none"
          stroke={`url(#archGold-${variant})`}
          strokeWidth="2.4"
        />
        <path
          d="M40 424 L40 172 C40 116 80 80 128 70 Q158 62 180 42 Q202 62 232 70 C280 80 320 116 320 172 L320 424"
          fill="none"
          stroke="#D4AF37"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />

        {/* Hanging Royal Lanterns inside arch */}
        {[95, 265].map((lx, idx) => (
          <g key={lx} transform={`translate(${lx}, ${idx === 0 ? 115 : 122})`}>
            <line x1="0" y1="-48" x2="0" y2="0" stroke="#D4AF37" strokeWidth="1.2" />
            <polygon points="-8,8 8,8 12,24 -12,24" fill="#D4AF37" opacity="0.85" />
            <circle cx="0" cy="16" r="5" fill="#FFFDF5" />
            <circle cx="0" cy="16" r="14" fill="#FFD25A" opacity="0.22" />
          </g>
        ))}

        {/* Variant-specific centerpiece illustration */}
        {variant === 'couple' && (
          <g transform="translate(180, 232)">
            {/* Moonlight / Mandala halo behind couple */}
            <circle cx="0" cy="-26" r="68" fill="none" stroke="#D4AF37" strokeOpacity="0.45" strokeDasharray="3 4" />
            <circle cx="0" cy="-26" r="52" fill="rgba(245, 223, 154, 0.12)" />
            {/* Groom silhouette */}
            <g transform="translate(-28, 0)">
              <path d="M-16 94 L-10 8 C-10 -8 10 -8 10 8 L22 94 Z" fill={paletteMap.robeB} stroke="#D4AF37" strokeWidth="1.4" />
              <circle cx="0" cy="-16" r="14" fill="#E8C29B" />
              {/* Safa Turban & Kalgi */}
              <path d="M-15 -18 Q0 -38 16 -18 Q0 -12 -15 -18 Z" fill="#D4AF37" />
              <path d="M4 -30 Q14 -42 18 -28" fill="none" stroke="#FFF5D6" strokeWidth="2" />
            </g>
            {/* Bride silhouette */}
            <g transform="translate(26, 8)">
              <path d="M-24 86 L-10 4 C-8 -10 10 -10 12 4 L32 86 Z" fill={paletteMap.robeA} stroke="#F5DF9A" strokeWidth="1.4" />
              {/* Bridal dupatta veil */}
              <path d="M-10 -22 Q18 -24 28 32 Q12 46 -6 36" fill="rgba(212, 175, 55, 0.25)" stroke="#F5DF9A" strokeWidth="1.2" />
              <circle cx="-1" cy="-16" r="13" fill="#ECC7A1" />
              <circle cx="-1" cy="-25" r="3" fill="#FFF5D6" />
            </g>
            {/* Joined marigold varmala arc */}
            <path
              d="M-24 22 Q0 48 24 22"
              fill="none"
              stroke="#F28C18"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
        )}

        {variant === 'bride' && (
          <g transform="translate(180, 232)">
            <circle cx="0" cy="-28" r="64" fill="rgba(245, 223, 154, 0.1)" stroke="#F5DF9A" strokeOpacity="0.4" />
            <path d="M-44 96 L-16 8 C-12 -12 12 -12 16 8 L44 96 Z" fill={paletteMap.robeA} stroke="#F5DF9A" strokeWidth="1.6" />
            {/* Gold lehenga pleats */}
            <path d="M-24 96 L-6 28 M0 96 L0 26 M24 96 L6 28" stroke="#F5DF9A" strokeOpacity="0.55" strokeWidth="1.2" />
            {/* Veil arch */}
            <path d="M-32 40 Q-26 -42 0 -46 Q26 -42 32 40" fill="rgba(245,223,154,0.16)" stroke="#F5DF9A" strokeWidth="1.4" />
            <circle cx="0" cy="-18" r="16" fill="#ECC7A1" />
            {/* Maang tikka & jhumkas */}
            <circle cx="0" cy="-31" r="3.2" fill="#FFF5D6" />
            <circle cx="-17" cy="-12" r="3.5" fill="#F5DF9A" />
            <circle cx="17" cy="-12" r="3.5" fill="#F5DF9A" />
            {/* Kundan necklace */}
            <path d="M-12 2 Q0 16 12 2" fill="none" stroke="#FFF5D6" strokeWidth="2.4" />
          </g>
        )}

        {variant === 'groom' && (
          <g transform="translate(180, 232)">
            <circle cx="0" cy="-28" r="64" fill="rgba(245, 223, 154, 0.1)" stroke="#F5DF9A" strokeOpacity="0.4" />
            <path d="M-32 96 L-18 6 C-15 -10 15 -10 18 6 L32 96 Z" fill={paletteMap.robeA} stroke="#D4AF37" strokeWidth="1.6" />
            {/* Emerald stole & buttons */}
            <path d="M-16 6 Q0 38 20 88" fill="none" stroke={paletteMap.robeB} strokeWidth="6" strokeLinecap="round" />
            {[10, 22, 34, 46].map((by) => (
              <circle key={by} cx="0" cy={by} r="2.2" fill="#D4AF37" />
            ))}
            <circle cx="0" cy="-18" r="16" fill="#E8C29B" />
            {/* Royal Turban */}
            <path d="M-19 -20 Q0 -48 20 -20 Q0 -12 -19 -20 Z" fill="#D4AF37" />
            <path d="M6 -34 Q18 -50 24 -30" fill="none" stroke="#185C47" strokeWidth="3" strokeLinecap="round" />
            <circle cx="6" cy="-31" r="3" fill="#FFF5D6" />
          </g>
        )}

        {(variant === 'mandap' || variant === 'lanterns' || variant === 'courtyard') && (
          <g transform="translate(180, 240)">
            {/* Four-pillar mandap pavilion */}
            <line x1="-78" y1="-44" x2="-78" y2="86" stroke="#D4AF37" strokeWidth="3.5" />
            <line x1="78" y1="-44" x2="78" y2="86" stroke="#D4AF37" strokeWidth="3.5" />
            <path d="M-92 -44 Q0 -96 92 -44 Z" fill="rgba(212, 175, 55, 0.22)" stroke="#F5DF9A" strokeWidth="2" />
            {/* Marigold drapes */}
            <path
              d="M-76 -42 Q-38 -14 0 -38 Q38 -14 76 -42"
              fill="none"
              stroke="#F28C18"
              strokeWidth="5"
              strokeDasharray="2 5"
              strokeLinecap="round"
            />
            {/* Sacred fire altar / floating diyas */}
            <polygon points="-24,84 24,84 16,66 -16,66" fill="#B58B22" />
            <path d="M0 40 C8 52 10 60 0 65 C-10 60 -8 52 0 40 Z" fill="#FFD25A" />
            <circle cx="-46" cy="96" r="4" fill="#FFD25A" />
            <circle cx="46" cy="96" r="4" fill="#FFD25A" />
          </g>
        )}
      </svg>
    </div>
  );
}
