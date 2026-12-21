import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { CandelabraSvg, EditorialHeader } from './Ornaments';
import { WEDDING_CONFIG } from '../services/guestService';

function getTimeRemaining(targetIso) {
  const total = Date.parse(targetIso) - Date.now();
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / 1000 / 60) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Jacob+%26+Nabila&dates=20270425T153000/20270425T220000&ctz=Asia/Jakarta&location=Sanggar+de+Batavia&details=Akad+Nikah+(15%3A30+WIB)+%26+Wedding+Reception+(19%3A00+WIB)+of+Jacob+S+Wijaya+%26+Nabila+Unzila+Rizkia+at+Sanggar+de+Batavia.';

const APRIL_2027_STRIP = [
  { day: 'Thu', date: '22', active: false },
  { day: 'Fri', date: '23', active: false },
  { day: 'Sat', date: '24', active: false },
  { day: 'Sun', date: '25', active: true },
  { day: 'Mon', date: '26', active: false },
  { day: 'Tue', date: '27', active: false },
  { day: 'Wed', date: '28', active: false },
];

function getPreviewDayOverride() {
  if (typeof window === 'undefined') return null;
  const raw = new URLSearchParams(window.location.search).get('previewDay');
  if (raw === null || raw.trim() === '') return null;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return null;
  return Math.max(0, Math.min(100, parsed));
}

export function EventDetails() {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_CONFIG.eventIsoDate)
  );
  const previewDay = getPreviewDayOverride();
  const effectiveDaysRemaining = previewDay !== null ? previewDay : countdown.days;
  const treeProgress = Math.max(0, Math.min(1, (100 - effectiveDaysRemaining) / 100));
  const glow = Math.pow(treeProgress, 1.15);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(WEDDING_CONFIG.eventIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Mins', value: countdown.minutes },
    { label: 'Secs', value: countdown.seconds },
  ];

  return (
    <section
      id="events"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 text-center overflow-x-clip"
    >
      <EditorialHeader
        tone="light"
        subtitle="Chapter III • Save The Date"
        title="Wedding Events"
        description={WEDDING_CONFIG.dateDisplay}
      />

      {/* Frosted Ivory Vellum Card (no backdrop-blur over video) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 rounded-sm border border-[#DFCFC2]/45 bg-[#F5E8DC]/90 p-5 shadow-xl"
      >
        {/* Dark Burgundy Arch Frame for Progressive Two-Layer Yggdrasil Glow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[999px_999px_10px_10px] border border-[#DFCFC2]/75 bg-[#1C0409] overflow-hidden relative aspect-[4/3] w-full max-w-[300px] mx-auto"
        >
          {/* 1. Dormant Base Silhouette */}
          <img
            src="/images/yggdrasil.jpg"
            alt="Yggdrasil Tree"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
            style={{ filter: 'grayscale(0.85) brightness(0.22) contrast(0.9)' }}
          />

          {/* 2. Uniform Progressive Illuminated Overlay */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            animate={
              glow > 0
                ? { opacity: [Math.max(0.05, glow * 0.9), glow, Math.max(0.05, glow * 0.9)] }
                : { opacity: 0 }
            }
            transition={
              glow > 0
                ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.4 }
            }
          >
            <img
              src="/images/yggdrasil.jpg"
              alt=""
              loading="eager"
              decoding="async"
              className="pointer-events-none absolute inset-0 w-full h-full object-cover"
              style={{
                filter: `brightness(${0.55 + glow * 0.55}) saturate(${0.45 + glow * 0.7})`,
              }}
            />
          </motion.div>

          {/* 3. Edge Blend Vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, transparent 56%, rgba(28,4,9,0.85) 100%)',
            }}
          />
        </motion.div>

        {/* Clean Countdown Timer separated by thin 1px vertical lines */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 grid grid-cols-4 border-y border-[#541621]/30 py-3.5 divide-x divide-[#541621]/30"
        >
          {units.map((u) => (
            <div key={u.label} className="px-1">
              <div className="font-serif-luxury text-2xl font-semibold text-[#541621] tabular-nums">
                {String(u.value).padStart(2, '0')}
              </div>
              <div className="text-[9px] uppercase tracking-[0.2em] text-[#541621]/80 mt-0.5 font-semibold">
                {u.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Horizontal April 2027 Mini Calendar Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/75 px-3 py-3.5"
        >
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#541621] font-semibold">
            April 2027
          </p>
          <div className="mt-2.5 grid grid-cols-7 gap-1 items-center">
            {APRIL_2027_STRIP.map((item) => (
              <div key={item.date} className="flex flex-col items-center gap-1">
                <span className="text-[9px] uppercase tracking-wider text-[#3A141B]">
                  {item.day}
                </span>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-serif-luxury text-sm ${
                    item.active
                      ? 'bg-[#541621] text-[#F5E8DC] font-semibold shadow-sm'
                      : 'text-[#541621]'
                  }`}
                >
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Akad Nikah & Reception framed with Candelabra SVG */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 pt-4 space-y-5"
        >
          <CandelabraSvg className="mx-auto w-14 h-12" />

          <div>
            <h3 className="font-serif-luxury text-xl font-semibold text-[#541621]">
              Akad Nikah
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#541621]/85">
              <Clock className="w-3.5 h-3.5" />
              {WEDDING_CONFIG.akadTime}
            </p>
          </div>

          <div className="mx-auto w-16 h-px bg-[#541621]/30" />

          <div>
            <h3 className="font-serif-luxury text-xl font-semibold text-[#541621]">
              Wedding Reception
            </h3>
            <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#541621]/85">
              <Clock className="w-3.5 h-3.5" />
              {WEDDING_CONFIG.receptionTime}
            </p>
          </div>

          <div className="pt-4 border-t border-[#541621]/25">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#541621]/80 font-semibold">
              Outdoor Garden Venue
            </p>
            <p className="mt-1 font-serif-luxury text-2xl font-semibold text-[#541621]">
              {WEDDING_CONFIG.venueName}
            </p>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={WEDDING_CONFIG.venueMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#541621] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5E8DC] transition-colors hover:bg-[#A96A73]"
              >
                <MapPin className="w-3.5 h-3.5" />
                View Location
              </a>

              <a
                href={GOOGLE_CALENDAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-sm border border-[#541621]/45 bg-[#F5E8DC]/75 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#541621] transition-colors hover:bg-[#ECC5C3]/50"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                Add to Calendar
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
