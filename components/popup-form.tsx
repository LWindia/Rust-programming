'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbz5U1uGWAtW8g03WDVnOmNK-Q6EkP0cf6kmJsdD1qeSmHOV_9HpZl34XlH4ZFhtou4UCA/exec';

export function PopupForm() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Show popup after user scrolls twice (2 scroll events with gap)
  useEffect(() => {
    const dismissed = sessionStorage.getItem('popup_dismissed');
    if (dismissed) return;

    let scrollCount = 0;
    let lastScroll = 0;

    const onScroll = () => {
      const now = Date.now();
      if (now - lastScroll > 800) {
        scrollCount++;
        lastScroll = now;
      }
      if (scrollCount >= 2) {
        setOpen(true);
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClose = () => {
    setOpen(false);
    sessionStorage.setItem('popup_dismissed', 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) return;

    setStatus('loading');
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'popup_form', timestamp: new Date().toISOString() }),
      });
      setStatus('success');
      setForm({ name: '', phone: '', email: '' });
      setTimeout(() => {
        handleClose();
        setStatus('idle');
      }, 3000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#1E2650]/40 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-[24px] border border-[#1E2650]/[0.06] bg-white p-8 shadow-[0_32px_80px_-16px_rgba(30,38,80,0.2)] animate-in fade-in zoom-in duration-300">
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#1E2650]/[0.06] bg-white/80 text-[#1E2650]/50 transition-all duration-200 hover:bg-[#1E2650]/[0.04] hover:text-[#1E2650]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 items-center justify-center">
            <img src="/LW@4x1.png" alt="LinuxWorld" className="h-10 w-auto" />
          </div>
          <h3 className="mt-4 text-xl font-bold text-[#1E2650]">Get Program Details</h3>
          <p className="mt-2 text-sm text-[#1E2650]/55">
            Enter your details to receive complete program information and early bird offers.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full Name"
            className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-[#F9F5F1]/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/35 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
          />
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Contact Number"
            className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-[#F9F5F1]/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/35 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
          />
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email Address"
            className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-[#F9F5F1]/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/35 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
          />

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'loading' ? 'Submitting...' : status === 'success' ? 'Thank You!' : 'Get Details'}
          </button>

          {status === 'success' && (
            <p className="text-center text-sm text-green-600 font-medium">We&apos;ll reach out shortly!</p>
          )}
          {status === 'error' && (
            <p className="text-center text-sm text-red-500 font-medium">Something went wrong. Try again.</p>
          )}
        </form>

        <p className="mt-4 text-center text-[11px] text-[#1E2650]/35">
          We respect your privacy. No spam, ever.
        </p>
      </div>
    </div>
  );
}
