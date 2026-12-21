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
  // Thick braided central trunk (8 intertwined strands) — core feed lights at Day 14, rest fill in Days 13-8
  { d: 'M146 190C154 170 164 148 158 126C153 108 163 94 158 76', width: 2.5, start: 0.01, span: 0.06, tone: 'gold' },
  { d: 'M174 190C166 170 156 148 162 126C167 108 157 94 162 76', width: 2.5, start: 0.12, span: 0.10, tone: 'gold' },
  { d: 'M152 190C162 168 154 144 161 122C166 106 156 90 160 72', width: 2.1, start: 0.18, span: 0.10, tone: 'rose' },
  { d: 'M168 190C158 168 166 144 159 122C154 106 164 90 160 72', width: 2.1, start: 0.24, span: 0.10, tone: 'rose' },
  { d: 'M156 191C165 172 160 148 156 128C153 110 162 96 157 80', width: 1.7, start: 0.30, span: 0.10, tone: 'gold' },
  { d: 'M164 191C155 172 160 148 164 128C167 110 158 96 163 80', width: 1.7, start: 0.36, span: 0.10, tone: 'gold' },
  { d: 'M160 192C156 168 164 146 160 124C157 104 163 88 160 68', width: 1.5, start: 0.42, span: 0.10, tone: 'rose' },
  { d: 'M158 186C163 162 157 140 162 118C165 100 157 86 160 66', width: 1.4, start: 0.48, span: 0.10, tone: 'gold' },

  // Spreading deep roots (10 flaring strands)
  { d: 'M148 186C132 188 110 190 82 196', width: 1.9, start: 0.01, span: 0.06, tone: 'gold' },
  { d: 'M172 186C188 188 210 190 238 196', width: 1.9, start: 0.12, span: 0.10, tone: 'gold' },
  { d: 'M150 188C136 192 118 195 96 198', width: 1.6, start: 0.20, span: 0.10, tone: 'rose' },
  { d: 'M170 188C184 192 202 195 224 198', width: 1.6, start: 0.26, span: 0.10, tone: 'rose' },
  { d: 'M146 180C128 184 108 184 88 188', width: 1.3, start: 0.32, span: 0.10, tone: 'rose' },
  { d: 'M174 180C192 184 212 184 232 188', width: 1.3, start: 0.38, span: 0.10, tone: 'rose' },
  { d: 'M154 190C144 195 130 197 114 199', width: 1.4, start: 0.44, span: 0.10, tone: 'gold' },
  { d: 'M166 190C176 195 190 197 206 199', width: 1.4, start: 0.50, span: 0.10, tone: 'gold' },
  { d: 'M136 189C120 194 104 192 76 193', width: 1.0, start: 0.56, span: 0.10, tone: 'gold' },
  { d: 'M184 189C200 194 216 192 244 193', width: 1.0, start: 0.62, span: 0.10, tone: 'gold' },
];

const YGG_BRANCH_STRANDS = [
  // 1st branch lights at Day 14 (progress = 1/15 ≈ 0.0667), then each day adds more up to Day 0 (1.0)
  { d: 'M156 112C138 100 116 94 92 98', width: 1.8, start: 0.02, span: 0.05, tone: 'gold' },
  { d: 'M164 112C182 100 204 94 228 98', width: 1.8, start: 0.11, span: 0.08, tone: 'gold' },
  { d: 'M157 104C136 86 112 78 84 82', width: 1.65, start: 0.16, span: 0.08, tone: 'rose' },
  { d: 'M163 104C184 86 208 78 236 82', width: 1.65, start: 0.21, span: 0.08, tone: 'rose' },
  { d: 'M157 96C134 74 108 62 76 64', width: 1.55, start: 0.26, span: 0.08, tone: 'gold' },
  { d: 'M163 96C186 74 212 62 244 64', width: 1.55, start: 0.31, span: 0.08, tone: 'gold' },
  { d: 'M158 88C138 64 114 48 88 44', width: 1.45, start: 0.36, span: 0.08, tone: 'rose' },
  { d: 'M162 88C182 64 206 48 232 44', width: 1.45, start: 0.41, span: 0.08, tone: 'rose' },
  { d: 'M159 82C144 56 126 38 106 28', width: 1.35, start: 0.46, span: 0.08, tone: 'gold' },
  { d: 'M161 82C176 56 194 38 214 28', width: 1.35, start: 0.50, span: 0.08, tone: 'gold' },
  { d: 'M159 76C150 50 142 32 132 18', width: 1.25, start: 0.54, span: 0.08, tone: 'rose' },
  { d: 'M161 76C170 50 178 32 188 18', width: 1.25, start: 0.58, span: 0.08, tone: 'rose' },

  // Secondary arching filaments (12 strands)
  { d: 'M122 96C96 96 72 106 50 120', width: 1.15, start: 0.60, span: 0.08, tone: 'rose' },
  { d: 'M198 96C224 96 248 106 270 120', width: 1.15, start: 0.62, span: 0.08, tone: 'rose' },
  { d: 'M92 98C70 100 50 108 34 118', width: 0.95, start: 0.64, span: 0.08, tone: 'gold' },
  { d: 'M228 98C250 100 270 108 286 118', width: 0.95, start: 0.66, span: 0.08, tone: 'gold' },
  { d: 'M116 82C90 78 64 82 42 94', width: 1.05, start: 0.68, span: 0.08, tone: 'gold' },
  { d: 'M204 82C230 78 256 82 278 94', width: 1.05, start: 0.70, span: 0.08, tone: 'gold' },
  { d: 'M106 68C80 60 56 62 36 72', width: 1.0, start: 0.72, span: 0.08, tone: 'rose' },
  { d: 'M214 68C240 60 264 62 284 72', width: 1.0, start: 0.74, span: 0.08, tone: 'rose' },
  { d: 'M122 54C98 44 74 44 52 52', width: 0.95, start: 0.76, span: 0.08, tone: 'gold' },
  { d: 'M198 54C222 44 246 44 268 52', width: 0.95, start: 0.78, span: 0.08, tone: 'gold' },
  { d: 'M140 44C122 30 100 24 76 26', width: 0.9, start: 0.80, span: 0.08, tone: 'rose' },
  { d: 'M180 44C198 30 220 24 244 26', width: 0.9, start: 0.82, span: 0.08, tone: 'rose' },

  // Tertiary outer crown & apex tendrils (12 strands)
  { d: 'M84 82C66 86 52 94 40 106', width: 0.8, start: 0.82, span: 0.08, tone: 'rose' },
  { d: 'M236 82C254 86 268 94 280 106', width: 0.8, start: 0.83, span: 0.08, tone: 'rose' },
  { d: 'M76 64C58 58 44 56 32 58', width: 0.8, start: 0.84, span: 0.08, tone: 'gold' },
  { d: 'M244 64C262 58 276 56 288 58', width: 0.8, start: 0.85, span: 0.08, tone: 'gold' },
  { d: 'M88 44C72 36 58 34 48 38', width: 0.75, start: 0.86, span: 0.08, tone: 'gold' },
  { d: 'M232 44C248 36 262 34 272 38', width: 0.75, start: 0.87, span: 0.08, tone: 'gold' },
  { d: 'M106 28C94 20 84 18 74 18', width: 0.75, start: 0.88, span: 0.08, tone: 'rose' },
  { d: 'M214 28C226 20 236 18 246 18', width: 0.75, start: 0.89, span: 0.08, tone: 'rose' },
  { d: 'M146 34C138 22 132 16 122 12', width: 0.8, start: 0.90, span: 0.08, tone: 'gold' },
  { d: 'M174 34C182 22 188 16 198 12', width: 0.8, start: 0.90, span: 0.08, tone: 'gold' },
  { d: 'M160 70C156 46 164 28 160 10', width: 1.25, start: 0.86, span: 0.10, tone: 'gold' },
  { d: 'M160 44C152 30 148 20 146 14', width: 0.7, start: 0.91, span: 0.08, tone: 'rose' },
];

const YGG_SPARKLES = [
  { x: 92, y: 98, star: true, start: 0.04, delay: 0.0 },
  { x: 34, y: 118, star: false, start: 0.66, delay: 0.0 },
  { x: 286, y: 118, star: false, start: 0.68, delay: 0.3 },
  { x: 50, y: 120, star: true, start: 0.62, delay: 0.5 },
  { x: 270, y: 120, star: true, start: 0.64, delay: 0.8 },
  { x: 40, y: 106, star: false, start: 0.84, delay: 0.2 },
  { x: 280, y: 106, star: false, start: 0.85, delay: 0.6 },
  { x: 42, y: 94, star: false, start: 0.70, delay: 0.9 },
  { x: 278, y: 94, star: false, start: 0.72, delay: 1.1 },
  { x: 36, y: 72, star: true, start: 0.74, delay: 0.4 },
  { x: 284, y: 72, star: true, start: 0.76, delay: 0.7 },
  { x: 32, y: 58, star: false, start: 0.86, delay: 1.0 },
  { x: 288, y: 58, star: false, start: 0.87, delay: 1.2 },
  { x: 52, y: 52, star: false, start: 0.78, delay: 0.15 },
  { x: 268, y: 52, star: false, start: 0.80, delay: 0.45 },
  { x: 48, y: 38, star: true, start: 0.88, delay: 0.75 },
  { x: 272, y: 38, star: true, start: 0.89, delay: 1.05 },
  { x: 76, y: 26, star: false, start: 0.82, delay: 0.25 },
  { x: 244, y: 26, star: false, start: 0.84, delay: 0.55 },
  { x: 74, y: 18, star: false, start: 0.90, delay: 0.85 },
  { x: 246, y: 18, star: false, start: 0.91, delay: 1.15 },
  { x: 106, y: 28, star: true, start: 0.48, delay: 0.35 },
  { x: 214, y: 28, star: true, start: 0.52, delay: 0.65 },
  { x: 122, y: 12, star: false, start: 0.92, delay: 0.95 },
  { x: 198, y: 12, star: false, start: 0.92, delay: 1.25 },
  { x: 132, y: 18, star: false, start: 0.56, delay: 0.1 },
  { x: 188, y: 18, star: false, start: 0.60, delay: 0.4 },
  { x: 146, y: 14, star: false, start: 0.93, delay: 0.7 },
  { x: 160, y: 10, star: true, start: 0.92, delay: 0.2 },
  // Ambient drifting crown embers
  { x: 160, y: 52, star: false, start: 0.75, delay: 0.5 },
  { x: 112, y: 46, star: false, start: 0.82, delay: 1.1 },
  { x: 208, y: 46, star: false, start: 0.84, delay: 0.8 },
];

const ALL_YGG_STRANDS = [...YGG_TRUNK_STRANDS, ...YGG_BRANCH_STRANDS];

function clamp01(val) {
  return Math.max(0, Math.min(1, Number.isFinite(val) ? val : 0));
}

/**
 * Lush symmetrical Loki-inspired Yggdrasil timeline tree with braided trunk,
 * spreading roots, 36 organic multiverse filaments, and 3-layer luminous glow.
 */
export function RomanticTreeSvg({ className = '', progress = 0 }) {
  const p = clamp01(progress);
  const ambientOpacity = p <= 0 ? 0 : 0.14 + p * 0.65;

  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <filter id="yggLushGlow" x="0" y="0" width="320" height="210" filterUnits="userSpaceOnUse">
          <feGaussianBlur stdDeviation="4.5" />
        </filter>
        <radialGradient id="yggAmbientHalo" cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#F5C85C" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#F5C85C" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ambient radial light bloom on ivory card when lit */}
      {ambientOpacity > 0 && (
        <ellipse
          cx="160"
          cy="92"
          rx="142"
          ry="82"
          fill="url(#yggAmbientHalo)"
          opacity={ambientOpacity}
        />
      )}

      {/* Minimal sanctuary ground line */}
      <line x1="64" y1="196" x2="256" y2="196" stroke="#3A141B" strokeWidth="0.9" strokeOpacity="0.35" />

      {/* Dormant dark tree silhouette (no black background) */}
      {ALL_YGG_STRANDS.map((s, idx) => (
        <path
          key={`dormant-${idx}`}
          d={s.d}
          stroke="#3A141B"
          strokeWidth={s.width}
          strokeOpacity="0.48"
          strokeLinecap="round"
        />
      ))}

      {/* 3-layer radiant light filaments (outer warm bloom + golden body + white-hot core) */}
      {ALL_YGG_STRANDS.map((s, idx) => {
        const lit = clamp01((p - s.start) / s.span);
        if (lit <= 0) return null;
        const auraColor = s.tone === 'gold' ? '#E5A93B' : '#CE9997';
        const midColor = s.tone === 'gold' ? '#F5C85C' : '#ECC5C3';
        const coreWidth = Math.max(0.75, Math.min(1.45, s.width * 0.58));
        return (
          <g key={`lit-${idx}`}>
            {/* 1. Wide warm light bloom */}
            <path
              d={s.d}
              stroke={auraColor}
              strokeWidth={s.width + 5.5}
              strokeOpacity={lit * 0.55}
              strokeLinecap="round"
              filter="url(#yggLushGlow)"
            />
            {/* 2. Luminous gold/rose-gold body */}
            <path
              d={s.d}
              stroke={midColor}
              strokeWidth={s.width + 1.1}
              strokeOpacity={0.45 + lit * 0.55}
              strokeLinecap="round"
            />
            {/* 3. White-hot incandescent light core */}
            <path
              d={s.d}
              stroke="#FFFFFF"
              strokeWidth={coreWidth}
              strokeOpacity={0.55 + lit * 0.45}
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* Tip light flares & 4-point star sparkles */}
      {YGG_SPARKLES.map((sp, idx) => {
        const lit = clamp01((p - sp.start) / 0.06);
        const shape = sp.star ? (
          <path
            d={`M${sp.x} ${sp.y - 4.4} L${sp.x + 1.2} ${sp.y - 1.2} L${sp.x + 4.4} ${sp.y} L${sp.x + 1.2} ${sp.y + 1.2} L${sp.x} ${sp.y + 4.4} L${sp.x - 1.2} ${sp.y + 1.2} L${sp.x - 4.4} ${sp.y} L${sp.x - 1.2} ${sp.y - 1.2} Z`}
          />
        ) : (
          <circle cx={sp.x} cy={sp.y} r="1.9" />
        );

        return (
          <g key={`sp-${idx}`}>
            <g fill="#3A141B" fillOpacity="0.35">
              {shape}
            </g>
            {lit > 0 && (
              <motion.g
                initial={{ opacity: lit }}
                animate={
                  lit >= 1
                    ? { opacity: [0.65, 1, 0.65] }
                    : { opacity: lit }
                }
                transition={
                  lit >= 1
                    ? { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: sp.delay }
                    : { duration: 0.3 }
                }
              >
                <circle
                  cx={sp.x}
                  cy={sp.y}
                  r={sp.star ? 6.5 : 4.5}
                  fill="#F5C85C"
                  opacity={0.55}
                  filter="url(#yggLushGlow)"
                />
                <g fill="#FFFFFF" opacity={0.98}>
                  {shape}
                </g>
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
