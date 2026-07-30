'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles, Terminal } from 'lucide-react';
import { HeroIllustration } from '../hero-illustration';
import { Reveal, Counter } from '../motion';
import { floatingStats } from '@/lib/data';

export function Hero() {
  return (
    <header className="relative overflow-hidden px-6 pb-16 pt-28 sm:pt-36">
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg radial-fade" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[700px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(211,69,22,0.03),transparent_60%)] blur-3xl" />

      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#D34516]/15 bg-[#D34516]/[0.04] px-5 py-2 text-[12px] font-medium text-[#D34516] backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-[#D34516]" />
                Mentored by Vimal Daga Sir
              </span>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-[#1E2650] sm:text-7xl lg:text-[80px]">
                Rust Programming
                <br />
                <span className="premium-text-gradient">Training</span>
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 text-xl font-medium text-[#1E2650]/80 sm:text-2xl leading-relaxed">
                Master Memory-Safe, High-Performance Programming from Scratch
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="mx-auto mt-6 max-w-xl text-base leading-[1.8] text-[#1E2650]/55 lg:mx-0">
                Learn one of the fastest growing programming languages used for operating systems,
                cloud infrastructure, embedded systems, blockchain, backend services, and
                performance-critical applications.
              </p>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
                <motion.a
                  href="https://rzp.io/rzp/rust-programming26"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary group w-full sm:w-auto"
                >
                  Register Now — ₹1,900
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.a>
                <motion.a
                  href="https://drive.google.com/file/d/1dt9drXYtprVF9BtRBHYM0d3pV-g_cL1R/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <Download className="h-4 w-4" />
                  Download Brochure
                </motion.a>
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 lg:justify-start">
                <span className="text-sm text-[#1E2650]/40 line-through">₹5,000</span>
                <span className="text-sm font-semibold text-[#D34516]">₹1,900</span>
                <span className="text-xs text-[#1E2650]/50">Including taxes</span>
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#1E2650]/50 lg:justify-start">
                <span className="flex items-center gap-2"><Terminal className="h-4 w-4 text-[#D34516]/60" /> 12 Hours Program</span>
                <span className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-[#D34516]/60" /> 8 & 9 August 2026</span>
                <span className="flex items-center gap-2"><Terminal className="h-4 w-4 text-[#D34516]/60" /> 6 Hrs/Day</span>
              </div>
            </Reveal>
          </div>

          {/* Right illustration */}
          <div className="relative">
            <HeroIllustration />
          </div>
        </div>

        {/* Floating statistics */}
        <div className="mt-16">
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {floatingStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="premium-card rounded-2xl p-5 text-center transition-all duration-500"
                >
                  <div className="text-2xl font-bold text-[#1E2650] sm:text-3xl">
                    <Counter value={s.value} />
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.15em] text-[#1E2650]/45">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
}
