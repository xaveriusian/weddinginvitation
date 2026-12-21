import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { preloadAllAssets } from '../utils/preloadAssets';

const ROTATING_QUOTES = [
  'Please wait a moment while we make sure every part of the invitation is ready for you...',
  'Because a beautiful love takes time, thank you for your patience just a little longer...',
  'A journey of love should be savored at every step, and we want to give you our very best—please wait just a moment.',
  'Preparing every detail of memory and joy before the doors to our story open...',
  'Special things are always worth waiting for; your invitation will be completely ready in just a moment.',
  'Weaving together prayers, light, and beautiful moments to welcome you on our special day...',
  'Almost ready—thank you for taking the time to be part of our story.',
];

export function Preloader({ videoRef, onComplete }) {
  const [progress, setProgress] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const hasStartedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const quoteTimer = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % ROTATING_QUOTES.length);
    }, 6000);

    if (!hasStartedRef.current) {
      hasStartedRef.current = true;
      preloadAllAssets({
        videoEl: videoRef?.current,
        onProgress: (pct) => {
          setProgress((prev) => Math.max(prev, pct));
        },
      }).then(() => {
        onCompleteRef.current?.();
      });
    }

    return () => {
      clearInterval(quoteTimer);
    };
  }, [videoRef]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#541621] px-6 text-center text-[#DFCFC2] select-none"
    >
      {/* Circular J/N Monogram Ring Spinner */}
      <div className="relative flex items-center justify-center w-28 h-28">
        <div
          className="absolute inset-0 rounded-full border-2 border-[#DFCFC2]/20 border-t-[#DFCFC2] border-r-[#CE9997] animate-spin"
          style={{ animationDuration: '1.8s' }}
        />
        <div className="w-22 h-22 rounded-full border border-[#CE9997]/35 flex items-center justify-center">
          <span className="font-serif-luxury text-3xl font-semibold tracking-[0.12em] text-[#F5E8DC]">
            J<span className="text-[#CE9997] mx-0.5 font-normal italic">/</span>N
          </span>
        </div>
      </div>

      <p className="mt-6 text-[10px] uppercase tracking-[0.36em] text-[#CE9997]">
        Jacob &amp; Nabila
      </p>

      {/* Progress Indicator */}
      <div className="mt-4 w-44 h-px bg-[#DFCFC2]/20 overflow-hidden">
        <div
          className="h-full bg-[#DFCFC2] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-2 text-[11px] tracking-[0.22em] uppercase text-[#DFCFC2]/90 tabular-nums">
        Loading Assets... {progress}%
      </p>

      {/* Cross-fading Rotating Romantic Quotes */}
      <div className="mt-6 min-h-[4.5rem] max-w-xs flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={quoteIdx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="font-serif-luxury italic text-sm text-[#F5E8DC]/90 leading-relaxed"
          >
            &ldquo;{ROTATING_QUOTES[quoteIdx]}&rdquo;
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
