import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Clock, MapPin } from 'lucide-react';
import { CandelabraSvg, EditorialHeader, RomanticTreeSvg } from './Ornaments';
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

const COLOR_PALETTE = [
  { name: 'Deep Burgundy', hex: '#541621' },
  { name: 'Warm Ivory', hex: '#F5E8DC' },
  { name: 'Soft Champagne', hex: '#DFCFC2' },
  { name: 'Blush Silk', hex: '#ECC5C3' },
  { name: 'Dusty Rose', hex: '#CE9997' },
];

export function EventDetails() {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_CONFIG.eventIsoDate)
  );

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
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 text-center overflow-x-hidden"
    >
      <EditorialHeader
        tone="light"
        subtitle="Chapter III • Save The Date"
        title="Wedding Events"
        description={WEDDING_CONFIG.dateDisplay}
      />

      {/* Frosted Ivory Vellum Card (no backdrop-blur over video) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 28 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 rounded-sm border border-[#DFCFC2]/45 bg-[#F5E8DC]/90 p-5 shadow-xl"
      >
        {/* Single Graceful Romantic Tree SVG */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <RomanticTreeSvg className="mx-auto w-60 h-36" />
        </motion.div>

        {/* Clean Countdown Timer separated by thin 1px vertical lines */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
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
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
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
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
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

      {/* Editorial Tactile Roman-Arch Swatch "Wedding Color Palette / Attire Guide" */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 rounded-sm border border-[#DFCFC2]/40 bg-[#541621]/82 p-5 shadow-lg text-[#F5E8DC]"
      >
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#CE9997] font-semibold">
          Attire Guide
        </p>
        <h3 className="mt-1 font-serif-luxury text-2xl font-medium text-[#F5E8DC]">
          Wedding Color Palette
        </h3>

        <div className="mt-5 grid grid-cols-5 gap-2">
          {COLOR_PALETTE.map((swatch) => (
            <div key={swatch.name} className="flex flex-col items-center gap-2">
              <div className="w-11 h-16 p-0.5 border border-[#DFCFC2]/75 rounded-[999px_999px_4px_4px] shadow-sm">
                <div
                  className="w-full h-full rounded-[999px_999px_2px_2px]"
                  style={{ backgroundColor: swatch.hex }}
                  title={`${swatch.name} (${swatch.hex})`}
                />
              </div>
              <span className="text-[9px] uppercase tracking-wider text-[#DFCFC2]/90 leading-tight text-center">
                {swatch.name}
              </span>
            </div>
          ))}
        </div>

        <div className="my-4 mx-auto w-24 h-px bg-[#DFCFC2]/35" />

        <p className="text-[11px] text-[#DFCFC2]/90 leading-relaxed">
          <span className="font-semibold tracking-[0.16em] uppercase text-[#F5E8DC]">
            ATTIRE: GARDEN FORMAL
          </span>{' '}
          &mdash;{' '}
          <span className="italic">
            We kindly invite you to dress in harmonious tones from our celebration palette.
          </span>
        </p>
      </motion.div>
    </section>
  );
}
