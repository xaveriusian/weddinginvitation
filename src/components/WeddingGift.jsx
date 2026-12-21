import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { EditorialHeader, WaxSeal } from './Ornaments';
import { WEDDING_CONFIG } from '../services/guestService';

export function WeddingGift() {
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const value = WEDDING_CONFIG.bankDetails.accountNumber;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2200);
        } else {
          setCopied(false);
        }
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <section
      id="gift"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 text-center overflow-x-clip"
    >
      <EditorialHeader
        subtitle="Chapter VII • Love & Blessing"
        title="Wedding Gift"
        description="Your presence and prayers are our greatest gift. Should you wish to send a token of love, tap the envelope below."
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6"
      >
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setOpened(true)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.4 }}
              className="relative w-full rounded-sm border border-[#DFCFC2] bg-gradient-to-br from-[#631B28] via-[#541621] to-[#3B0E16] px-6 py-12 text-[#F5E8DC] shadow-xl overflow-hidden cursor-pointer"
            >
              {/* Envelope Flap SVG Lines */}
              <svg
                viewBox="0 0 400 120"
                fill="none"
                className="pointer-events-none absolute top-0 left-0 w-full h-24 opacity-40"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 0L200 105L400 0" stroke="#DFCFC2" strokeWidth="1.2" />
              </svg>

              <div className="relative z-10 flex flex-col items-center">
                <WaxSeal size="sm" label="J/N" />
                <p className="mt-4 font-serif-luxury text-xl tracking-wide text-[#F5E8DC]">
                  Tap to Open Gift
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#CE9997]">
                  Digital Blessing Envelope
                </p>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="open-envelope"
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-6 shadow-md"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A96A73]">
                {WEDDING_CONFIG.bankDetails.bankName}
              </p>
              <p className="mt-2 font-serif-luxury text-3xl font-semibold tracking-[0.16em] text-[#541621]">
                {WEDDING_CONFIG.bankDetails.accountNumber}
              </p>
              <div className="my-2.5 mx-auto w-16 h-px bg-[#CE9997]" />
              <p className="text-xs text-[#6E454D]">
                Account Name:{' '}
                <span className="font-medium text-[#541621]">
                  {WEDDING_CONFIG.bankDetails.accountName}
                </span>
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-sm bg-[#541621] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5E8DC] transition-colors hover:bg-[#A96A73] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
