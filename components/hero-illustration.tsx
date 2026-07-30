'use client';

import { motion } from 'framer-motion';
import { Terminal, Cpu, Boxes, GitBranch, Layers, Package, ShieldCheck } from 'lucide-react';

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[580px]">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -inset-12 -z-10 rounded-[4rem] bg-[radial-gradient(circle_at_60%_40%,rgba(211,69,22,0.06),transparent_60%)] blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="premium-card relative overflow-hidden rounded-[28px] p-7 sm:p-9"
      >
        {/* Floating Rust logo */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 -top-2 z-10"
        >
          <RustGear />
        </motion.div>

        {/* Terminal window */}
        <div className="rounded-2xl border border-[#1E2650]/[0.08] bg-[#1E2650] shadow-2xl">
          <div className="flex items-center gap-2 border-b border-white/[0.08] px-5 py-3.5">
            <span className="h-3 w-3 rounded-full bg-[#D34516]/60" />
            <span className="h-3 w-3 rounded-full bg-[#D34516]/40" />
            <span className="h-3 w-3 rounded-full bg-[#D34516]/20" />
            <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-white/40">
              <Terminal className="h-3.5 w-3.5" /> main.rs
            </span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[11px] leading-[1.8] sm:text-xs">
            <code className="text-white/80">
              <span className="text-white/40">{`// ownership in action`}</span>{'\n'}
              <span className="text-[#D34516]">fn</span> <span className="text-white">main</span>() {'{'}
              {'\n  '}
              <span className="text-[#D34516]">let</span> s1 = <span className="text-white/60">String</span>::<span className="text-white">from</span>(<span className="text-[#D34516]/70">&quot;rust&quot;</span>);
              {'\n  '}
              <span className="text-[#D34516]">let</span> s2 = s1; <span className="text-white/30">{`// moved`}</span>
              {'\n  '}
              <span className="text-white/30">{`// println!("{}", s1); // error`}</span>
              {'\n  '}
              <span className="text-white">println!</span>(<span className="text-[#D34516]/70">&quot;{'{'}{'}'}&quot;</span>, s2);
              {'\n}'}
            </code>
          </pre>
        </div>

        {/* Floating concept chips */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <FloatChip icon={<Boxes className="h-4 w-4" />} label="Memory Blocks" delay={0} />
          <FloatChip icon={<Cpu className="h-4 w-4" />} label="Zero-Cost" delay={0.5} />
          <FloatChip icon={<Layers className="h-4 w-4" />} label="Compiler" delay={1} />
          <FloatChip icon={<GitBranch className="h-4 w-4" />} label="Ownership" delay={1.5} />
          <FloatChip icon={<ShieldCheck className="h-4 w-4" />} label="Borrow Checker" delay={2} />
          <FloatChip icon={<Package className="h-4 w-4" />} label="Cargo" delay={2.5} />
        </div>

        {/* Threads visualization */}
        <div className="mt-5 rounded-xl border border-[#1E2650]/[0.06] bg-[#1E2650]/[0.03] p-5">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[#1E2650]/50">
            <span className="flex items-center gap-1.5"><GitBranch className="h-3.5 w-3.5" /> threads</span>
            <span>safe concurrency</span>
          </div>
          <div className="space-y-2.5">
            {[
              { w: '85%', opacity: 1 },
              { w: '60%', opacity: 0.7 },
              { w: '40%', opacity: 0.5 },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                animate={{ width: t.w }}
                transition={{ duration: 1.4, delay: 0.6 + 0.3 * i, ease: [0.22, 1, 0.36, 1] }}
                style={{ opacity: t.opacity }}
                className="h-2 rounded-full bg-gradient-to-r from-[#D34516] to-[#1E2650]"
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function FloatChip({ icon, label, delay }: { icon: React.ReactNode; label: string; delay: number }) {
  return (
    <motion.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, delay, ease: 'easeInOut' }}
      className="flex items-center gap-2 rounded-xl border border-[#1E2650]/[0.06] bg-white/60 px-3 py-2.5 text-xs text-[#1E2650]/70 backdrop-blur-sm"
    >
      <span className="text-[#D34516]">{icon}</span>
      <span className="font-medium">{label}</span>
    </motion.div>
  );
}

function RustGear() {
  return (
    <div className="relative h-14 w-14">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#D34516] to-[#b83a12] shadow-[0_0_40px_-8px_rgba(211,69,22,0.3)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="h-8 w-8 text-white" fill="currentColor">
          <path d="M50 5 L57 18 L72 14 L70 30 L84 34 L74 47 L84 60 L70 64 L72 80 L57 76 L50 89 L43 76 L28 80 L30 64 L16 60 L26 47 L16 34 L30 30 L28 14 L43 18 Z" opacity="0.95" />
          <circle cx="50" cy="47" r="14" fill="#D34516" />
          <circle cx="50" cy="47" r="6" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
