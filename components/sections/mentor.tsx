'use client';

import { motion } from 'framer-motion';
import { Reveal, SectionHeading, Section } from '../motion';
import { Award, Cloud, Cpu, Network, Boxes } from 'lucide-react';

function TerminalIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

const expertise = [
  { label: 'Cloud & AI Mentor', icon: Award },
  { label: 'Linux Expert', icon: TerminalIcon },
  { label: 'Docker', icon: Boxes },
  { label: 'Kubernetes', icon: Boxes },
  { label: 'DevOps', icon: Cpu },
  { label: 'Cloud Computing', icon: Cloud },
  { label: 'OpenShift', icon: Network },
  { label: 'AI Infrastructure', icon: Cpu },
];

export function Mentor() {
  return (
    <Section id="mentor">
      <SectionHeading
        eyebrow="Your Mentor"
        title={<>Learn from <span className="premium-text-gradient">Vimal Daga Sir</span></>}
        subtitle="An industry expert who has trained thousands of learners through practical, hands-on sessions."
      />

      <div className="mx-auto mt-10 max-w-5xl">
        <Reveal>
          <div className="premium-card relative overflow-hidden rounded-[28px] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(211,69,22,0.1),transparent_70%)] blur-2xl" />

            <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
              <div className="mx-auto">
                <div className="relative h-48 w-48 sm:h-56 sm:w-56">
                  {/* Outer soft glow ring */}
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-b from-[#D34516]/[0.08] to-transparent blur-md" />
                  {/* Circle background — light gradient fill */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#D34516]/[0.08] to-[#D34516]/[0.02] border border-[#D34516]/10 shadow-[0_8px_40px_-8px_rgba(211,69,22,0.12)]" />
                  {/* Image — larger and coming out from top */}
                  <div className="absolute inset-0 rounded-full overflow-visible">
                    <img
                      src="/fxgfd.png"
                      alt="Vimal Daga Sir"
                      className="absolute inset-x-0 bottom-0 mx-auto h-[130%] w-[95%] object-cover object-top"
                    />
                  </div>
                  {/* Fade at the bottom of circle */}
                  <div className="absolute inset-x-0 bottom-0 h-[30%] rounded-b-full bg-gradient-to-t from-[#f3ebe5] to-transparent" />
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D34516]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#D34516] shadow-[0_4px_16px_-4px_rgba(211,69,22,0.2)]"
                  >
                    Industry Expert
                  </motion.div>
                </div>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-[#1E2650] sm:text-3xl">Vimal Daga Sir</h3>
                <p className="mt-1 font-mono text-sm text-[#D34516]">Cloud & AI Mentor · DevOps · Systems</p>
                <p className="mt-4 text-sm leading-relaxed text-[#1E2650]/60 sm:text-base">
                  Vimal Daga Sir is a renowned industry expert and mentor who has trained thousands of
                  learners through practical, project-driven sessions. With deep expertise across cloud
                  computing, DevOps, containers, and AI infrastructure, he brings real-world engineering
                  rigor into every classroom.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
                  {expertise.map((e) => (
                    <span
                      key={e.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1E2650]/[0.06] bg-white/50 px-3 py-1.5 text-xs text-[#1E2650]/70"
                    >
                      <e.icon className="h-3.5 w-3.5 text-[#D34516]" />
                      {e.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#1E2650]/[0.06] bg-white/40 p-4 text-center">
                <div className="text-xl font-bold text-[#1E2650] sm:text-2xl">10 Lakh+</div>
                <div className="mt-1 text-xs text-[#1E2650]/50">Students Mentored</div>
              </div>
              <div className="rounded-2xl border border-[#1E2650]/[0.06] bg-white/40 p-4 text-center">
                <div className="text-xl font-bold text-[#1E2650] sm:text-2xl">23+ Years</div>
                <div className="mt-1 text-xs text-[#1E2650]/50">Industry Experience</div>
              </div>
              <div className="rounded-2xl border border-[#1E2650]/[0.06] bg-white/40 p-4 text-center">
                <div className="text-xl font-bold text-[#1E2650] sm:text-2xl">153+</div>
                <div className="mt-1 text-xs text-[#1E2650]/50">Tools & Technology</div>
              </div>
              <div className="rounded-2xl border border-[#1E2650]/[0.06] bg-white/40 p-4 text-center">
                <div className="text-xl font-bold text-[#1E2650] sm:text-2xl">4.9/5</div>
                <div className="mt-1 text-xs text-[#1E2650]/50">Student Rating</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
