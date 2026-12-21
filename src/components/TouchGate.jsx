import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const GOLD_PALETTE = ['#F7E7CE', '#E6C27A', '#D4AF37', '#C5A059', '#DFCFC2'];

function drawFourPointStar(ctx, x, y, radius, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  const inner = radius * 0.24;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(inner * 0.65, -inner * 0.65, radius, 0);
  ctx.quadraticCurveTo(inner * 0.65, inner * 0.65, 0, radius);
  ctx.quadraticCurveTo(-inner * 0.65, inner * 0.65, -radius, 0);
  ctx.quadraticCurveTo(-inner * 0.65, -inner * 0.65, 0, -radius);
  ctx.closePath();
  ctx.fill();

  // Tiny glowing core
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.6, radius * 0.22), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function TouchGate({ onTriggerMedia, onComplete }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -9999, y: -9999, active: false });
  const burstRef = useRef(false);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = [];
    let rafId;

    const buildStarfield = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxRadius = Math.hypot(width, height) * 0.58;
      const innerClearing = 128;
      const ringCount = 22;
      const ringStep = (maxRadius - innerClearing) / ringCount;

      stars = [];
      for (let rIdx = 0; rIdx < ringCount; rIdx += 1) {
        const baseRadius = innerClearing + rIdx * ringStep;
        const circumference = 2 * Math.PI * baseRadius;
        const count = Math.max(12, Math.floor(circumference / 36));
        const direction = rIdx % 2 === 0 ? 1 : -1;
        const driftSpeed = (0.14 + (rIdx % 5) * 0.025) * direction;

        for (let i = 0; i < count; i += 1) {
          const angle = (i / count) * Math.PI * 2 + (rIdx * 0.17);
          stars.push({
            baseRadius,
            angle,
            driftSpeed,
            size: 2.6 + ((i + rIdx) % 4) * 1.0,
            color: GOLD_PALETTE[(i + rIdx) % GOLD_PALETTE.length],
            phase: (i * 0.5 + rIdx * 0.3) % (Math.PI * 2),
          });
        }
      }
    };

    buildStarfield();
    window.addEventListener('resize', buildStarfield);

    let burstBoost = 0;
    const startTime = performance.now();

    const render = (now) => {
      const time = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (burstRef.current) {
        burstBoost += 4.5;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const ptr = pointerRef.current;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const wave = Math.sin(s.baseRadius * 0.026 - time * 2.1);
        const currentAngle = s.angle + time * s.driftSpeed;
        const radialOffset = wave * 18 + burstBoost;
        const r = s.baseRadius + radialOffset;

        let x = cx + Math.cos(currentAngle) * r;
        let y = cy + Math.sin(currentAngle) * r;

        // Subtle pointer/touch repulsion
        if (ptr.active) {
          const dx = x - ptr.x;
          const dy = y - ptr.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 110;
          if (dist > 0 && dist < repelRadius) {
            const force = (1 - dist / repelRadius) * 26;
            x += (dx / dist) * force;
            y += (dy / dist) * force;
          }
        }

        const alpha = Math.max(0.22, Math.min(1, 0.48 + wave * 0.45 - burstBoost * 0.006));
        const scale = 0.82 + (wave + 1) * 0.32;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        drawFourPointStar(ctx, x, y, s.size * scale, currentAngle * 0.5 + s.phase);
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildStarfield);
    };
  }, []);

  const handleTriggerOpen = () => {
    if (opening) return;
    setOpening(true);
    burstRef.current = true;
    onTriggerMedia?.();
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-label="Touch anywhere to open invitation"
      onClick={handleTriggerOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTriggerOpen();
        }
      }}
      onPointerMove={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      }}
      onPointerDown={(e) => {
        pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      initial={{ opacity: 1, scale: 1 }}
      animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.03 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => {
        if (opening) onComplete?.();
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden overscroll-none touch-none bg-[#541621] flex flex-col items-center justify-center cursor-pointer select-none px-6 text-center"
    >
      {/* Kinetic Gold Star Particle Wave Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Soft Radial Burgundy Vignette keeping gold stars clearly visible */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(84, 22, 33, 0.28) 0%, rgba(84, 22, 33, 0.12) 48%, rgba(56, 13, 21, 0.45) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Central J/N Monogram Emblem with Slow, Visible Heart-Aura Pulse */}
      <div className="relative z-10 flex items-center justify-center">
        {/* Soft Symmetrical Heart-Silhouette Luminous Glow radiating outside monogram */}
        <motion.div
          animate={{
            scale: [0.95, 1.24, 0.95],
            opacity: [0.35, 0.95, 0.35],
          }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute -inset-16 flex items-center justify-center blur-md"
          aria-hidden="true"
        >
          <svg viewBox="0 0 200 180" className="w-full h-full">
            <defs>
              <radialGradient id="heartAuraGrad" cx="50%" cy="46%" r="50%">
                <stop offset="0%" stopColor="rgba(255, 252, 245, 0.85)" />
                <stop offset="52%" stopColor="rgba(247, 231, 206, 0.45)" />
                <stop offset="100%" stopColor="rgba(255, 252, 245, 0)" />
              </radialGradient>
            </defs>
            <path
              d="M100 162C100 162 22 114 22 60C22 33 43 14 68 14C83 14 94 22 100 32C106 22 117 14 132 14C157 14 178 33 178 60C178 114 100 162 100 162Z"
              fill="url(#heartAuraGrad)"
            />
          </svg>
        </motion.div>

        <motion.div
          animate={{
            scale: [1, 1.04, 1],
            boxShadow: [
              '0 0 22px rgba(255, 252, 245, 0.28)',
              '0 0 46px rgba(255, 252, 245, 0.72)',
              '0 0 22px rgba(255, 252, 245, 0.28)',
            ],
          }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative w-32 h-32 rounded-full border border-[#F7E7CE]/65 bg-[#541621]/85 flex items-center justify-center"
        >
          <div className="w-26 h-26 rounded-full border border-[#CE9997]/45 flex items-center justify-center">
            <span className="font-serif-luxury text-4xl font-semibold tracking-[0.12em] text-[#F7E7CE] drop-shadow-[0_0_12px_rgba(255,252,245,0.45)]">
              J<span className="text-[#CE9997] mx-0.5 font-normal italic">/</span>N
            </span>
          </div>
        </motion.div>
      </div>

      {/* Gently Breathing Champagne Prompt */}
      <motion.p
        animate={{ opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mt-10 text-xs uppercase tracking-[0.34em] text-[#DFCFC2]"
      >
        Touch anywhere to open
      </motion.p>
    </motion.div>
  );
}
