'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Section, Reveal } from '../motion';
import { X, Check, ArrowRight } from 'lucide-react';

const traditional = [
  'Theory Heavy', 'Few Practical Examples', 'Outdated Content', 'No Real Projects',
];
const modern = [
  'Learn by Building', 'Hands-on Coding', 'Industry Examples', 'Real Projects',
  'Career Guidance', 'Modern Rust',
];

export function Comparison() {
  return (
    <Section id="why-course">
      <SectionHeading
        eyebrow="Why This Course"
        title={<>Traditional learning vs <span className="premium-text-gradient">building with Rust</span></>}
        subtitle="No more passive theory. This program is built around building real software."
      />

      <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-[#1E2650]/[0.06] bg-white/40 p-7">
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#1E2650]/40">
              <X className="h-4 w-4" /> Traditional Learning
            </div>
            <ul className="mt-6 space-y-4">
              {traditional.map((t) => (
                <li key={t} className="flex items-center gap-3 text-[#1E2650]/50">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/40">
                    <X className="h-4 w-4" />
                  </span>
                  <span className="line-through decoration-[#1E2650]/20">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <motion.div
            whileHover={{ y: -4 }}
            className="premium-card glow-border relative h-full overflow-hidden rounded-3xl p-7"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.1),transparent_70%)] blur-2xl" />
            <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#D34516]">
              <Check className="h-4 w-4" /> Learn by Building
            </div>
            <ul className="mt-6 space-y-4">
              {modern.map((m) => (
                <li key={m} className="flex items-center gap-3 text-[#1E2650]/85">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D34516]/30 bg-[#D34516]/10 text-[#D34516]">
                    <Check className="h-4 w-4" />
                  </span>
                  {m}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-1.5 font-mono text-xs text-[#D34516]">
              Modern Rust <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </Section>
  );
}
