'use client';

import { motion } from 'framer-motion';
import { SectionHeading, Section, Stagger, StaggerItem } from '../motion';
import { projects, type Difficulty } from '@/lib/data';
import * as Icons from 'lucide-react';
import { Clock, Wrench } from 'lucide-react';

const diffStyles: Record<Difficulty, string> = {
  Beginner: 'border-[#1E2650]/20 bg-white/50 text-[#1E2650]',
  Intermediate: 'border-[#1E2650]/15 bg-white/40 text-[#1E2650]/80',
  Advanced: 'border-[#D34516]/20 bg-[#D34516]/[0.04] text-[#D34516]',
};

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Hands-on Projects"
        title={<>Build <span className="premium-text-gradient">real software</span></>}
        subtitle="Ten production-style projects that turn concepts into engineering muscle."
      />

      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {projects.map((p) => {
          const Icon = (Icons as any)[p.icon] ?? Icons.Package;
          return (
            <StaggerItem key={p.name}>
              <motion.div
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="premium-card group flex h-full flex-col rounded-[20px] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/70 transition-all duration-500 group-hover:border-[#D34516]/20 group-hover:bg-white/80 group-hover:text-[#D34516]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-[11px] font-medium ${diffStyles[p.difficulty]}`}>
                    {p.difficulty}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[#1E2650]">{p.name}</h3>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.skills.map((s) => (
                    <span key={s} className="rounded-md border border-[#1E2650]/[0.06] bg-white/40 px-2.5 py-1 text-[11px] text-[#1E2650]/60">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5">
                  <div className="flex items-center gap-4 text-xs text-[#1E2650]/50">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" /> {p.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Wrench className="h-3.5 w-3.5" />
                      <span className="font-mono">{p.tech.join(' · ')}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
