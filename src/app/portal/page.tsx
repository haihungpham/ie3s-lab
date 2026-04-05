import Link from "next/link";

export default function PortalPage() {
  return (
    <div className="bg-brand min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full text-center">
        <div className="w-20 h-20 bg-white text-brand flex items-center justify-center font-black text-4xl italic rounded-sm mx-auto mb-12">i</div>
        <h1 className="text-4xl md:text-6xl font-outfit font-extrabold text-white italic mb-8 uppercase tracking-tighter">IE³S PORTAL</h1>
        <div className="h-1 w-24 bg-zinc-700 mx-auto mb-12"></div>
        <p className="text-xl text-zinc-400 font-light leading-relaxed mb-12">
          The next generation of our digital knowledge platform is currently being deployed. 
          The portal will feature advanced digital twin dashboards, real-time analytics, 
          and internal collaboration tools.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-16">
           <div className="bg-zinc-900 p-8 border border-zinc-800 text-left opacity-30 cursor-not-allowed">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest block mb-4">Module 01</span>
              <h3 className="text-white font-bold italic mb-2">DT Dashboards</h3>
              <p className="text-xs text-zinc-600">Coming Soon</p>
           </div>
           <div className="bg-zinc-900 p-8 border border-zinc-800 text-left opacity-30 cursor-not-allowed">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest block mb-4">Module 02</span>
              <h3 className="text-white font-bold italic mb-2">Knowledge Graph</h3>
              <p className="text-xs text-zinc-600">Coming Soon</p>
           </div>
        </div>
        
        <div className="space-y-6">
           <p className="text-xs font-bold uppercase tracking-[0.4em] text-zinc-500">Authorized Personnel Only</p>
           <Link href="/" className="inline-block text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-700 pb-1 hover:text-white transition-colors">
              Return to Public Site
           </Link>
        </div>
      </div>
    </div>
  );
}
