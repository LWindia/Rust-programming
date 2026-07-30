'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Section, Stagger, StaggerItem } from '../motion';
import { skills, outcomes, audience, features } from '@/lib/data';
import { CheckCircle2, UserRound } from 'lucide-react';

export function Skills() {
  return (
    <Section id="skills" className="py-10">
      <SectionHeading
        eyebrow="Skill Matrix"
        title={<>Skills you&apos;ll <span className="premium-text-gradient">master</span></>}
      />
      <Stagger className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-3" stagger={0.04}>
        {skills.map((s) => (
          <StaggerItem key={s}>
            <motion.span
              whileHover={{ y: -3, scale: 1.05 }}
              className="inline-flex cursor-default items-center rounded-full border border-[#1E2650]/[0.06] bg-white/50 px-4 py-2 text-sm text-[#1E2650]/75 backdrop-blur transition-all duration-300 hover:border-[#D34516]/30 hover:text-[#1E2650]"
            >
              {s}
            </motion.span>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

export function Outcomes() {
  return (
    <Section id="outcomes">
      <SectionHeading
        eyebrow="Learning Outcomes"
        title={<>What you&apos;ll <span className="premium-text-gradient">walk away with</span></>}
        subtitle="By the end of the program you will be confident building safe, fast, production-grade Rust software."
      />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
        {outcomes.map((o) => (
          <StaggerItem key={o}>
            <motion.div whileHover={{ y: -4 }} className="premium-card flex items-center gap-3 rounded-2xl p-5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D34516]" />
              <span className="text-sm font-medium text-[#1E2650]/85">{o}</span>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

export function Audience() {
  return (
    <Section id="audience" className="py-10">
      <SectionHeading
        eyebrow="Who Should Join"
        title={<>Built for <span className="premium-text-gradient">every level</span></>}
        subtitle="Whether you're starting out or leveling up, this program meets you where you are."
      />
      <Stagger className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" stagger={0.05}>
        {audience.map((a) => (
          <StaggerItem key={a}>
            <motion.div
              whileHover={{ y: -5 }}
              className="premium-card flex h-full flex-col items-center gap-3 rounded-2xl p-5 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D34516]/20 bg-[#D34516]/[0.06] text-[#D34516]">
                <UserRound className="h-5 w-5" />
              </div>
              <span className="text-sm font-medium text-[#1E2650]/80">{a}</span>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="Course Features"
        title={<>A premium <span className="premium-text-gradient">learning experience</span></>}
      />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.05}>
        {features.map((f) => (
          <StaggerItem key={f}>
            <motion.div whileHover={{ y: -5 }} className="premium-card flex items-center gap-3 rounded-2xl p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D34516]/10 text-[#D34516]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-[#1E2650]/85">{f}</span>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
