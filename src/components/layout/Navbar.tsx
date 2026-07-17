"use client";

import Link from 'next/link';
import LogoMark from '@/components/ui/LogoMark';
import { useState } from 'react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Projects", href: "/projects" },
    { name: "Publications", href: "/publications" },
    { name: "News", href: "/news" },
    { name: "Courses", href: "/courses" },
    { name: "Positions", href: "/positions" },
  ];

  return (
    <div className="sticky top-0 z-50">
      {/* Top Utility Bar — dark navy brand background */}
      <div className="bg-brand border-b border-white/10 py-2">
        <div className="container-technical flex items-center justify-between">
          <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] hidden sm:inline-block">
            VinUni · Center for Environmental Intelligence
          </span>
          <div className="flex items-center space-x-7">
            <Link href="/virtual-lab" className="text-[12px] font-medium tracking-widest text-white/40 hover:text-accent transition-colors">
              Virtual Lab
            </Link>
            <Link href="/portal" className="text-[12px] font-medium tracking-widest text-white/40 hover:text-accent transition-colors">
              Portal
            </Link>
            <Link href="/get-involved" className="text-[12px] font-bold tracking-widest text-accent hover:text-accent-light transition-colors">
              Connect ↗
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation — white background with subtle border */}
      <nav className="glass-nav py-3 relative">
        <div className="container-technical flex items-center justify-between">

          {/* Logo: mark + wordmark */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="IE3S Lab Home" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-8 h-10 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
              <LogoMark className="w-full h-full" />
            </div>
            <div>
              <p className="text-[15px] font-black tracking-tight leading-none text-brand">
                I&#8209;E<sup className="text-[0.55em] font-black align-super">3</sup>S LAB
              </p>
              <p className="text-[8.5px] text-text-muted font-mono tracking-[0.18em] leading-none mt-[5px] font-semibold uppercase">
                VINUNI ▪ CEI ▪ CECS
              </p>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[15px] font-medium text-text-body hover:text-accent transition-colors tracking-tight"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/get-involved"
              className="btn-primary !px-5 !py-2 text-[13px] accent-glow"
            >
              Get Involved
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2 text-text-muted hover:text-accent transition-colors"
            aria-label="Open menu"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white border-b border-border-subtle shadow-xl lg:hidden flex flex-col py-4 px-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-base font-bold text-brand hover:text-accent transition-colors py-2 border-b border-border-subtle/50"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/get-involved"
                className="btn-primary w-full text-center py-3"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Involved
              </Link>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
