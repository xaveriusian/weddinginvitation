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

/**
 * Single graceful symbolic Romantic Tree SVG (intertwined trunk, sweeping branches,
 * delicate canopy foliage, and minimal ground line) in Champagne, Dusty Rose & Burgundy.
 */
export function RomanticTreeSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Intertwined Trunk & Roots */}
      <path
        d="M112 134C116 114 115 94 118 76C120 64 114 54 106 46"
        stroke="#541621"
        strokeWidth="1.4"
        strokeOpacity="0.8"
      />
      <path
        d="M128 134C124 114 125 94 122 76C120 64 126 54 134 46"
        stroke="#541621"
        strokeWidth="1.4"
        strokeOpacity="0.8"
      />
      <path
        d="M120 134C119 112 121 92 120 74"
        stroke="#CE9997"
        strokeWidth="0.9"
      />

      {/* Sweeping Branches */}
      <path d="M116 74C98 64 80 56 64 58" stroke="#541621" strokeWidth="1.1" strokeOpacity="0.7" />
      <path d="M124 74C142 64 160 56 176 58" stroke="#541621" strokeWidth="1.1" strokeOpacity="0.7" />
      <path d="M118 62C104 46 90 36 78 32" stroke="#A96A73" strokeWidth="1" />
      <path d="M122 62C136 46 150 36 162 32" stroke="#A96A73" strokeWidth="1" />
      <path d="M120 56C120 40 120 26 120 18" stroke="#CE9997" strokeWidth="0.95" />

      {/* Delicate Canopy Foliage Arcs */}
      <path
        d="M48 64C46 40 72 22 100 22C108 12 132 12 140 22C168 22 194 40 192 64C190 80 174 88 158 86"
        stroke="#CE9997"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <path
        d="M48 64C50 80 66 88 82 86"
        stroke="#CE9997"
        strokeWidth="1"
        strokeOpacity="0.85"
      />
      <path
        d="M64 56C66 38 88 28 110 30M176 56C174 38 152 28 130 30"
        stroke="#DFCFC2"
        strokeWidth="0.9"
        strokeDasharray="3 3"
      />

      {/* Canopy Blossom / Leaf Accents */}
      <circle cx="84" cy="40" r="3.2" fill="#ECC5C3" fillOpacity="0.75" stroke="#541621" strokeWidth="0.7" />
      <circle cx="156" cy="40" r="3.2" fill="#ECC5C3" fillOpacity="0.75" stroke="#541621" strokeWidth="0.7" />
      <circle cx="120" cy="24" r="3.6" fill="#DFCFC2" fillOpacity="0.85" stroke="#A96A73" strokeWidth="0.7" />
      <circle cx="68" cy="64" r="2.5" fill="#CE9997" fillOpacity="0.8" />
      <circle cx="172" cy="64" r="2.5" fill="#CE9997" fillOpacity="0.8" />

      {/* Minimal Ground Line */}
      <line x1="62" y1="134" x2="178" y2="134" stroke="#541621" strokeWidth="1" strokeOpacity="0.55" />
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
