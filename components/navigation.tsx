'use client';

import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Mentor', href: '#mentor' },
  { label: 'FAQ', href: '#faq' },
];

export function Navigation() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setHidden(window.scrollY > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-4 sm:top-6 z-50 flex justify-center px-3 sm:px-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        hidden ? '-translate-y-20 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      } ${mounted ? '' : 'opacity-0 -translate-y-4'}`}
    >
      {/* Desktop nav */}
      <div className="hidden sm:flex items-center gap-1 rounded-full border border-[#1E2650]/[0.08] bg-white/80 px-2 py-2 shadow-[0_4px_24px_-4px_rgba(30,38,80,0.08)] backdrop-blur-2xl">
        <a href="#" className="mr-2 flex h-9 items-center justify-center">
          <img src="/LW@4x1.png" alt="LinuxWorld" className="h-7 w-auto" />
        </a>

        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="rounded-full px-4 py-2 text-[13px] font-medium text-[#1E2650]/70 transition-all duration-200 hover:bg-[#1E2650]/[0.04] hover:text-[#1E2650]"
          >
            {link.label}
          </a>
        ))}

        <a
          href="https://rzp.io/rzp/rust-programming26"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 rounded-full bg-[#D34516] px-5 py-2 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-[#b83a12] hover:shadow-[0_4px_20px_-4px_rgba(211,69,22,0.4)]"
        >
          Register Now
        </a>
      </div>

      {/* Mobile nav */}
      <div className="flex sm:hidden w-full items-center justify-between rounded-2xl border border-[#1E2650]/[0.08] bg-white/85 px-3 py-2 shadow-[0_4px_24px_-4px_rgba(30,38,80,0.08)] backdrop-blur-2xl">
        <a href="#" className="flex h-8 items-center">
          <img src="/LW@4x1.png" alt="LinuxWorld" className="h-6 w-auto" />
        </a>

        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-2.5 py-1.5 text-[11px] font-medium text-[#1E2650]/70 transition-all duration-200 hover:text-[#1E2650]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://rzp.io/rzp/rust-programming26"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-[#D34516] px-3 py-1.5 text-[11px] font-semibold text-white shadow-[0_2px_12px_-2px_rgba(211,69,22,0.3)] transition-all duration-300 hover:bg-[#b83a12]"
        >
          Register
        </a>
      </div>
    </nav>
  );
}
