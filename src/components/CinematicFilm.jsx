import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Pause, Play } from 'lucide-react';
import { EditorialHeader } from './Ornaments';

export function CinematicFilm({ onVideoPlay, onVideoPauseOrEnd }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || videoMissing) return;

    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <section
      id="film"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader
        subtitle="Chapter III • The Teaser Film"
        title="Our Cinematic Film"
      />

      {/* Minimalist 16:9 Widescreen Cinema Letterbox Frame */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6"
      >
        <div className="relative aspect-video w-full overflow-hidden border border-[#DFCFC2]/45 bg-[#1E050A] shadow-[0_20px_50px_rgba(12,2,4,0.65)]">
          {!videoMissing ? (
            <>
              <video
                ref={videoRef}
                src="/videos/cinematic-teaser.mp4"
                playsInline
                preload="metadata"
                onPlay={() => {
                  setIsPlaying(true);
                  onVideoPlay?.();
                }}
                onPause={() => {
                  setIsPlaying(false);
                  onVideoPauseOrEnd?.();
                }}
                onEnded={() => {
                  setIsPlaying(false);
                  onVideoPauseOrEnd?.();
                }}
                onError={() => setVideoMissing(true)}
                className="w-full h-full object-cover"
              />

              {/* Single Refined Circular Play/Pause Button */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause cinematic film' : 'Play cinematic film'}
                className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-300 cursor-pointer ${
                  isPlaying
                    ? 'bg-black/10 opacity-75 md:opacity-0 md:hover:opacity-100'
                    : 'bg-gradient-to-t from-[#160408]/75 via-[#160408]/35 to-[#160408]/55 opacity-100'
                }`}
              >
                <span className="flex items-center justify-center w-14 h-14 rounded-full border border-[#DFCFC2]/80 bg-[#541621]/75 text-[#F5E8DC] shadow-lg transition-transform hover:scale-105">
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </span>
              </button>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-[#2A0910] to-[#160408]">
              <Film className="w-8 h-8 text-[#CE9997] stroke-[1.25]" />
              <p className="mt-2.5 font-serif-luxury text-lg text-[#F5E8DC]">
                Cinematic Teaser Placeholder
              </p>
              <p className="mt-1 text-[11px] text-[#DFCFC2]/75">
                /videos/cinematic-teaser.mp4
              </p>
            </div>
          )}
        </div>

        <p className="mt-3 text-center font-serif-luxury italic text-xs tracking-[0.16em] text-[#DFCFC2]/90">
          Jacob &amp; Nabila &mdash; Pre-Wedding Story
        </p>
      </motion.div>
    </section>
  );
}
