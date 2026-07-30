'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Section, Stagger, StaggerItem } from '../motion';
import { whyRust } from '@/lib/data';
import * as Icons from 'lucide-react';

export function WhyRust() {
  return (
    <Section id="why-rust">
      <SectionHeading
        eyebrow="Why Rust"
        title={<>Why learn <span className="premium-text-gradient">Rust?</span></>}
        subtitle="A modern systems language that gives you performance, safety, and fearless concurrency — all at once."
      />

      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
        {whyRust.map((item, index) => {
          const Icon = (Icons as any)[item.icon] ?? Icons.Sparkles;
          return (
            <StaggerItem key={item.title}>
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="premium-card group h-full rounded-[20px] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/70 transition-all duration-500 group-hover:border-[#D34516]/20 group-hover:bg-white/80 group-hover:text-[#D34516]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-[40px] font-bold leading-none text-[#1E2650]/[0.04] transition-all duration-500 group-hover:text-[#1E2650]/[0.08]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-[#1E2650]">{item.title}</h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#1E2650]/55">{item.desc}</p>
              </motion.div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
