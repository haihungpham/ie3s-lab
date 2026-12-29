"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LogoMark from '@/components/ui/LogoMark';
import { useState } from 'react';

const NAV_LINKS = [
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Projects", href: "/projects" },
  { name: "Publications", href: "/publications" },
  { name: "News", href: "/news" },
  { name: "Courses", href: "/courses" },
  { name: "Positions", href: "/positions" },
  { name: "Portal", href: "/portal" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setIsMobileMenuOpen(false);
  const currentPage = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="IE3S Lab home" onClick={closeMenu}>
          <LogoMark className="size-9 rounded-sm" />
          <span className="text-h3 font-semibold tracking-tight text-brand">I&#8209;E³S Lab</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPage(link.href)}
              className="rounded-md px-2.5 py-2 text-small font-medium text-text-body transition-colors hover:bg-surface-subtle hover:text-brand aria-[current=page]:text-accent-dark aria-[current=page]:underline aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
            >
              {link.name}
            </Link>
          ))}
          <Link href="/get-involved" className="btn-primary ml-2 whitespace-nowrap !min-h-10 !px-4 !py-2">
            Get involved
          </Link>
        </nav>

        <button
          className="-mr-2.5 flex size-11 items-center justify-center text-brand lg:hidden"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={isMobileMenuOpen ? "M18 6 6 18M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border-subtle bg-white px-5 pb-6 pt-2 shadow-lg sm:px-8 lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={currentPage(link.href)}
              className="block border-b border-border-subtle py-3 font-medium text-brand aria-[current=page]:text-accent-dark"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/get-involved" className="btn-primary mt-5 w-full" onClick={closeMenu}>
            Get involved
          </Link>
        </nav>
      )}
    </header>
  );
}
