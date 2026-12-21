import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { LockOpen, Sparkles } from 'lucide-react';
import { AmbientParticles, BotanicalCorner, WaxSeal } from './Ornaments';
import { validatePasscode, WEDDING_CONFIG } from '../services/guestService';

export function PasscodeGate({ onUnlock, onUnlockAudio }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [shaking, setShaking] = useState(false);
  const [stage, setStage] = useState('idle'); // 'idle' | 'seal' | 'curtain'

  const fireRoseChampagneConfetti = () => {
    confetti({
      particleCount: 48,
      spread: 68,
      origin: { y: 0.58 },
      colors: ['#DFCFC2', '#ECC5C3', '#CE9997', '#F5E8DC'],
      ticks: 160,
      gravity: 0.78,
      scalar: 0.85,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (stage !== 'idle') return;

    let guest = null;
    try {
      guest = await validatePasscode(code);
    } catch {
      setError('Unable to verify invitation passcode right now. Please try again.');
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      return;
    }

    if (!guest) {
      setError('Invalid invitation passcode. Please check your card and try again.');
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      return;
    }

    onUnlockAudio?.();
    setError('');
    setStage('seal');
    fireRoseChampagneConfetti();

    setTimeout(() => {
      setStage('curtain');
    }, 900);
    setTimeout(() => {
      onUnlock(guest);
    }, 2100);
  };

  const isCurtainSplitting = stage === 'curtain';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-0 z-40 h-[100dvh] w-full overflow-y-auto overflow-x-hidden overscroll-y-contain bg-transparent px-5"
    >
      {/* Fixed Backdrop Vignette, Split Curtains & Particles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {/* Rich #541621 / 75% Gate Vignette Scrim over Global Video */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(84, 22, 33, 0.52) 0%, rgba(84, 22, 33, 0.72) 65%, rgba(56, 13, 21, 0.85) 100%)',
          }}
        />

        {/* Left & Right Curtain Split Panels on Unlock */}
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: isCurtainSplitting ? '-100%' : 0 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 w-1/2 border-r border-[#DFCFC2]/20 bg-[#541621]/70 backdrop-blur-[1px] z-20"
        />
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: isCurtainSplitting ? '100%' : 0 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 right-0 w-1/2 border-l border-[#DFCFC2]/20 bg-[#541621]/70 backdrop-blur-[1px] z-20"
        />

        <AmbientParticles tone="champagne" />
      </div>

      <div className="relative z-30 mx-auto w-full max-w-[390px] min-h-full flex flex-col items-center justify-between pt-8 pb-20 sm:py-10 gap-6">
        {/* Top Editorial Header */}
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: isCurtainSplitting ? 0 : 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="relative z-10 text-center pt-2"
        >
          <p className="text-[10px] uppercase tracking-[0.38em] text-[#DFCFC2]/85">
            The Wedding Of
          </p>
          <h1 className="mt-1.5 font-serif-luxury text-4xl italic font-medium text-[#F5E8DC] tracking-wide">
            {WEDDING_CONFIG.groomShortName}{' '}
            <span className="font-script text-3xl text-[#CE9997] not-italic mx-0.5">&amp;</span>{' '}
            {WEDDING_CONFIG.brideShortName}
          </h1>
          <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-[#CE9997]">
            {WEDDING_CONFIG.dateDots}
          </p>
        </motion.header>

        {/* Centerpiece: Tactile Champagne & Ivory Envelope Passcode Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={
            isCurtainSplitting
              ? { opacity: 0, scale: 1.03, y: -12 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 w-full rounded-sm border border-[#DFCFC2] bg-[#F5E8DC] px-6 pb-8 pt-12 text-center shadow-2xl my-auto"
        >
          {/* Inner hairline border */}
          <div className="pointer-events-none absolute inset-2 border border-[#CE9997]/45" />

          {/* Subtle botanical corners on envelope */}
          <BotanicalCorner tone="dark" className="absolute top-1 left-1 w-16 h-16 opacity-60" />
          <BotanicalCorner tone="dark" flipX className="absolute top-1 right-1 w-16 h-16 opacity-60" />

          {/* Central Wax Seal Emblem straddling top edge */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2">
            <WaxSeal illuminating={stage !== 'idle'} label="J/N" />
          </div>

          <div className="relative z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#A96A73] font-semibold">
              Private Invitation
            </p>
            <h2 className="mt-1.5 font-serif-luxury text-2xl font-semibold text-[#541621]">
              Enter Your Passcode
            </h2>
            <p className="mt-1.5 text-xs text-[#6E454D] leading-relaxed">
              Unlock your personal seat reservation &amp; digital venue entry pass.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div
                onAnimationEnd={() => setShaking(false)}
                className={`relative ${shaking ? 'animate-shake' : ''}`}
              >
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter Passcode"
                  aria-label="Invitation Passcode"
                  autoComplete="off"
                  className="w-full rounded-sm border border-[#CE9997]/70 bg-white/75 py-3.5 px-4 pl-[calc(1rem+0.35em)] text-center tabular-nums leading-none text-sm tracking-[0.35em] uppercase text-[#541621] placeholder:normal-case placeholder:tracking-normal placeholder:text-[#A96A73]/65 focus:border-[#541621] focus:outline-none transition-colors"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-sm bg-[#ECC5C3]/55 border border-[#A96A73]/45 px-3 py-2 text-[11px] text-[#541621]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={stage !== 'idle'}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#541621] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5E8DC] shadow-md transition-colors hover:bg-[#A96A73] cursor-pointer disabled:opacity-80"
              >
                {stage !== 'idle' ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Opening Envelope...
                  </>
                ) : (
                  <>
                    <LockOpen className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                    Open Invitation
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 text-[11px] text-[#6E454D]">
              Demo codes: <span className="font-semibold text-[#541621]">250915</span>,{' '}
              <span className="font-semibold text-[#541621]">JN-2027</span>,{' '}
              <span className="font-semibold text-[#541621]">VIP-03</span>
            </p>
          </div>
        </motion.div>

        <motion.p
          animate={{ opacity: isCurtainSplitting ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          className="relative z-10 text-[10px] uppercase tracking-[0.28em] text-[#DFCFC2]/70"
        >
          {WEDDING_CONFIG.venueName}
        </motion.p>
      </div>
    </motion.div>
  );
}
