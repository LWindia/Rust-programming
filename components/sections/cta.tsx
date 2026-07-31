'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Reveal } from '../motion';
import { ArrowRight, Download } from 'lucide-react';

function CTAVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const onPause = () => {
      if (document.visibilityState === 'visible') {
        userPaused.current = true;
      }
    };
    const onPlay = () => {
      userPaused.current = false;
    };
    video.addEventListener('pause', onPause);
    video.addEventListener('play', onPlay);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userPaused.current) {
            video.play().catch(() => {});
          } else if (!entry.isIntersecting) {
            video.pause();
            userPaused.current = false;
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.removeEventListener('pause', onPause);
      video.removeEventListener('play', onPlay);
    };
  }, []);

  return (
    <div ref={containerRef}>
      <div className="premium-card overflow-hidden rounded-[20px]">
        <video
          ref={videoRef}
          src="https://res.cloudinary.com/dymamigxu/video/upload/v1785484463/WhatsApp_Video_2026-07-30_at_22.22.35_kcu5t0.mp4"
          loop
          playsInline
          controls
          preload="metadata"
          className="w-full aspect-[9/16] object-cover"
        />
      </div>
    </div>
  );
}

export function CTA() {
  return (
    <section id="cta" className="relative px-5 py-14 sm:py-[88px]">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="glass glow-border relative overflow-hidden rounded-[32px] px-6 py-12 sm:px-12 sm:py-16">
            {/* Background glows */}
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(211,69,22,0.08),transparent_60%)]" />
            <div className="pointer-events-none absolute -left-20 top-1/2 -z-10 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.06),transparent_70%)] blur-2xl" />

            <div className="grid items-center gap-10 lg:grid-cols-[1fr_280px]">
              {/* Left — Text content */}
              <div className="text-center lg:text-left">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-3xl font-bold leading-tight tracking-tight text-[#1E2650] sm:text-5xl"
                >
                  Become a Rust Developer with{' '}
                  <span className="premium-text-gradient">Vimal Daga Sir</span>
                </motion.h2>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#1E2650]/60 sm:text-base lg:mx-0 mx-auto">
                  Master one of the world&apos;s most loved programming languages and build safe, fast, and
                  reliable software with practical training designed for real-world development.
                </p>

                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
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

                <div className="mt-4 flex items-center justify-center gap-2 lg:justify-start">
                  <span className="text-sm text-[#1E2650]/40 line-through">₹5,000</span>
                  <span className="text-sm font-semibold text-[#D34516]">₹1,900</span>
                  <span className="text-xs text-[#1E2650]/50">Including taxes</span>
                </div>
              </div>

              {/* Right — Video */}
              <div className="mx-auto w-full max-w-[280px]">
                <CTAVideo />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
