import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserRound } from 'lucide-react';
import { EditorialHeader } from './Ornaments';
import { WEDDING_CONFIG } from '../services/guestService';

function AsymmetricProfileCard({ watermark, fullName, parents, imageSrc, align = 'left' }) {
  const isLeft = align === 'left';
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -45 : 45 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-stretch border border-[#DFCFC2]/40 bg-[#F5E8DC]/90 p-4 shadow-lg ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      }`}
    >
      {/* Vertical Rotated Watermark Typography */}
      <div className="flex items-center justify-center w-8 shrink-0">
        <span
          className="font-serif-luxury text-xs uppercase tracking-[0.38em] text-[#541621]/80 whitespace-nowrap font-semibold"
          style={{ writingMode: 'vertical-rl', transform: isLeft ? 'rotate(180deg)' : 'none' }}
        >
          {watermark}
        </span>
      </div>

      {/* Arch Portrait + Details */}
      <div className={`flex-1 ${isLeft ? 'pl-2 text-left' : 'pr-2 text-right'}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className={`w-[245px] sm:w-[270px] h-[330px] sm:h-[360px] max-w-[76vw] p-1.5 border border-[#DFCFC2]/75 bg-[#ECC5C3]/35 rounded-[999px_999px_10px_10px] ${
            isLeft ? '' : 'ml-auto'
          }`}
        >
          {!imgError ? (
            <img
              src={imageSrc}
              alt={fullName}
              loading="eager"
              decoding="sync"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover rounded-[999px_999px_6px_6px] transform-gpu"
            />
          ) : (
            <div className="w-full h-full border border-dashed border-[#CE9997]/80 rounded-[999px_999px_6px_6px] flex flex-col items-center justify-center text-[#A96A73] bg-[#F5E8DC]/75">
              <UserRound className="w-8 h-8 stroke-[1.2]" />
              <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#6E454D]">
                {imageSrc}
              </span>
            </div>
          )}
        </motion.div>

        <h3 className="mt-4 font-serif-luxury text-2xl font-semibold text-[#541621]">
          {fullName}
        </h3>
        <div className={`my-2 w-12 h-px bg-[#541621]/40 ${isLeft ? '' : 'ml-auto'}`} />
        <p className="mt-2 text-xs font-medium text-[#3A141B] tracking-[0.14em] sm:tracking-[0.16em] leading-relaxed">
          {parents}
        </p>
      </div>
    </motion.div>
  );
}

export function CoupleProfile() {
  return (
    <section
      id="couple"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-hidden"
    >
      <EditorialHeader
        tone="light"
        subtitle="Chapter I • The Beloved"
        title="Groom & Bride"
        description="With the blessing of our families, we invite you to celebrate our union."
      />

      <div className="mt-6 space-y-5">
        <AsymmetricProfileCard
          watermark="THE GROOM"
          fullName={WEDDING_CONFIG.groomFullName}
          parents={WEDDING_CONFIG.groomParents}
          imageSrc="/images/groom.jpg"
          align="left"
        />
        <AsymmetricProfileCard
          watermark="THE BRIDE"
          fullName={WEDDING_CONFIG.brideFullName}
          parents={WEDDING_CONFIG.brideParents}
          imageSrc="/images/bride.jpg"
          align="right"
        />
      </div>
    </section>
  );
}
