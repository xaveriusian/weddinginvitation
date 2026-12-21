import React, { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Camera } from 'lucide-react';
import { EditorialHeader } from './Ornaments';

const STORY_SLOTS = [
  '/images/story-01.jpg',
  '/images/story-02.jpg',
  '/images/story-03.jpg',
  '/images/story-04.jpg',
  '/images/story-05.jpg',
];

export function LoveStory({ onReadMore }) {
  const total = STORY_SLOTS.length;
  const [activeIndex, setActiveIndex] = useState(2); // Center card 3
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState({});

  const startXRef = useRef(0);
  const activePointerIdRef = useRef(null);
  const didDragRef = useRef(false);

  const stepBy = useCallback(
    (delta) => {
      setActiveIndex((prev) => ((prev + delta) % total + total) % total);
    },
    [total]
  );

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    activePointerIdRef.current = e.pointerId;
    startXRef.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
    const offset = (startXRef.current - e.clientX) / 145;
    if (Math.abs(offset) >= 0.05) {
      didDragRef.current = true;
    }
    setDragOffset(offset);
  };

  const finishDrag = (e) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
    const snapped = Math.round(dragOffset);
    if (snapped !== 0) {
      stepBy(snapped);
    }
    setIsDragging(false);
    setDragOffset(0);
    activePointerIdRef.current = null;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    }
  };

  return (
    <section
      id="story"
      className="py-14 px-4 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader subtitle="Chapter II • Our Journey" title="Love Story" />

      {/* SineArc Circular Stage */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4"
      >
        <div
          tabIndex={0}
          role="region"
          aria-label="Love Story Photo Carousel"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className="relative w-full h-[330px] flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing overflow-visible focus:outline-none"
        >
          {/* Center Glassmorphism Focus Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[216px] h-[294px] rounded-[20px] bg-[#541621]/38 backdrop-blur-md border border-[#DFCFC2]/45 shadow-[0_24px_54px_rgba(12,2,4,0.6)] z-[2]"
          />

          {/* Circular Wrap-Around Cards */}
          {STORY_SLOTS.map((src, i) => {
            let diff = i - activeIndex - dragOffset;
            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;
            const absDiff = Math.abs(diff);

            const spacingX = 142;
            const translateX = diff * spacingX;
            const arcDropY = Math.pow(absDiff, 1.8) * 26;
            const rotateDeg = diff * 12;
            const scale = Math.max(0.68, 1.04 - absDiff * 0.16);
            const opacity = absDiff > 2.6 ? 0 : Math.max(0.28, 1 - absDiff * 0.3);
            const blurPx = absDiff < 0.3 ? 0 : Math.min(3.5, absDiff * 1.4);
            const zIndex = Math.round(50 - absDiff * 10);

            return (
              <div
                key={src}
                onClick={() => {
                  if (!didDragRef.current && Math.abs(dragOffset) < 0.05 && i !== activeIndex) {
                    setActiveIndex(i);
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}px, ${arcDropY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  opacity,
                  filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
                  zIndex,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease, filter 0.55s ease',
                }}
                className="absolute w-[190px] h-[264px] rounded-[16px] overflow-hidden border border-[#DFCFC2]/70 bg-[#ECC5C3]/25 shadow-[0_14px_32px_rgba(0,0,0,0.5)] cursor-pointer"
              >
                {!failedImages[src] ? (
                  <img
                    src={src}
                    alt={`Love Story ${i + 1}`}
                    loading="eager"
                    decoding="async"
                    draggable={false}
                    onError={() => setFailedImages((prev) => ({ ...prev, [src]: true }))}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full border border-dashed border-[#DFCFC2]/80 bg-[#F5E8DC]/85 flex flex-col items-center justify-center px-3 pb-10 text-center">
                    <Camera className="w-5 h-5 text-[#A96A73] stroke-[1.25]" />
                    <span className="mt-2 text-[10px] text-[#6E454D] break-all">{src}</span>
                  </div>
                )}

                {/* Per-Card Glassmorphism Read More Button */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    onReadMore?.(i + 1);
                  }}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full bg-[#541621]/65 hover:bg-[#541621]/85 backdrop-blur-md border border-[#DFCFC2]/55 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5E8DC] shadow-md transition-colors cursor-pointer"
                >
                  Read More
                </button>
              </div>
            );
          })}
        </div>

        {/* Compact Glassmorphism Arrow Navigation Pill */}
        <div className="mt-2 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#541621]/60 backdrop-blur-md border border-[#DFCFC2]/45 p-1.5 shadow-xl">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous story photo"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#DFCFC2] hover:bg-[#DFCFC2]/15 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next story photo"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#DFCFC2] hover:bg-[#DFCFC2]/15 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
