'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Youtube, Mail } from 'lucide-react';

const links = [
  { label: 'Course Overview', href: '#hero' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact', href: '#cta' },
];

const socials = [
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Mail, href: '#cta', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="border-t border-[#1E2650]/[0.06] px-5 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* brand */}
          <div className="max-w-sm text-center md:text-left">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <img src="/LW@4x1.png" alt="LinuxWorld" className="h-8 w-auto" />
              <span className="text-lg font-bold text-[#1E2650]">Rust Programming Training</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#1E2650]/45">
              Master memory-safe, high-performance programming from scratch — mentored by Vimal Daga Sir.
            </p>
          </div>

          {/* links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm text-[#1E2650]/55 transition-colors hover:text-[#D34516]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* socials */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                whileHover={{ y: -3, scale: 1.1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1E2650]/[0.06] bg-white/50 text-[#1E2650]/55 transition-all duration-300 hover:border-[#D34516]/20 hover:text-[#D34516]"
              >
                <s.icon className="h-4 w-4" />
              </motion.a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1E2650]/[0.06] pt-6 text-xs text-[#1E2650]/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Rust Programming Training. All rights reserved.</p>
          <p className="font-mono">Built with Rust &middot; Mentored by Vimal Daga Sir</p>
        </div>
      </div>
    </footer>
  );
}
