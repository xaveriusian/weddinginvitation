import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { EditorialHeader } from './Ornaments';

const CHAPTERS = [
  {
    num: '01',
    subtitle: 'First Encounter',
    title: 'Where Our Paths Crossed',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  },
  {
    num: '02',
    subtitle: 'Growing Together',
    title: 'A Journey of Grace',
    body: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.',
  },
  {
    num: '03',
    subtitle: 'The Proposal',
    title: 'Forever Begins',
    body: 'Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.',
  },
];

export function LoveStory() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [failedImages, setFailedImages] = useState({});
  const current = CHAPTERS[activeIdx];
  const currentSrc = `/images/story-${current.num}.jpg`;

  return (
    <section
      id="story"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-hidden"
    >
      <EditorialHeader subtitle="Chapter II • Our Journey" title="Love Story" />

      {/* Oval-Framed Photo Placeholder with scale + rise */}
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 mx-auto w-52 h-64 rounded-full border border-[#DFCFC2]/75 bg-[#ECC5C3]/35 p-2 shadow-xs"
      >
        {!failedImages[currentSrc] ? (
          <img
            src={currentSrc}
            alt={current.title}
            loading="eager"
            decoding="sync"
            onError={() => setFailedImages((prev) => ({ ...prev, [currentSrc]: true }))}
            className="w-full h-full object-cover rounded-full"
          />
        ) : (
          <div className="w-full h-full rounded-full border border-dashed border-[#CE9997] bg-[#F5E8DC]/80 flex flex-col items-center justify-center px-4 text-center">
            <Camera className="w-6 h-6 text-[#A96A73] stroke-[1.25]" />
            <span className="mt-2 text-[11px] font-medium text-[#541621]">
              Story Portrait {current.num}
            </span>
            <span className="mt-0.5 text-[10px] text-[#6E454D]">{currentSrc}</span>
          </div>
        )}
      </motion.div>

      {/* Interactive Chapter Switcher Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 flex items-center justify-center gap-2"
      >
        {CHAPTERS.map((ch, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={ch.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-4 py-1.5 rounded-full text-xs font-serif-luxury tracking-[0.2em] border transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#541621] bg-[#541621] text-[#F5E8DC]'
                  : 'border-[#DFCFC2] bg-[#F5E8DC]/75 text-[#541621] hover:border-[#A96A73]'
              }`}
            >
              {ch.num}
            </button>
          );
        })}
      </motion.div>

      {/* Animated Story Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-6 text-center min-h-[175px] flex items-center justify-center shadow-md"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.num}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#A96A73] font-semibold">
              {current.num} • {current.subtitle}
            </p>
            <h3 className="mt-1.5 font-serif-luxury text-2xl font-semibold text-[#541621]">
              {current.title}
            </h3>
            <p className="mt-2.5 text-xs text-[#3A141B] leading-relaxed">{current.body}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
