import React, { useEffect, useRef, useState } from 'react';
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

const LIGHT_ZONES = [
  // Day 14: 1st branch (lower-left bough + subtle trunk feed)
  { cx: 0.31, cy: 0.44, r: 0.16 },
  // Day 13: 2nd branch (lower-right bough)
  { cx: 0.69, cy: 0.44, r: 0.16 },
  // Day 12: mid-left branch
  { cx: 0.27, cy: 0.33, r: 0.15 },
  // Day 11: mid-right branch
  { cx: 0.73, cy: 0.33, r: 0.15 },
  // Day 10: upper-left branch
  { cx: 0.35, cy: 0.22, r: 0.14 },
  // Day 9: upper-right branch
  { cx: 0.65, cy: 0.22, r: 0.14 },
  // Day 8: left-inner crown
  { cx: 0.43, cy: 0.26, r: 0.13 },
  // Day 7: right-inner crown
  { cx: 0.57, cy: 0.26, r: 0.13 },
  // Day 6: central braided trunk
  { cx: 0.50, cy: 0.54, r: 0.17 },
  // Day 5: left spreading roots
  { cx: 0.34, cy: 0.76, r: 0.18 },
  // Day 4: right spreading roots
  { cx: 0.66, cy: 0.76, r: 0.18 },
  // Day 3: center roots
  { cx: 0.50, cy: 0.78, r: 0.15 },
  // Day 2: outer-left canopy tips
  { cx: 0.22, cy: 0.25, r: 0.14 },
  // Day 1: outer-right canopy tips
  { cx: 0.78, cy: 0.25, r: 0.14 },
  // Day 0: crown apex & full tree illumination
  { cx: 0.50, cy: 0.15, r: 0.24 },
];

function YggdrasilCanvas({ litSteps }) {
  const canvasRef = useRef(null);
  const buffersRef = useRef(null);
  const litStepsRef = useRef(litSteps);

  useEffect(() => {
    litStepsRef.current = litSteps;
    if (buffersRef.current) {
      renderTree(canvasRef.current, buffersRef.current, litSteps);
    }
  }, [litSteps]);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = '/images/yggdrasil.jpg';
    img.onload = () => {
      if (!active) return;
      const w = 600;
      const h = 450;

      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = w;
      srcCanvas.height = h;
      const sCtx = srcCanvas.getContext('2d');
      // Center-crop cover
      const scale = Math.max(w / img.width, h / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      sCtx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);

      const srcData = sCtx.getImageData(0, 0, w, h);
      const px = srcData.data;

      // 1. Dormant dark silhouette (black background stripped to transparent)
      const dormantCanvas = document.createElement('canvas');
      dormantCanvas.width = w;
      dormantCanvas.height = h;
      const dCtx = dormantCanvas.getContext('2d');
      const dormantImg = dCtx.createImageData(w, h);
      const dPx = dormantImg.data;

      // 2. Luminous lit tree (black background stripped to transparent, warm light boosted)
      const litCanvas = document.createElement('canvas');
      litCanvas.width = w;
      litCanvas.height = h;
      const lCtx = litCanvas.getContext('2d');
      const litImg = lCtx.createImageData(w, h);
      const lPx = litImg.data;

      for (let i = 0; i < px.length; i += 4) {
        const r = px[i];
        const g = px[i + 1];
        const b = px[i + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        // Strip near-black background & faint outer vignette halo cleanly
        const alphaNorm = Math.max(0, Math.min(1, (lum - 0.11) / 0.34));
        const alpha = Math.round(alphaNorm * 255);

        // Dark espresso-burgundy silhouette
        dPx[i] = 58;
        dPx[i + 1] = 20;
        dPx[i + 2] = 27;
        dPx[i + 3] = Math.round(alpha * 0.78);

        // Radiant warm white-gold light pixels
        lPx[i] = Math.min(255, Math.round(r * 1.35 + 48));
        lPx[i + 1] = Math.min(255, Math.round(g * 1.28 + 34));
        lPx[i + 2] = Math.min(255, Math.round(b * 1.05 + 14));
        lPx[i + 3] = alpha;
      }

      dCtx.putImageData(dormantImg, 0, 0);
      lCtx.putImageData(litImg, 0, 0);

      buffersRef.current = { w, h, dormantCanvas, litCanvas };
      renderTree(canvasRef.current, buffersRef.current, litStepsRef.current);
    };
    return () => {
      active = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={450}
      aria-label="Yggdrasil Tree"
      className="mx-auto w-full max-w-[300px] aspect-[4/3] block"
    />
  );
}

function renderTree(canvas, buffers, litSteps) {
  if (!canvas || !buffers) return;
  const ctx = canvas.getContext('2d');
  const { w, h, dormantCanvas, litCanvas } = buffers;
  ctx.clearRect(0, 0, w, h);

  // 1. Always draw transparent dark tree silhouette on ivory card
  ctx.drawImage(dormantCanvas, 0, 0);
  if (litSteps <= 0) return;

  // 2. Build feathered branch-by-branch light mask
  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = w;
  maskCanvas.height = h;
  const mCtx = maskCanvas.getContext('2d');

  if (litSteps >= LIGHT_ZONES.length) {
    mCtx.fillStyle = '#000';
    mCtx.fillRect(0, 0, w, h);
  } else {
    const activeZones = LIGHT_ZONES.slice(0, litSteps);
    // Subtle trunk feed when first branch(es) ignite
    const feedGrad = mCtx.createRadialGradient(w * 0.49, h * 0.56, 0, w * 0.49, h * 0.56, w * 0.14);
    feedGrad.addColorStop(0, 'rgba(0,0,0,0.85)');
    feedGrad.addColorStop(1, 'rgba(0,0,0,0)');
    mCtx.fillStyle = feedGrad;
    mCtx.fillRect(0, 0, w, h);

    for (const z of activeZones) {
      const cx = w * z.cx;
      const cy = h * z.cy;
      const rad = w * z.r;
      const g = mCtx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(0.6, 'rgba(0,0,0,0.75)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      mCtx.fillStyle = g;
      mCtx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }
  }

  // 3. Extract only the lit branches from litCanvas
  const litBranchCanvas = document.createElement('canvas');
  litBranchCanvas.width = w;
  litBranchCanvas.height = h;
  const lbCtx = litBranchCanvas.getContext('2d');
  lbCtx.drawImage(litCanvas, 0, 0);
  lbCtx.globalCompositeOperation = 'destination-in';
  lbCtx.drawImage(maskCanvas, 0, 0);

  // 4. Cast warm ambient light bloom onto the ivory card behind lit branches
  const zonesToGlow = litSteps >= LIGHT_ZONES.length ? LIGHT_ZONES : LIGHT_ZONES.slice(0, litSteps);
  ctx.save();
  for (const z of zonesToGlow) {
    const cx = w * z.cx;
    const cy = h * z.cy;
    const rad = w * z.r * 1.25;
    const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    bloom.addColorStop(0, 'rgba(255, 248, 220, 0.72)');
    bloom.addColorStop(0.45, 'rgba(245, 200, 92, 0.34)');
    bloom.addColorStop(1, 'rgba(245, 200, 92, 0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
  }

  // 5. Soft outer glow pass + crisp luminous branch overlay
  ctx.filter = 'blur(5px)';
  ctx.globalAlpha = 0.75;
  ctx.drawImage(litBranchCanvas, 0, 0);
  ctx.filter = 'none';
  ctx.globalAlpha = 1;
  ctx.drawImage(litBranchCanvas, 0, 0);
  ctx.restore();
}

export function EventDetails() {
  const [countdown, setCountdown] = useState(() =>
    getTimeRemaining(WEDDING_CONFIG.eventIsoDate)
  );
  const previewDay = getPreviewDayOverride();
  const effectiveDaysRemaining = previewDay !== null ? previewDay : countdown.days;
  // Dark by default (> 14 days). At Day 14, starts lighting 1 branch and adds more until Day 0 (all lit).
  const litSteps =
    effectiveDaysRemaining > 14
      ? 0
      : Math.max(1, Math.min(LIGHT_ZONES.length, LIGHT_ZONES.length - effectiveDaysRemaining));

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
        {/* Transparent Yggdrasil Tree from /images/yggdrasil.jpg (no black background) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[300px]"
        >
          <YggdrasilCanvas litSteps={litSteps} />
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
