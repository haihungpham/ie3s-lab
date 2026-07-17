import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/lib/data";

export default async function AboutPage() {
  const site = await getSiteConfig();

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-display text-brand mb-10 tracking-tighter">
            <span className="font-black">Our</span> <span className="text-accent font-black">mission.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
            &ldquo;{site.mission.split(' ').slice(0, 10).join(' ')} <span className="text-accent-dark font-bold">resilient intelligent systems.</span>&rdquo;
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Strategy & Values</h2>
              <div className="prose prose-zinc prose-lg max-w-none text-text-body font-medium leading-relaxed space-y-10 uppercase-titles">
                <p>
                  Established in 2024 at the VinUni Center for Environmental Intelligence, the IE³S Lab was born from a simple yet powerful 
                  realization: the engineering systems of the future must be as intelligent as they are robust.
                </p>
                <p>
                  Our "Living Engineering Sandbox" philosophy treats real-world infrastructure not as static assets, but as dynamic, 
                  breathing organisms that can be sensed, modeled, and optimized in real-time.
                </p>
                <div className="border-l-4 border-accent pl-8 py-2 font-bold text-brand text-3xl tracking-tighter leading-snug">
                  "We build bridge systems between the digital and the physical world."
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/5] bg-zinc-100 border border-border-subtle rounded-md overflow-hidden grayscale hover:grayscale-0 transition-all duration-[2000ms] shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800&auto=format&fit=crop"
                alt="Lab Facilities"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-subtle border-y border-border-subtle">
        <div className="container-technical">
          <div className="text-center mb-24 max-w-2xl mx-auto space-y-6">
            <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">Capability Matrix</h2>
            <h3 className="text-4xl font-display ">Engineering the Future.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "High-Fidelity Modeling", desc: "Digital Twins of energy storage systems using physics-informed machine learning." },
              { title: "Resilient Controls", desc: "AI-driven control strategies for microgrids and urban infrastructure." },
              { title: "Data Intelligence", desc: "Large-scale sensor fusion and real-time telemetry analysis." }
            ].map((cap, i) => (
              <div key={i} className="tech-card p-12 bg-white flex flex-col justify-between h-[360px]">
                 <span className="text-8xl font-black text-zinc-50 mb-10 block group-hover:text-brand transition-colors">0{i+1}</span>
                 <div className="space-y-6">
                    <h4 className="text-2xl font-bold text-brand tracking-tight leading-tight">{cap.title}</h4>
                    <p className="text-text-muted text-base font-medium leading-relaxed">{cap.desc}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-base">
        <div className="container-technical">
          <div className="bg-brand p-16 md:p-32 rounded-lg text-white relative overflow-hidden group">
            <div className="absolute inset-0 opacity-10 grayscale group-hover:scale-105 transition-transform duration-[4000ms] pointer-events-none">
               <Image src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop" alt="Lab Map" fill className="object-cover" />
            </div>
            <div className="relative z-10 space-y-16">
              <h3 className="text-4xl md:text-7xl font-display font-black tracking-tighter leading-none">Find us at VinUni.</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-white/10 pt-16">
                 <div className="space-y-8">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-white/40">Physical Location</h4>
                    <p className="text-2xl font-medium tracking-tight leading-snug">{site.contact.address}</p>
                 </div>
                 <div className="flex flex-col justify-end items-start md:items-end">
                    <Link href={`mailto:${site.contact.email}`} className="text-2xl font-mono font-bold hover:text-white transition-colors mb-12 border-b border-white pb-2">{site.contact.email}</Link>
                    <Link href="/get-involved" className="btn-secondary !bg-white !text-brand !px-12 !py-5">
                       Schedule Sandbox Visit
                    </Link>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
