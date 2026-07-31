'use client';

import { useState } from 'react';
import { Section, Reveal } from '../motion';

const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbz5U1uGWAtW8g03WDVnOmNK-Q6EkP0cf6kmJsdD1qeSmHOV_9HpZl34XlH4ZFhtou4UCA/exec';

export function EnquiryForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) return;

    setStatus('loading');
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'website_form', timestamp: new Date().toISOString() }),
      });
      setStatus('success');
      setForm({ name: '', phone: '', email: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <Section id="enquiry" className="py-14 sm:py-[88px]">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <div className="premium-card rounded-[28px] p-8 sm:p-12">
            <div className="text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D34516]/15 bg-[#D34516]/[0.04] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#D34516]">
                Get Started
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1E2650] sm:text-4xl">
                Enquire Now
              </h2>
              <p className="mt-3 text-sm text-[#1E2650]/55">
                Fill in your details and we&apos;ll get back to you with program information.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="eq-name" className="block text-xs font-medium text-[#1E2650]/60 mb-1.5">
                  Full Name
                </label>
                <input
                  id="eq-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-white/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/30 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
                />
              </div>
              <div>
                <label htmlFor="eq-phone" className="block text-xs font-medium text-[#1E2650]/60 mb-1.5">
                  Contact Number
                </label>
                <input
                  id="eq-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-white/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/30 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
                />
              </div>
              <div>
                <label htmlFor="eq-email" className="block text-xs font-medium text-[#1E2650]/60 mb-1.5">
                  Email Address
                </label>
                <input
                  id="eq-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email address"
                  className="w-full rounded-xl border border-[#1E2650]/[0.08] bg-white/60 px-4 py-3 text-sm text-[#1E2650] placeholder:text-[#1E2650]/30 outline-none transition-all duration-300 focus:border-[#D34516]/30 focus:ring-2 focus:ring-[#D34516]/10"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary w-full mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? 'Submitting...' : status === 'success' ? 'Submitted!' : 'Submit Enquiry'}
              </button>

              {status === 'success' && (
                <p className="text-center text-sm text-green-600 font-medium">Thank you! We&apos;ll contact you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-center text-sm text-red-500 font-medium">Something went wrong. Please try again.</p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
