'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export function SectionDivider({ className }: { className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <div ref={ref} className={`relative mx-auto max-w-[1400px] px-6 py-2 ${className ?? ''}`}>
      <div className="pointer-events-none absolute inset-x-0 -top-8 bottom-0 flex items-center justify-center">
        <div className="h-24 w-[60%] bg-[radial-gradient(ellipse,rgba(211,69,22,0.015),transparent_70%)]" />
      </div>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-px w-full origin-center"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1E2650]/[0.08] to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D34516]/20" />
      </motion.div>
    </div>
  );
}

export function SectionDividerDiamond({ className }: { className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });

  return (
    <div ref={ref} className={`relative mx-auto max-w-[1400px] px-6 py-2 ${className ?? ''}`}>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={inView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-3"
      >
        <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#1E2650]/[0.06]" />
        <div className="relative flex items-center gap-1.5">
          <div className="h-px w-3 bg-[#1E2650]/[0.06]" />
          <div className="h-[5px] w-[5px] rotate-45 border border-[#D34516]/20 bg-[#D34516]/[0.06]" />
          <div className="h-px w-3 bg-[#1E2650]/[0.06]" />
        </div>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#1E2650]/[0.06]" />
      </motion.div>
    </div>
  );
}

export function SectionBlend({ variant = 'down' }: { variant?: 'down' | 'up' | 'both' }) {
  return (
    <div className="pointer-events-none relative h-12 sm:h-20">
      {variant === 'down' && (
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1E2650]/[0.01] to-transparent" />
      )}
      {variant === 'up' && (
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#1E2650]/[0.01] to-transparent" />
      )}
      {variant === 'both' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1E2650]/[0.008] to-transparent" />
          <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#1E2650]/[0.04] to-transparent" />
        </>
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-12 w-[40%] bg-[radial-gradient(ellipse,rgba(211,69,22,0.01),transparent_70%)]" />
      </div>
    </div>
  );
}

export function SectionWave({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div className={`pointer-events-none relative overflow-hidden ${flip ? 'rotate-180' : ''} ${className ?? ''}`}>
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-8 sm:h-12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 24C240 4 480 44 720 24C960 4 1200 44 1440 24V48H0V24Z"
          fill="rgba(30,38,80,0.01)"
        />
        <path
          d="M0 24C240 4 480 44 720 24C960 4 1200 44 1440 24"
          stroke="rgba(30,38,80,0.04)"
          strokeWidth="0.5"
        />
      </svg>
    </div>
  );
}
