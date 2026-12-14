import React from 'react';
import { motion } from 'framer-motion';
import { FiligreeDivider, MonogramCrest } from './Ornaments';
import { WEDDING_CONFIG } from '../services/guestService';

export function Footer() {
  return (
    <footer className="pt-14 pb-24 sm:pb-28 px-6 bg-[#541621]/82 border-t border-[#DFCFC2]/30 text-[#F5E8DC] text-center overflow-x-hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <MonogramCrest variant="champagne" size="md" />

        <p className="mt-5 text-[10px] uppercase tracking-[0.34em] text-[#CE9997]">
          Our Sincere,
        </p>

        <p className="mt-1 font-script text-4xl foil-text">
          {WEDDING_CONFIG.groomShortName} &amp; {WEDDING_CONFIG.brideShortName}
        </p>

        <FiligreeDivider tone="light" />

        <p className="text-xs text-[#DFCFC2]/85 leading-relaxed max-w-xs">
          Thank you for your prayers, love, and presence on our special day.
        </p>

        <p className="mt-6 text-[10px] uppercase tracking-[0.28em] text-[#CE9997]">
          {WEDDING_CONFIG.dateDots} • {WEDDING_CONFIG.venueName}
        </p>

        {/* Ornamental Champagne Hairline Divider + Credit */}
        <div className="mt-10 pt-8 w-full max-w-xs">
          <div className="flex items-center justify-center gap-3 mb-5" aria-hidden="true">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#DFCFC2]/60" />
            <span className="w-2 h-2 rotate-45 border border-[#DFCFC2]/80 bg-[#CE9997]/40" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#DFCFC2]/60" />
          </div>

          <p className="text-[11px] text-[#CE9997]/90 tracking-wide">
            This website was made with love by{' '}
            <a
              href="https://xaveriusian.github.io"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFCFC2] font-medium hover:underline"
            >
              Jacob Wijaya
            </a>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
