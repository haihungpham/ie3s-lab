import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-surface-subtle border-t border-border-subtle py-20 mt-20">
      <div className="container-technical">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12">
          <div className="col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand text-white flex items-center justify-center font-black text-lg italic rounded-md">i</div>
              <h2 className="text-lg font-bold tracking-tight text-brand">IE³S LAB</h2>
            </Link>
            <p className="text-text-muted text-xs leading-relaxed max-w-sm">
              Integrated engineering for energy & environmental systems. 
              Bridging academic frontier with industrial implementation.
            </p>
            <div className="flex space-x-4 pt-2 grayscale opacity-40">
               <span className="text-[10px] font-mono font-bold tracking-tighter">VINUNI</span>
               <span className="text-[10px] font-mono font-bold tracking-tighter">IPSD</span>
               <span className="text-[10px] font-mono font-bold tracking-tighter">SANDBOX</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-xs font-mono font-black text-text-title uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-3 text-xs text-text-muted">
              <li><Link href="/about" className="hover:text-brand">About the Lab</Link></li>
              <li><Link href="/team" className="hover:text-brand">People</Link></li>
              <li><Link href="/projects" className="hover:text-brand">Projects</Link></li>
              <li><Link href="/news" className="hover:text-brand">News Hub</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xs font-mono font-black text-text-title uppercase tracking-widest mb-6">Education</h3>
            <ul className="space-y-3 text-xs text-text-muted">
              <li><Link href="/courses" className="hover:text-brand">Courses</Link></li>
              <li><Link href="/seminars" className="hover:text-brand">Training</Link></li>
              <li><Link href="/positions" className="hover:text-brand">Openings</Link></li>
              <li><Link href="/resources" className="hover:text-brand">Resources</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono font-black text-text-title uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-3 text-xs text-text-muted">
              <li><Link href="/get-involved" className="hover:text-brand">Collaborate</Link></li>
              <li><Link href="/contact" className="hover:text-brand">Contact</Link></li>
              <li><Link href="/portal" className="text-brand/50 hover:text-brand">Portal</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-text-muted font-mono uppercase tracking-widest">
            © {currentYear} IE³S Laboratory ▪ VinUni Center for Environmental Intelligence
          </p>
          <div className="flex space-x-6 text-[10px] font-mono text-text-muted">
             <Link href="#" className="hover:text-brand transition-colors">Twitter</Link>
             <Link href="#" className="hover:text-brand transition-colors">Github</Link>
             <Link href="#" className="hover:text-brand transition-colors">LinkedIn</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
