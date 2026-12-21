import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  CheckCircle2,
  Download,
  MessageCircle,
  Ticket,
  Users,
  XCircle,
} from 'lucide-react';
import { EditorialHeader, MonogramCrest } from './Ornaments';
import { submitRsvp, WEDDING_CONFIG } from '../services/guestService';

export function RsvpAndPass({ guest, onRsvpComplete }) {
  const [attendance, setAttendance] = useState(
    guest.rsvpStatus === 'unable' ? 'unable' : 'attending'
  );
  const [seats, setSeats] = useState(
    guest.confirmedSeats > 0 ? Math.min(guest.confirmedSeats, guest.maxSeats) : guest.maxSeats
  );
  const [submitted, setSubmitted] = useState(Boolean(guest.rsvpStatus));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [prevGuestCode, setPrevGuestCode] = useState(guest.code);
  const qrContainerRef = useRef(null);

  if (prevGuestCode !== guest.code) {
    setPrevGuestCode(guest.code);
    setAttendance(guest.rsvpStatus === 'unable' ? 'unable' : 'attending');
    setSeats(
      guest.confirmedSeats > 0 ? Math.min(guest.confirmedSeats, guest.maxSeats) : guest.maxSeats
    );
    setSubmitted(Boolean(guest.rsvpStatus));
    setError('');
  }

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const shimmerX = useMotionValue(50);
  const shimmerY = useMotionValue(50);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });
  const shimmerBg = useMotionTemplate`radial-gradient(circle at ${shimmerX}% ${shimmerY}%, rgba(247, 239, 232, 0.2), transparent 55%)`;

  const handlePassMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    shimmerX.set(nx * 100);
    shimmerY.set(ny * 100);
  };

  const handlePassMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    shimmerX.set(50);
    shimmerY.set(50);
  };

  const seatOptions = Array.from({ length: guest.maxSeats }, (_, i) => i + 1);

  const whatsappMessage = encodeURIComponent(
    `Hello Jacob & Nabila, I am ${guest.guestName} (Invitation Code: ${guest.code}). May I kindly request additional seat allocation beyond the default ${guest.maxSeats} seats for your wedding on 25 April 2027?`
  );
  const whatsappUrl = `https://wa.me/${WEDDING_CONFIG.whatsappNumber}?text=${whatsappMessage}`;

  const qrPayload = JSON.stringify({
    code: guest.code,
    guestName: guest.guestName,
    confirmedSeats: seats,
    event: WEDDING_CONFIG.eventKey,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    setError('');
    try {
      const updated = await submitRsvp(guest.code, {
        status: attendance,
        confirmedSeats: attendance === 'attending' ? seats : 0,
      });
      setSubmitted(true);
      onRsvpComplete(updated);
    } catch {
      setError('Unable to save your RSVP right now. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPass = () => {
    const svgEl = qrContainerRef.current?.querySelector('svg');
    if (!svgEl) return;

    const svgData = new XMLSerializer().serializeToString(svgEl);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    canvas.width = 720;
    canvas.height = 960;

    img.onload = () => {
      ctx.fillStyle = '#541621';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#DFCFC2';
      ctx.lineWidth = 4;
      ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

      ctx.fillStyle = '#DFCFC2';
      ctx.font = '600 22px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('DIGITAL VENUE ENTRY PASS', canvas.width / 2, 86);

      ctx.fillStyle = '#F5E8DC';
      ctx.font = 'italic 36px Georgia, serif';
      ctx.fillText('Jacob & Nabila', canvas.width / 2, 140);

      ctx.fillStyle = '#CE9997';
      ctx.font = '18px sans-serif';
      ctx.fillText('25 APRIL 2027  •  SANGGAR DE BATAVIA', canvas.width / 2, 180);

      ctx.fillStyle = '#F5E8DC';
      ctx.fillRect(190, 225, 340, 340);
      ctx.drawImage(img, 215, 250, 290, 290);

      ctx.fillStyle = '#DFCFC2';
      ctx.font = '600 26px Georgia, serif';
      ctx.fillText(guest.guestName, canvas.width / 2, 635, canvas.width - 96);

      ctx.fillStyle = '#ECC5C3';
      ctx.font = '600 20px sans-serif';
      ctx.fillText(
        `CODE: ${guest.code}   •   ${seats} ${seats === 1 ? 'SEAT' : 'SEATS'} RESERVED`,
        canvas.width / 2,
        680
      );

      ctx.fillStyle = '#DFCFC2';
      ctx.font = '16px sans-serif';
      ctx.fillText(
        'Present this QR code at the Sanggar de Batavia entrance gate.',
        canvas.width / 2,
        760
      );

      const pngUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = pngUrl;
      link.download = `EntryPass-${guest.code}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    const bytes = new TextEncoder().encode(svgData);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 1) {
      binary += String.fromCharCode(bytes[i]);
    }
    img.src = 'data:image/svg+xml;base64,' + btoa(binary);
  };

  return (
    <section
      id="rsvp"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader
        tone="light"
        subtitle="Chapter VI • Confirm Presence"
        title="RSVP & Entry Pass"
        description={`Allocated quota for ${guest.guestName}: ${guest.maxSeats} seats`}
      />

      {submitted && attendance === 'attending' ? (
        <div style={{ perspective: 1000 }} className="mt-6">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            style={{ rotateX, rotateY }}
            onMouseMove={handlePassMouseMove}
            onMouseLeave={handlePassMouseLeave}
            className="relative rounded-sm border border-[#DFCFC2] bg-gradient-to-br from-[#631B28] via-[#541621] to-[#3B0E16] text-[#F5E8DC] shadow-2xl overflow-hidden"
          >
            <motion.div
              style={{ background: shimmerBg }}
              className="pointer-events-none absolute inset-0 z-10"
            />

            <div className="relative z-10 border-b border-dashed border-[#DFCFC2]/45 px-6 py-4 flex items-center justify-between">
              {/* Notched Ticket Cutouts aligned to dashed perforation line */}
              <div className="absolute -left-3 -bottom-3 w-6 h-6 rounded-full bg-[#541621] border border-[#DFCFC2] z-20" />
              <div className="absolute -right-3 -bottom-3 w-6 h-6 rounded-full bg-[#541621] border border-[#DFCFC2] z-20" />
              <div className="flex items-center gap-2.5">
                <MonogramCrest variant="champagne" size="sm" />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.24em] text-[#DFCFC2]/85">
                    VIP Digital Entry Pass
                  </p>
                  <p className="font-serif-luxury text-base foil-text font-semibold">
                    Jacob &amp; Nabila • 25.04.2027
                  </p>
                </div>
              </div>
              <Ticket className="w-4 h-4 text-[#DFCFC2]" />
            </div>

            <div className="relative z-10 px-5 py-7 flex flex-col items-center text-center">
              <div
                ref={qrContainerRef}
                className="rounded-sm border-2 border-[#DFCFC2] bg-[#F5E8DC] p-3.5 shadow-lg"
              >
                <QRCodeSVG
                  value={qrPayload}
                  size={164}
                  bgColor="#F5E8DC"
                  fgColor="#541621"
                  level="M"
                />
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#DFCFC2]/60 bg-[#ECC5C3]/20 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ECC5C3]">
                {seats} {seats === 1 ? 'SEAT' : 'SEATS'} RESERVED
              </div>

              <h3 className="mt-3 font-serif-luxury text-2xl font-semibold text-[#F5E8DC]">
                {guest.guestName}
              </h3>
              <p className="mt-1 text-[11px] tracking-[0.2em] uppercase text-[#CE9997]">
                Code: <span className="text-[#DFCFC2] font-semibold">{guest.code}</span>
              </p>

              <p className="mt-4 text-xs text-[#DFCFC2]/90 leading-relaxed">
                This single QR Pass is valid for both{' '}
                <strong className="text-[#F5E8DC]">Venue Gate Check-In</strong> and{' '}
                <strong className="text-[#F5E8DC]">Wedding Souvenir Redemption</strong> at{' '}
                {WEDDING_CONFIG.venueName}.
              </p>
              <p className="mt-2 text-[11px] text-[#CE9997] leading-relaxed italic">
                Each QR code can only be scanned once at the entrance gate and once at the
                souvenir booth.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 w-full">
                <button
                  type="button"
                  onClick={handleDownloadPass}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-sm foil-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#541621] transition-all hover:brightness-105 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  Save Entry Pass
                </button>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="w-full inline-flex items-center justify-center rounded-sm border border-[#DFCFC2]/45 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#DFCFC2] transition-colors hover:bg-[#DFCFC2]/10 cursor-pointer"
                >
                  Update RSVP
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      ) : submitted && attendance === 'unable' ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-6 text-center shadow-xl"
        >
          <XCircle className="w-9 h-9 text-[#A96A73] mx-auto stroke-[1.5]" />
          <h3 className="mt-3 font-serif-luxury text-2xl font-semibold text-[#541621]">
            Thank You for Letting Us Know
          </h3>
          <p className="mt-2 text-xs text-[#6E454D] leading-relaxed">
            We will miss your presence at Sanggar de Batavia, {guest.guestName}. Your warm
            prayers mean the world to us.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 inline-flex items-center justify-center rounded-sm border border-[#541621]/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#541621] hover:bg-[#ECC5C3]/50 cursor-pointer"
          >
            Change Response
          </button>
        </motion.div>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onSubmit={handleSubmit}
          className="mt-6 rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-5 space-y-5 shadow-xl"
        >
          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A96A73] font-semibold mb-1.5">
              Guest Name
            </label>
            <input
              type="text"
              value={guest.guestName}
              readOnly
              className="w-full rounded-sm border border-[#DFCFC2] bg-[#ECC5C3]/20 px-3.5 py-2.5 text-sm font-medium text-[#541621]"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A96A73] font-semibold mb-2">
              Attendance
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setAttendance('attending')}
                className={`flex items-center justify-center gap-1.5 rounded-sm border px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  attendance === 'attending'
                    ? 'border-[#541621] bg-[#541621] text-[#F5E8DC]'
                    : 'border-[#DFCFC2] bg-[#F5E8DC] text-[#541621] hover:border-[#A96A73]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Attending
              </button>
              <button
                type="button"
                onClick={() => setAttendance('unable')}
                className={`flex items-center justify-center gap-1.5 rounded-sm border px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                  attendance === 'unable'
                    ? 'border-[#541621] bg-[#541621] text-[#F5E8DC]'
                    : 'border-[#DFCFC2] bg-[#F5E8DC] text-[#541621] hover:border-[#A96A73]'
                }`}
              >
                <XCircle className="w-3.5 h-3.5" />
                Unable
              </button>
            </div>
          </div>

          {attendance === 'attending' && (
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#A96A73] font-semibold mb-2">
                Seats Reserved (Max {guest.maxSeats})
              </label>
              <div className="flex flex-wrap gap-2.5">
                {seatOptions.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setSeats(num)}
                    className={`flex-1 min-w-[96px] flex items-center justify-center gap-1.5 rounded-sm border py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                      seats === num
                        ? 'border-[#541621] bg-[#ECC5C3]/75 text-[#541621]'
                        : 'border-[#DFCFC2] bg-[#F5E8DC] text-[#6E454D] hover:border-[#A96A73]'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    {num} {num === 1 ? 'Seat' : 'Seats'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <p
              role="alert"
              className="rounded-sm bg-[#ECC5C3]/55 border border-[#A96A73]/45 px-3 py-2 text-[11px] text-[#541621] text-center"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="w-full rounded-sm bg-[#541621] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5E8DC] transition-colors hover:bg-[#A96A73] cursor-pointer disabled:opacity-70"
          >
            {saving
              ? 'Confirming...'
              : attendance === 'attending'
              ? 'Confirm & Reveal Entry Pass'
              : 'Submit Response'}
          </button>

          <div className="pt-3 border-t border-[#DFCFC2] text-center">
            <p className="text-[11px] text-[#6E454D]">Need more than {guest.maxSeats} seats?</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center justify-center gap-1.5 rounded-sm border border-[#A96A73]/50 bg-[#ECC5C3]/35 px-4 py-2 text-[11px] font-medium text-[#541621] transition-colors hover:bg-[#ECC5C3]/70"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#541621]" />
              Request Additional Quota
            </a>
          </div>
        </motion.form>
      )}
    </section>
  );
}
