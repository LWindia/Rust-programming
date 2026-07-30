'use client';

import { motion } from 'framer-motion';
import { Reveal } from '../motion';
import { ArrowRight, Download } from 'lucide-react';

export function CTA() {
  return (
    <section id="cta" className="relative px-5 py-14 sm:py-[88px]">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="glass glow-border relative overflow-hidden rounded-[32px] px-6 py-14 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(211,69,22,0.08),transparent_60%)]" />
            <div className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.06),transparent_70%)] blur-2xl" />
            <div className="pointer-events-none absolute -right-20 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.06),transparent_70%)] blur-2xl" />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#1E2650] sm:text-5xl"
            >
              Become a Rust Developer with{' '}
              <span className="premium-text-gradient">Vimal Daga Sir</span>
            </motion.h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#1E2650]/60 sm:text-base">
              Master one of the world&apos;s most loved programming languages and build safe, fast, and
              reliable software with practical training designed for real-world development.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <motion.a
                href="https://rzp.io/rzp/rust-programming26"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary group w-full sm:w-auto"
              >
                Register Now — ₹1,900
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="https://drive.google.com/file/d/1dt9drXYtprVF9BtRBHYM0d3pV-g_cL1R/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-secondary w-full sm:w-auto"
              >
                <Download className="h-4 w-4" />
                Download Brochure
              </motion.a>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-sm text-[#1E2650]/40 line-through">₹5,000</span>
              <span className="text-sm font-semibold text-[#D34516]">₹1,900</span>
              <span className="text-xs text-[#1E2650]/50">Including taxes</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
