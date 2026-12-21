import React from 'react';
import { motion } from 'framer-motion';

export function BotanicalCorner({
  className = '',
  flipX = false,
  flipY = false,
  tone = 'light',
}) {
  const strokeMain = tone === 'dark' ? '#A96A73' : '#DFCFC2';
  const roseFill = tone === 'dark' ? '#541621' : '#A96A73';
  const roseInner = tone === 'dark' ? '#CE9997' : '#ECC5C3';
  const leafFill = tone === 'dark' ? '#CE9997' : '#DFCFC2';

  const scaleTransform = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;

  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={{ transform: scaleTransform }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full origin-top-left"
        animate={{ rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M12 185C16 112 52 54 184 14"
          stroke={strokeMain}
          strokeWidth="1.1"
          strokeOpacity="0.7"
        />
        <path
          d="M28 185C34 124 72 68 184 34"
          stroke={strokeMain}
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />
        <path
          d="M36 122C18 112 15 92 26 82C38 92 42 108 36 122Z"
          fill={leafFill}
          fillOpacity="0.2"
          stroke={strokeMain}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        <path
          d="M66 86C52 72 52 52 64 44C74 56 76 72 66 86Z"
          fill={leafFill}
          fillOpacity="0.18"
          stroke={strokeMain}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        <path
          d="M106 54C98 38 104 22 118 18C122 32 118 44 106 54Z"
          fill={leafFill}
          fillOpacity="0.18"
          stroke={strokeMain}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        <g transform="translate(46, 52)">
          <circle cx="0" cy="0" r="16" fill={roseFill} fillOpacity="0.28" stroke={strokeMain} strokeWidth="0.9" />
          <path
            d="M-10 -3C-7 -11 6 -12 10 -3C13 5 4 12 -4 10C-10 8 -12 2 -10 -3Z"
            fill={roseInner}
            fillOpacity="0.4"
            stroke={strokeMain}
            strokeWidth="0.85"
          />
          <circle cx="0" cy="0" r="2" fill={strokeMain} />
        </g>
        <g transform="translate(88, 32)">
          <circle cx="0" cy="0" r="9" fill={roseInner} fillOpacity="0.28" stroke={strokeMain} strokeWidth="0.85" />
          <circle cx="0" cy="0" r="4" fill={roseFill} fillOpacity="0.35" stroke={strokeMain} strokeWidth="0.75" />
        </g>
      </motion.svg>
    </div>
  );
}

export function WaxSeal({ illuminating = false, size = 'md', label = 'J/N' }) {
  const sizeClass = size === 'sm' ? 'w-14 h-14' : 'w-20 h-20';
  const innerClass = size === 'sm' ? 'w-10 h-10 text-sm' : 'w-14 h-14 text-xl';

  return (
    <motion.div
      animate={
        illuminating
          ? { rotate: 180, scale: 1.12, filter: 'brightness(1.28)' }
          : { rotate: 0, scale: 1, filter: 'brightness(1)' }
      }
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${sizeClass} rounded-full wax-seal-3d flex items-center justify-center select-none`}
    >
      <div className="absolute -inset-1 rounded-full border border-[#F7EFE8]/45 opacity-80" />
      <div
        className={`${innerClass} rounded-full border border-[#541621]/30 flex items-center justify-center`}
      >
        <span className="font-serif-luxury font-semibold tracking-[0.08em] text-[#541621]">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

export function MonogramCrest({ variant = 'champagne', size = 'md' }) {
  const isChampagne = variant === 'champagne';
  const stroke = isChampagne ? '#DFCFC2' : '#541621';
  const accent = isChampagne ? '#CE9997' : '#A96A73';
  const textColor = isChampagne ? 'text-[#F5E8DC]' : 'text-[#541621]';
  const dimensions =
    size === 'lg' ? 'w-24 h-24 text-2xl' : size === 'sm' ? 'w-12 h-12 text-sm' : 'w-18 h-18 text-xl';

  return (
    <div
      className={`relative inline-flex items-center justify-center ${dimensions}`}
      aria-label="Jacob and Nabila Monogram"
    >
      <svg viewBox="0 0 120 120" fill="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <circle cx="60" cy="60" r="56" stroke={stroke} strokeWidth="1" strokeOpacity="0.65" />
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke={accent}
          strokeWidth="0.8"
          strokeDasharray="2.5 2.5"
          strokeOpacity="0.8"
        />
      </svg>
      <span className={`relative z-10 font-serif-luxury tracking-[0.12em] font-semibold ${textColor}`}>
        J<span className="text-[#CE9997] mx-0.5 font-normal italic">&amp;</span>N
      </span>
    </div>
  );
}

export function FiligreeDivider({ tone = 'dark' }) {
  const stroke = tone === 'light' ? '#DFCFC2' : '#CE9997';
  const fill = tone === 'light' ? '#F5E8DC' : '#A96A73';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.4 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="flex items-center justify-center gap-3 my-5 origin-center"
      aria-hidden="true"
    >
      <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#CE9997]/80" />
      <svg width="44" height="14" viewBox="0 0 56 18" fill="none">
        <path
          d="M28 2C30.5 6 34 7.5 39 9C34 10.5 30.5 12 28 16C25.5 12 22 10.5 17 9C22 7.5 25.5 6 28 2Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="28" cy="9" r="2" fill={fill} />
      </svg>
      <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#CE9997]/80" />
    </motion.div>
  );
}

export function EditorialHeader({ subtitle, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="text-center [text-shadow:0_2px_12px_rgba(18,3,6,0.9)]"
    >
      <p className="text-[10px] uppercase tracking-[0.34em] font-semibold text-[#DFCFC2]">
        {subtitle}
      </p>
      <h2 className="mt-1.5 font-serif-luxury text-3xl font-medium tracking-wide text-[#F5E8DC]">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-xs leading-relaxed max-w-xs mx-auto text-[#DFCFC2]/90">
          {description}
        </p>
      )}
      <FiligreeDivider tone="light" />
    </motion.div>
  );
}

const YGG_TRUNK_STRANDS = [
  // Braided S-curve trunk & flaring roots (5 strands)
  { d: 'M98 160C114 156 124 146 128 126C132 108 124 94 128 74', width: 2.0, dormantOp: 0.24, start: 0.0, span: 0.20, grad: 'gold' },
  { d: 'M162 160C146 156 136 146 132 126C128 108 136 94 132 74', width: 2.0, dormantOp: 0.24, start: 0.0, span: 0.20, grad: 'gold' },
  { d: 'M112 162C122 154 132 142 130 122C128 102 134 90 130 70', width: 1.7, dormantOp: 0.22, start: 0.02, span: 0.22, grad: 'rose' },
  { d: 'M148 162C138 154 128 142 130 122C132 102 126 90 130 70', width: 1.7, dormantOp: 0.22, start: 0.02, span: 0.22, grad: 'rose' },
  { d: 'M130 163C126 144 134 124 130 104C127 88 132 78 130 64', width: 1.4, dormantOp: 0.20, start: 0.04, span: 0.22, grad: 'gold' },
];

const YGG_BRANCH_STRANDS = [
  // Lower inner branches (4)
  { d: 'M128 96C116 86 102 80 86 78', width: 1.45, dormantOp: 0.21, start: 0.18, span: 0.20, grad: 'gold' },
  { d: 'M132 96C144 86 158 80 174 78', width: 1.45, dormantOp: 0.21, start: 0.18, span: 0.20, grad: 'gold' },
  { d: 'M127 88C115 74 104 66 90 62', width: 1.35, dormantOp: 0.20, start: 0.24, span: 0.20, grad: 'rose' },
  { d: 'M133 88C145 74 156 66 170 62', width: 1.35, dormantOp: 0.20, start: 0.24, span: 0.20, grad: 'rose' },

  // Sweeping mid branches (6)
  { d: 'M128 82C104 72 78 68 54 74', width: 1.3, dormantOp: 0.19, start: 0.34, span: 0.22, grad: 'gold' },
  { d: 'M132 82C156 72 182 68 206 74', width: 1.3, dormantOp: 0.19, start: 0.34, span: 0.22, grad: 'gold' },
  { d: 'M128 74C108 58 86 52 62 56', width: 1.2, dormantOp: 0.19, start: 0.40, span: 0.22, grad: 'rose' },
  { d: 'M132 74C152 58 174 52 198 56', width: 1.2, dormantOp: 0.19, start: 0.40, span: 0.22, grad: 'rose' },
  { d: 'M129 70C114 50 98 40 78 38', width: 1.15, dormantOp: 0.18, start: 0.46, span: 0.22, grad: 'gold' },
  { d: 'M131 70C146 50 162 40 182 38', width: 1.15, dormantOp: 0.18, start: 0.46, span: 0.22, grad: 'gold' },

  // Outer crown filaments (10)
  { d: 'M86 78C68 78 52 84 38 92', width: 1.0, dormantOp: 0.17, start: 0.56, span: 0.22, grad: 'rose' },
  { d: 'M174 78C192 78 208 84 222 92', width: 1.0, dormantOp: 0.17, start: 0.56, span: 0.22, grad: 'rose' },
  { d: 'M90 62C70 52 54 44 42 46', width: 1.0, dormantOp: 0.17, start: 0.62, span: 0.20, grad: 'gold' },
  { d: 'M170 62C190 52 206 44 218 46', width: 1.0, dormantOp: 0.17, start: 0.62, span: 0.20, grad: 'gold' },
  { d: 'M128 66C116 42 104 28 94 22', width: 1.05, dormantOp: 0.17, start: 0.66, span: 0.20, grad: 'gold' },
  { d: 'M132 66C144 42 156 28 166 22', width: 1.05, dormantOp: 0.17, start: 0.66, span: 0.20, grad: 'gold' },
  { d: 'M128 62C122 38 118 24 112 15', width: 0.95, dormantOp: 0.16, start: 0.72, span: 0.18, grad: 'rose' },
  { d: 'M132 62C138 38 142 24 148 15', width: 0.95, dormantOp: 0.16, start: 0.72, span: 0.18, grad: 'rose' },
  { d: 'M130 64C128 40 132 24 130 10', width: 1.1, dormantOp: 0.18, start: 0.76, span: 0.18, grad: 'gold' },
  { d: 'M78 38C64 34 54 28 48 24', width: 0.9, dormantOp: 0.16, start: 0.78, span: 0.16, grad: 'rose' },
  { d: 'M182 38C196 34 206 28 212 24', width: 0.9, dormantOp: 0.16, start: 0.78, span: 0.16, grad: 'rose' },
];

const YGG_SPARKLES = [
  { x: 38, y: 92, star: false, start: 0.84, delay: 0.0 },
  { x: 222, y: 92, star: false, start: 0.84, delay: 0.3 },
  { x: 54, y: 74, star: false, start: 0.85, delay: 0.6 },
  { x: 206, y: 74, star: false, start: 0.85, delay: 0.9 },
  { x: 42, y: 46, star: true, start: 0.87, delay: 0.2 },
  { x: 218, y: 46, star: true, start: 0.87, delay: 0.5 },
  { x: 48, y: 24, star: false, start: 0.89, delay: 0.8 },
  { x: 212, y: 24, star: false, start: 0.89, delay: 1.1 },
  { x: 94, y: 22, star: true, start: 0.90, delay: 0.4 },
  { x: 166, y: 22, star: true, start: 0.90, delay: 0.7 },
  { x: 112, y: 15, star: false, start: 0.91, delay: 1.0 },
  { x: 148, y: 15, star: false, start: 0.91, delay: 1.3 },
  { x: 130, y: 10, star: true, start: 0.92, delay: 0.15 },
];

const ALL_YGG_STRANDS = [...YGG_TRUNK_STRANDS, ...YGG_BRANCH_STRANDS];

function clamp01(val) {
  return Math.max(0, Math.min(1, Number.isFinite(val) ? val : 0));
}

/**
 * Symmetrical Loki-inspired Yggdrasil timeline tree that progressively illuminates
 * from roots & braided trunk up to outer crown filaments & tip sparkles (0 -> 1).
 */
export function RomanticTreeSvg({ className = '', progress = 0 }) {
  const p = clamp01(progress);
  const haloLit = clamp01((p - 0.9) / 0.1);

  return (
    <svg
      viewBox="0 0 260 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="yggGlow" x="0" y="0" width="260" height="175" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient id="yggGoldGrad" x1="130" y1="164" x2="130" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8862B" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#E8C97A" />
        </linearGradient>
        <linearGradient id="yggRoseGoldGrad" x1="40" y1="160" x2="220" y2="14" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A96A73" />
          <stop offset="55%" stopColor="#CE9997" />
          <stop offset="100%" stopColor="#E8C97A" />
        </linearGradient>
        <radialGradient id="yggCrownHalo" cx="50%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#E8C97A" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#CE9997" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E8C97A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft crown halo at final illumination (0.9 -> 1.0) */}
      {haloLit > 0 && (
        <ellipse
          cx="130"
          cy="52"
          rx="96"
          ry="44"
          fill="url(#yggCrownHalo)"
          opacity={haloLit}
        />
      )}

      {/* Minimal ground line */}
      <line x1="72" y1="162" x2="188" y2="162" stroke="#541621" strokeWidth="1" strokeOpacity="0.22" />

      {/* Dormant muted burgundy base strands */}
      {ALL_YGG_STRANDS.map((s, idx) => (
        <path
          key={`dormant-${idx}`}
          d={s.d}
          stroke="#541621"
          strokeWidth={s.width}
          strokeOpacity={s.dormantOp}
          strokeLinecap="round"
        />
      ))}

      {/* Progressive illuminated strands (soft-glow under-stroke + crisp core) */}
      {ALL_YGG_STRANDS.map((s, idx) => {
        const lit = clamp01((p - s.start) / s.span);
        if (lit <= 0) return null;
        const gradUrl = s.grad === 'gold' ? 'url(#yggGoldGrad)' : 'url(#yggRoseGoldGrad)';
        return (
          <g key={`lit-${idx}`}>
            <path
              d={s.d}
              stroke={s.grad === 'gold' ? '#E8C97A' : '#CE9997'}
              strokeWidth={s.width + 1.8}
              strokeOpacity={lit * 0.55}
              strokeLinecap="round"
              filter="url(#yggGlow)"
            />
            <path
              d={s.d}
              stroke={gradUrl}
              strokeWidth={s.width}
              strokeOpacity={0.35 + lit * 0.65}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Tip sparkles (dormant + illuminated with gentle opacity shimmer) */}
      {YGG_SPARKLES.map((sp, idx) => {
        const lit = clamp01((p - sp.start) / 0.08);
        const shape = sp.star ? (
          <path
            d={`M${sp.x} ${sp.y - 3.6} L${sp.x + 1.1} ${sp.y - 1.1} L${sp.x + 3.6} ${sp.y} L${sp.x + 1.1} ${sp.y + 1.1} L${sp.x} ${sp.y + 3.6} L${sp.x - 1.1} ${sp.y + 1.1} L${sp.x - 3.6} ${sp.y} L${sp.x - 1.1} ${sp.y - 1.1} Z`}
          />
        ) : (
          <circle cx={sp.x} cy={sp.y} r="1.7" />
        );

        return (
          <g key={`sp-${idx}`}>
            <g fill="#541621" fillOpacity="0.16">
              {shape}
            </g>
            {lit > 0 && (
              <motion.g
                fill={sp.star ? '#D4AF37' : '#B8862B'}
                filter="url(#yggGlow)"
                initial={{ opacity: lit }}
                animate={
                  lit >= 1
                    ? { opacity: [0.6, 1, 0.6] }
                    : { opacity: lit }
                }
                transition={
                  lit >= 1
                    ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: sp.delay }
                    : { duration: 0.3 }
                }
              >
                {shape}
              </motion.g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Vintage Candelabra / Botanical Line-Art SVG for Event Schedule
 */
export function CandelabraSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 80 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M40 16V54M28 54H52" stroke="#A96A73" strokeWidth="1.1" />
      <path d="M40 36C28 36 22 30 22 20M40 36C52 36 58 30 58 20" stroke="#A96A73" strokeWidth="1" />
      {/* Candle flames */}
      <path d="M40 6C42 9 42 12 40 14C38 12 38 9 40 6Z" fill="#CE9997" />
      <path d="M22 10C24 13 24 16 22 18C20 16 20 13 22 10Z" fill="#CE9997" />
      <path d="M58 10C60 13 60 16 58 18C56 16 56 13 58 10Z" fill="#CE9997" />
    </svg>
  );
}

const PARTICLES = [
  { left: '12%', top: '18%', size: 4, dur: '6.5s', delay: '0s' },
  { left: '84%', top: '22%', size: 4, dur: '7.2s', delay: '1.1s' },
  { left: '24%', top: '72%', size: 5, dur: '8s', delay: '0.6s' },
  { left: '76%', top: '68%', size: 4, dur: '6.8s', delay: '1.8s' },
  { left: '52%', top: '14%', size: 3, dur: '7.5s', delay: '0.4s' },
  { left: '88%', top: '48%', size: 4, dur: '7.8s', delay: '1.4s' },
];

export function AmbientParticles({ tone = 'champagne' }) {
  const color = tone === 'champagne' ? 'bg-[#DFCFC2]' : 'bg-[#CE9997]';
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className={`absolute rounded-full ${color} animate-float-mote blur-[0.5px]`}
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--dur': p.dur,
            '--delay': p.delay,
          }}
        />
      ))}
    </div>
  );
}
