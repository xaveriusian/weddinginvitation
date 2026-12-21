import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Camera } from 'lucide-react';
import { BotanicalCorner, FiligreeDivider } from './Ornaments';
import { WEDDING_CONFIG } from '../services/guestService';

export function HeroSection({ guest }) {
  const [imgError, setImgError] = useState(false);
  const { scrollY } = useScroll();
  const cornerParallaxY = useTransform(scrollY, [0, 500], [0, 48]);

  return (
    <section
      id="hero"
      className="relative px-6 pt-14 pb-12 text-center bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      {/* Scroll-linked vertical parallax on decorative botanical ornaments */}
      <motion.div
        style={{ y: cornerParallaxY }}
        className="pointer-events-none absolute inset-x-0 top-0"
      >
        <BotanicalCorner tone="dark" className="absolute top-2 left-2 w-24 h-24 opacity-70" />
        <BotanicalCorner tone="dark" flipX className="absolute top-2 right-2 w-24 h-24 opacity-70" />
      </motion.div>

      {/* Subtle oversized background monogram JN */}
      <div
        className="pointer-events-none select-none absolute top-16 left-1/2 -translate-x-1/2 font-serif-luxury text-[150px] leading-none text-[#DFCFC2]/10 tracking-tighter"
        aria-hidden="true"
      >
        JN
      </div>

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="text-[10px] uppercase tracking-[0.36em] text-[#DFCFC2] font-semibold [text-shadow:0_2px_12px_rgba(18,3,6,0.9)]"
        >
          The Wedding Of
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 font-serif-luxury text-4xl font-medium text-[#F5E8DC] tracking-wide [text-shadow:0_2px_12px_rgba(18,3,6,0.9)]"
        >
          {WEDDING_CONFIG.groomShortName}{' '}
          <span className="font-script text-3xl text-[#ECC5C3] mx-0.5">&amp;</span>{' '}
          {WEDDING_CONFIG.brideShortName}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-1.5 font-serif-luxury text-sm tracking-[0.34em] text-[#DFCFC2] [text-shadow:0_2px_12px_rgba(18,3,6,0.9)]"
        >
          {WEDDING_CONFIG.dateDots}
        </motion.p>

        {/* Roman Arch Portrait (loads /images/hero-arch.jpg with graceful placeholder fallback) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 mx-auto w-[285px] sm:w-[320px] h-[400px] sm:h-[440px] max-w-[82vw] p-2 border border-[#DFCFC2]/80 bg-[#ECC5C3]/25 shadow-xl rounded-[999px_999px_12px_12px]"
        >
          <div className="w-full h-full p-1 border border-[#DFCFC2]/50 rounded-[999px_999px_10px_10px] overflow-hidden">
            {!imgError ? (
              <img
                src="/images/hero-arch.jpg"
                alt="Jacob & Nabila"
                loading="eager"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover rounded-[999px_999px_8px_8px]"
              />
            ) : (
              <div className="w-full h-full border border-dashed border-[#CE9997]/80 rounded-[999px_999px_8px_8px] flex flex-col items-center justify-center px-5 text-center bg-[#F5E8DC]/75">
                <Camera className="w-7 h-7 text-[#A96A73] stroke-[1.25]" />
                <span className="mt-2 text-[11px] font-medium text-[#541621]">
                  Hero Couple Portrait
                </span>
                <span className="mt-0.5 text-[10px] text-[#6E454D]">/images/hero-arch.jpg</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Personalized Editorial Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 inline-block border-y border-[#DFCFC2]/50 py-2.5 px-6 [text-shadow:0_2px_12px_rgba(18,3,6,0.9)]"
        >
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#DFCFC2] font-medium">
            Warmly Invited
          </p>
          <p className="mt-0.5 font-serif-luxury text-xl italic font-semibold text-[#F5E8DC]">
            Dear, {guest.guestName}
          </p>
        </motion.div>

        <FiligreeDivider tone="light" />

        {/* Ornamental Quranic Prayer Medallion (Al-Furqan : 74) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-sm border border-[#DFCFC2]/45 bg-[#541621]/82 px-6 py-7 shadow-xl overflow-hidden"
        >
          {/* Inner Double-Hairline Border */}
          <div className="pointer-events-none absolute inset-2 border border-[#DFCFC2]/35" />

          {/* Islamic Geometric / Arabesque Corner Filigree SVG Ornaments */}
          <svg
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute top-2 left-2 w-7 h-7 text-[#DFCFC2]/70"
            aria-hidden="true"
          >
            <path d="M2 24V2H24M2 14C9 14 14 9 14 2M6 6L12 12" stroke="currentColor" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute top-2 right-2 w-7 h-7 text-[#DFCFC2]/70 -scale-x-100"
            aria-hidden="true"
          >
            <path d="M2 24V2H24M2 14C9 14 14 9 14 2M6 6L12 12" stroke="currentColor" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute bottom-2 left-2 w-7 h-7 text-[#DFCFC2]/70 -scale-y-100"
            aria-hidden="true"
          >
            <path d="M2 24V2H24M2 14C9 14 14 9 14 2M6 6L12 12" stroke="currentColor" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 40 40"
            fill="none"
            className="pointer-events-none absolute bottom-2 right-2 w-7 h-7 text-[#DFCFC2]/70 scale-[-1]"
            aria-hidden="true"
          >
            <path d="M2 24V2H24M2 14C9 14 14 9 14 2M6 6L12 12" stroke="currentColor" strokeWidth="1" />
          </svg>

          {/* Top Star / Crescent-Botanical Crest */}
          <div className="relative z-10 flex justify-center mb-3" aria-hidden="true">
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
              <path
                d="M14 2L16.2 7.2L21.5 9.5L16.2 11.8L14 17L11.8 11.8L6.5 9.5L11.8 7.2L14 2Z"
                stroke="#DFCFC2"
                strokeWidth="0.9"
                fill="#CE9997"
                fillOpacity="0.35"
              />
            </svg>
          </div>

          <p className="relative z-10 font-serif-luxury italic text-[#F5E8DC] text-[19px] sm:text-[21px] leading-[1.65] font-medium">
            &ldquo;And those who say, &lsquo;Our Lord, grant us from among our wives and offspring
            comfort to our eyes and make us an example for the righteous&rsquo;&rdquo;
          </p>
          <p className="relative z-10 mt-3.5 font-serif-luxury text-xs sm:text-sm uppercase tracking-[0.2em] text-[#DFCFC2]">
            &mdash; Al-Furqan : 74
          </p>
        </motion.div>
      </div>
    </section>
  );
}
