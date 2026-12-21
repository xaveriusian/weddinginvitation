import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { EditorialHeader } from './Ornaments';
import { addWish, getWishes } from '../services/guestService';

export function WishesSection({ guest }) {
  const [guestName, setGuestName] = useState(guest.guestName);
  const [prevGuestCode, setPrevGuestCode] = useState(guest.code);
  const [message, setMessage] = useState('');
  const [wishes, setWishes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (prevGuestCode !== guest.code) {
    setPrevGuestCode(guest.code);
    setGuestName(guest.guestName);
    setError('');
  }

  useEffect(() => {
    getWishes()
      .then(setWishes)
      .catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!guestName.trim() || !message.trim() || submitting) return;

    setSubmitting(true);
    setError('');
    try {
      const created = await addWish({
        guestName,
        message,
        attendance: guest.rsvpStatus === 'unable' ? 'unable' : 'attending',
      });
      setWishes((prev) => [created, ...prev]);
      setMessage('');
    } catch {
      setError('Unable to send your wish right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="wishes"
      className="py-14 px-6 bg-transparent border-b border-[#DFCFC2]/30 overflow-x-clip"
    >
      <EditorialHeader subtitle="Chapter VIII • Warmest Regards" title="Wishes & Prayers" />

      <motion.form
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={handleSubmit}
        className="mt-6 rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-5 space-y-3.5 shadow-md"
      >
        <div>
          <label
            htmlFor="wish-name"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#A96A73] font-semibold mb-1"
          >
            Your Name
          </label>
          <input
            id="wish-name"
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            required
            className="w-full rounded-sm border border-[#DFCFC2] bg-white/70 px-3.5 py-2 text-sm text-[#541621] focus:border-[#541621] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="wish-message"
            className="block text-[10px] uppercase tracking-[0.2em] text-[#A96A73] font-semibold mb-1"
          >
            Message &amp; Prayer
          </label>
          <textarea
            id="wish-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a heartfelt wish for Jacob & Nabila..."
            required
            className="w-full rounded-sm border border-[#DFCFC2] bg-white/70 px-3.5 py-2 text-sm text-[#541621] placeholder:text-[#CE9997] focus:border-[#541621] focus:outline-none resize-none"
          />
        </div>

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
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#541621] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5E8DC] transition-colors hover:bg-[#A96A73] cursor-pointer disabled:opacity-70"
        >
          <Send className="w-3.5 h-3.5" />
          {submitting ? 'Sending...' : 'Send Wish'}
        </button>
      </motion.form>

      {/* Scrollable Champagne-Bordered Wishes Feed with Attendance Badges */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 max-h-72 overflow-y-auto luxury-scroll space-y-3 pr-1"
      >
        {wishes.map((wish) => {
          const isAttending = wish.attendance !== 'unable';
          return (
            <div
              key={wish.id}
              className="rounded-sm border border-[#DFCFC2] bg-[#F5E8DC]/88 p-4 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-luxury text-base font-semibold text-[#541621]">
                  {wish.guestName}
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${
                    isAttending
                      ? 'bg-[#541621] text-[#F5E8DC]'
                      : 'bg-[#CE9997]/40 text-[#541621]'
                  }`}
                >
                  {isAttending ? 'Attending' : 'Not Attending'}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#3A141B] leading-relaxed">{wish.message}</p>
              <p className="mt-1.5 text-[9px] uppercase tracking-wider text-[#A96A73]">
                {wish.createdAt}
              </p>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
