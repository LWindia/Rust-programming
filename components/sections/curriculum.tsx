'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading, Section, Reveal } from '../motion';
import { modules, type Difficulty } from '@/lib/data';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const diffStyles: Record<Difficulty, string> = {
  Beginner: 'border-[#1E2650]/15 bg-white/50 text-[#1E2650]',
  Intermediate: 'border-[#1E2650]/10 bg-white/40 text-[#1E2650]/80',
  Advanced: 'border-[#D34516]/20 bg-[#D34516]/[0.04] text-[#D34516]',
};

export function Curriculum() {
  const [open, setOpen] = useState<number | null>(1);

  return (
    <Section id="curriculum" className="py-14 sm:py-[88px]">
      <SectionHeading
        eyebrow="Curriculum"
        title={<>12 Modules. <span className="premium-text-gradient">Zero to Rust.</span></>}
        subtitle="A complete, project-driven journey from your first compiled program to production-grade Rust engineering."
      />

      <div className="mx-auto mt-10 max-w-4xl">
        <div className="relative">
          <div className="absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-[#D34516]/30 via-[#1E2650]/10 to-transparent sm:left-[31px]" />

          <div className="space-y-4">
            {modules.map((m) => {
              const isOpen = open === m.number;
              return (
                <Reveal key={m.number} delay={Math.min(m.number * 0.03, 0.3)}>
                  <div className="relative pl-16 sm:pl-20">
                    <div
                      className={cn(
                        'absolute left-0 top-4 flex h-14 w-14 items-center justify-center rounded-2xl border font-mono text-sm font-bold transition-all duration-500 sm:h-16 sm:w-16 sm:text-base',
                        isOpen
                          ? 'border-[#D34516]/30 bg-white/80 text-[#D34516] shadow-[0_0_30px_-8px_rgba(211,69,22,0.15)]'
                          : 'border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/50',
                      )}
                    >
                      {String(m.number).padStart(2, '0')}
                    </div>

                    <motion.button
                      onClick={() => setOpen(isOpen ? null : m.number)}
                      className={cn(
                        'premium-card w-full rounded-[20px] px-7 py-6 text-left transition-all duration-500',
                        isOpen && 'border-[#D34516]/15',
                      )}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="truncate text-lg font-semibold text-[#1E2650] sm:text-xl">{m.name}</h3>
                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <span className={cn('rounded-full border px-3 py-1 text-[11px] font-medium', diffStyles[m.difficulty])}>{m.difficulty}</span>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/60"
                        >
                          <ChevronDown className="h-5 w-5" />
                        </motion.div>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-6 space-y-5 border-t border-[#1E2650]/[0.06] pt-6">
                              <div className="flex flex-wrap gap-2">
                                {m.topics.map((t) => (
                                  <span key={t} className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2650]/[0.06] bg-white/40 px-3 py-1.5 text-xs text-[#1E2650]/70">
                                    <CheckCircle2 className="h-3 w-3 text-[#D34516]/60" />
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
