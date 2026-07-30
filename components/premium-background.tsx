'use client';

import { motion } from 'framer-motion';

export function PremiumBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base warm cream */}
      <div className="absolute inset-0 bg-[#F9F5F1]" />

      {/* Dotted technical grid — subtle */}
      <div className="absolute inset-0 opacity-[0.4]" style={{
        backgroundImage: `radial-gradient(rgba(30,38,80,0.04) 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
      }} />

      {/* Larger structural grid */}
      <div className="absolute inset-0 opacity-[0.3]" style={{
        backgroundImage: `
          linear-gradient(to right, rgba(30,38,80,0.02) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(30,38,80,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '140px 140px',
      }} />

      {/* Soft radial light gradients — warm tones */}
      <div className="absolute left-1/2 top-0 h-[700px] w-[1600px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgba(211,69,22,0.03),transparent_55%)]" />
      <div className="absolute left-0 top-[45%] h-[500px] w-[600px] bg-[radial-gradient(circle,rgba(30,38,80,0.02),transparent_60%)]" />
      <div className="absolute right-0 top-[30%] h-[400px] w-[400px] bg-[radial-gradient(circle,rgba(211,69,22,0.015),transparent_60%)]" />

      {/* Large animated blurred orbs */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-[18%] -top-[8%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.04),transparent_55%)] blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute -right-[12%] top-[22%] h-[650px] w-[650px] rounded-full bg-[radial-gradient(circle,rgba(30,38,80,0.03),transparent_55%)] blur-3xl"
      />
      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        className="absolute -bottom-[8%] left-[25%] h-[550px] w-[550px] rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.025),transparent_55%)] blur-3xl"
      />

      {/* Mesh gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(211,69,22,0.02),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(30,38,80,0.015),transparent_45%)]" />

      {/* Noise texture */}
      <div className="absolute inset-0 opacity-[0.012]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
      }} />

      {/* Corner highlights */}
      <div className="absolute left-0 top-0 h-[300px] w-[300px] bg-[radial-gradient(circle_at_0%_0%,rgba(211,69,22,0.025),transparent_55%)]" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] bg-[radial-gradient(circle_at_100%_100%,rgba(30,38,80,0.015),transparent_55%)]" />

      {/* Floating geometric shapes */}
      <FloatingShapes />
    </div>
  );
}

function FloatingShapes() {
  return (
    <>
      <motion.div
        animate={{ y: [0, -18, 0], rotate: [45, 52, 45], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[10%] top-[22%] h-14 w-14 rounded-sm border border-[#D34516]/[0.06]"
      />
      <motion.div
        animate={{ y: [0, 14, 0], opacity: [0.02, 0.05, 0.02] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute right-[8%] top-[32%] h-20 w-20 rounded-full border border-[#1E2650]/[0.04]"
      />
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 12, 0], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute left-[6%] top-[58%] h-7 w-7 rounded-[3px] border border-[#1E2650]/[0.04]"
      />
      <motion.div
        animate={{ rotate: [0, 90, 0], opacity: [0.03, 0.05, 0.03] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute left-[78%] top-[14%]"
      >
        <div className="relative h-9 w-9">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#D34516]/[0.05]" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[#D34516]/[0.05]" />
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -7, 0], scale: [1, 1.04, 1], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute left-[42%] top-[78%] h-16 w-16 rounded-full border border-dashed border-[#1E2650]/[0.03]"
      />
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        className="absolute left-[88%] top-[50%] flex h-12 w-12 items-center justify-center rounded-full border border-[#D34516]/[0.04]"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-[#D34516]/[0.08]" />
      </motion.div>
    </>
  );
}
