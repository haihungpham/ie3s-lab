import Link from 'next/link';
import LogoMark from '@/components/ui/LogoMark';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-subtle text-brand py-20 mt-20 relative overflow-hidden border-t border-border-subtle">
      {/* Subtle teal dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="container-technical relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12">
          {/* Brand Block */}
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-8 h-10 flex-shrink-0">
                <LogoMark className="w-full h-full" />
              </div>
              <div>
                <h2 className="text-lg font-black tracking-tight text-brand leading-none">
                  I&#x2011;E<sup className="text-[0.6em] font-black">3</sup>S LAB
                </h2>
                <p className="text-[9px] text-text-muted font-mono tracking-widest leading-none mt-1 font-bold uppercase">
                  VINUNI ▪ CEI ▪ CECS
                </p>
              </div>
            </Link>
            <p className="text-text-muted text-xs leading-relaxed max-w-sm font-medium">
              Integrated engineering for energy &amp; environmental systems.
              Bridging academic frontier with industrial implementation.
            </p>
            <div className="flex space-x-4 pt-2">
              <span className="text-[10px] font-mono font-bold tracking-tighter text-accent-dark/60">VINUNI</span>
              <span className="text-[10px] font-mono font-bold tracking-tighter text-accent-dark/60">CEI</span>
              <span className="text-[10px] font-mono font-bold tracking-tighter text-accent-dark/60">CECS</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-3 text-xs text-text-muted font-medium">
              <li><Link href="/about" className="hover:text-accent transition-colors">About the Lab</Link></li>
              <li><Link href="/team" className="hover:text-accent transition-colors">People</Link></li>
              <li><Link href="/projects" className="hover:text-accent transition-colors">Projects</Link></li>
              <li><Link href="/news" className="hover:text-accent transition-colors">News Hub</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest mb-6">Education</h3>
            <ul className="space-y-3 text-xs text-text-muted font-medium">
              <li><Link href="/courses" className="hover:text-accent transition-colors">Courses</Link></li>
              <li><Link href="/seminars" className="hover:text-accent transition-colors">Training</Link></li>
              <li><Link href="/positions" className="hover:text-accent transition-colors">Openings</Link></li>
              <li><Link href="/resources" className="hover:text-accent transition-colors">Resources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-black text-zinc-400 uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-3 text-xs text-text-muted font-medium">
              <li><Link href="/get-involved" className="hover:text-accent transition-colors">Collaborate</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
              <li><Link href="/portal" className="text-accent hover:text-accent-dark transition-colors font-bold">Portal</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-widest font-bold">
            © {currentYear} I-E³S Laboratory ▪ VinUni Center for Environmental Intelligence
          </p>
          <div className="flex space-x-6 text-[10px] font-mono text-zinc-400 font-bold">
            <Link href="#" className="hover:text-brand transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-brand transition-colors">Github</Link>
            <Link href="#" className="hover:text-brand transition-colors">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
