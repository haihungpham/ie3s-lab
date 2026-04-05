import Link from 'next/link';

export default function Navbar() {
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
      {/* Top Utility Bar */}
      <div className="bg-white border-b border-zinc-100 py-2.5">
        <div className="container-technical flex items-center justify-between">
          <div>
             <span className="text-[10.5px] font-bold text-zinc-400 uppercase tracking-[0.2em] hidden sm:inline-block">
                vinuni center for environmental intelligence
             </span>
          </div>
          <div className="flex items-center space-x-7">
             <Link href="/virtual-lab" className="text-[11.5px] font-medium tracking-widest text-zinc-400 hover:text-brand transition">Virtual Lab</Link>
             <Link href="/portal" className="text-[11.5px] font-medium tracking-widest text-zinc-400 hover:text-brand transition">Portal</Link>
             <Link href="/get-involved" className="text-[11.5px] font-medium tracking-widest text-brand hover:underline transition">Connect</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="glass-nav py-3.5">
        <div className="container-technical flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3.5">
            <div className="w-9 h-9 bg-brand text-white flex items-center justify-center font-black text-lg italic rounded-md">i</div>
            <div>
              <h1 className="text-base font-bold tracking-tight leading-none text-brand">IE³S LAB</h1>
              <p className="text-[9px] text-zinc-400 font-mono tracking-widest leading-none mt-1 font-bold">
                VINUNI ▪ IPSD ▪ Sandbox
              </p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[14px] font-medium text-text-body hover:text-brand transition-colors tracking-tight"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/get-involved" className="btn-primary !px-5 !py-2 text-[13px]">
              Get Involved
            </Link>
          </div>

          {/* Mobile Menu Toggle - Simplified for Static Design */}
          <button className="lg:hidden p-2 text-zinc-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </nav>
    </div>
  );
}
