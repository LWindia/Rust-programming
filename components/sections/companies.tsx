'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Section, Stagger, StaggerItem } from '../motion';
import { companies } from '@/lib/data';

export function Companies() {
  return (
    <Section id="companies" className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Industry Adoption"
        title={<>Trusted by teams <span className="premium-text-gradient">building the future</span></>}
        subtitle="The world's most respected engineering organizations rely on Rust for performance-critical systems."
      />

      <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.06}>
        {companies.map((c) => (
          <StaggerItem key={c}>
            <motion.div
              whileHover={{ y: -4, scale: 1.03 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group flex h-28 items-center justify-center rounded-2xl border border-[#1E2650]/[0.06] bg-white/50 px-6 transition-all duration-500 hover:border-[#D34516]/20 hover:bg-white/80"
            >
              <span className="select-none text-lg font-bold tracking-tight text-[#1E2650]/30 transition-all duration-500 group-hover:text-[#1E2650]/80 sm:text-xl">
                {c}
              </span>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
