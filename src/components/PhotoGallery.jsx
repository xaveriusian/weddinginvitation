import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EditorialHeader } from './Ornaments';

const GALLERY_ITEMS = [
  { id: 1, path: '/images/gallery-1.jpg', layout: 'col-span-2 aspect-[16/9]' },
  { id: 2, path: '/images/gallery-2.jpg', layout: 'col-span-1 aspect-[3/4]' },
  { id: 3, path: '/images/gallery-3.jpg', layout: 'col-span-1 aspect-[3/4] translate-y-3' },
  { id: 4, path: '/images/gallery-4.jpg', layout: 'col-span-1 aspect-square mt-3' },
  { id: 5, path: '/images/gallery-5.jpg', layout: 'col-span-1 aspect-square mt-3' },
  { id: 6, path: '/images/gallery-6.jpg', layout: 'col-span-2 aspect-[16/10]' },
];

export function PhotoGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedIds, setFailedIds] = useState({});
  const selectedItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader
        subtitle="Chapter IV • Captured Moments"
        title="Editorial Gallery"
        description="Tap any frame to preview fullscreen."
      />

      {/* Asymmetric Collage Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3 pb-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.75, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative ${item.layout} rounded-sm border border-[#DFCFC2]/75 bg-[#ECC5C3]/35 p-1.5 overflow-hidden text-left cursor-pointer`}
          >
            {!failedIds[item.id] ? (
              <img
                src={item.path}
                alt={`Gallery ${item.id}`}
                loading="eager"
                decoding="async"
                onError={() => setFailedIds((prev) => ({ ...prev, [item.id]: true }))}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full border border-dashed border-[#CE9997]/75 bg-[#F5E8DC]/75 flex flex-col items-center justify-center px-2 text-center transition-transform duration-500 group-hover:scale-[1.03]">
                <Camera className="w-5 h-5 text-[#A96A73] stroke-[1.25]" />
                <span className="mt-1.5 text-[10px] font-medium text-[#541621]">
                  Gallery {item.id}
                </span>
                <span className="text-[9px] text-[#6E454D]">{item.path}</span>
              </div>
            )}
          </motion.button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal (portaled to document.body to escape z-10 stacking contexts) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedItem && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedIndex(null)}
                className="fixed inset-0 z-[60] flex items-center justify-center bg-[#380D15]/92 p-4 backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-[390px] rounded-sm border border-[#DFCFC2]/70 bg-[#541621] p-4 text-center shadow-2xl"
                >
                  <div className="mb-3 flex items-center justify-between text-[#DFCFC2]">
                    <span className="text-[10px] uppercase tracking-[0.26em] text-[#CE9997] font-semibold">
                      Editorial Gallery
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(null)}
                      aria-label="Close lightbox"
                      className="w-8 h-8 rounded-full border border-[#DFCFC2]/40 bg-[#380D15]/85 text-[#DFCFC2] flex items-center justify-center hover:bg-[#A96A73] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="w-full rounded-sm border border-[#DFCFC2]/50 bg-[#F5E8DC] p-3 flex items-center justify-center">
                    {!failedIds[selectedItem.id] ? (
                      <img
                        src={selectedItem.path}
                        alt={`Gallery ${selectedItem.id}`}
                        loading="eager"
                        decoding="async"
                        className="max-h-[70dvh] w-auto max-w-full object-contain mx-auto"
                      />
                    ) : (
                      <div className="aspect-[3/4] w-full border border-dashed border-[#CE9997] flex flex-col items-center justify-center px-6">
                        <Camera className="w-9 h-9 text-[#A96A73] stroke-[1.2]" />
                        <p className="mt-3 font-serif-luxury text-xl font-semibold text-[#541621]">
                          Gallery Photo {selectedItem.id}
                        </p>
                        <p className="mt-1 text-xs text-[#6E454D]">{selectedItem.path}</p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[#DFCFC2]">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#DFCFC2]/35 px-3 py-1.5 text-xs hover:bg-[#DFCFC2]/10 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Prev
                    </button>
                    <span className="font-serif-luxury text-sm tracking-wider">
                      {selectedItem.id} / {GALLERY_ITEMS.length}
                    </span>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-1 rounded-sm border border-[#DFCFC2]/35 px-3 py-1.5 text-xs hover:bg-[#DFCFC2]/10 cursor-pointer"
                    >
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
