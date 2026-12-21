import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { EditorialHeader } from './Ornaments';

const STORY_SLOTS = [
  '/images/story-01.jpg',
  '/images/story-02.jpg',
  '/images/story-03.jpg',
  '/images/story-04.jpg',
  '/images/story-05.jpg',
];

export function LoveStory({ onReadMore }) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const rafRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [distances, setDistances] = useState(() => STORY_SLOTS.map((_, i) => i));
  const [failedImages, setFailedImages] = useState({});

  const updateTransforms = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    const stride = 226; // card width (210px) + gap (16px)

    let closestIdx = 0;
    let minAbs = Infinity;

    const nextDistances = STORY_SLOTS.map((_, idx) => {
      const card = cardRefs.current[idx];
      if (!card) return idx;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const rawD = (cardCenter - trackCenter) / stride;
      const clampedD = Math.max(-1.6, Math.min(1.6, rawD));
      const absD = Math.abs(rawD);
      if (absD < minAbs) {
        minAbs = absD;
        closestIdx = idx;
      }
      return clampedD;
    });

    setDistances(nextDistances);
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    updateTransforms();
    window.addEventListener('resize', updateTransforms);
    return () => {
      window.removeEventListener('resize', updateTransforms);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateTransforms]);

  const handleScroll = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(updateTransforms);
  };

  const scrollToCard = (idx) => {
    const card = cardRefs.current[idx];
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  };

  return (
    <section
      id="story"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader subtitle="Chapter II • Our Journey" title="Love Story" />

      {/* Arc Cover-Flow Snap Carousel */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 -mx-6"
        style={{ perspective: '900px' }}
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex items-start gap-4 overflow-x-auto snap-x snap-mandatory px-[calc(50%-105px)] pt-3 pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {STORY_SLOTS.map((src, idx) => {
            const d = distances[idx] ?? 0;
            const absD = Math.abs(d);
            const norm = Math.min(1, absD);
            const translateY = absD * 18;
            const scale = 1 - norm * 0.16;
            const rotateY = -d * 14;
            const opacity = 1 - norm * 0.38;
            const zIndex = Math.round(10 - Math.min(5, absD * 4));

            return (
              <div
                key={src}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => scrollToCard(idx)}
                style={{
                  transform: `translateY(${translateY}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                  transformStyle: 'preserve-3d',
                }}
                className="shrink-0 w-[210px] aspect-[3/4] snap-center rounded-sm border border-[#DFCFC2]/75 bg-[#ECC5C3]/25 p-1.5 shadow-xl cursor-pointer transition-[box-shadow] duration-200 will-change-transform"
              >
                <div className="w-full h-full overflow-hidden rounded-[2px]">
                  {!failedImages[src] ? (
                    <img
                      src={src}
                      alt={`Love Story ${idx + 1}`}
                      loading="eager"
                      decoding="async"
                      onError={() => setFailedImages((prev) => ({ ...prev, [src]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full border border-dashed border-[#DFCFC2]/80 bg-[#F5E8DC]/85 flex flex-col items-center justify-center px-3 text-center">
                      <Camera className="w-5 h-5 text-[#A96A73] stroke-[1.25]" />
                      <span className="mt-2 text-[10px] text-[#6E454D] break-all">{src}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Glassmorphism Read More Button */}
      <div className="mt-2 flex justify-center">
        <button
          type="button"
          onClick={() => onReadMore?.(activeIndex + 1)}
          className="rounded-full bg-[#541621]/55 backdrop-blur-md border border-[#DFCFC2]/55 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5E8DC] shadow-lg transition-colors hover:bg-[#541621]/75 cursor-pointer"
        >
          Read More
        </button>
      </div>
    </section>
  );
}
