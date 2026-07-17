import Link from "next/link";
import { getProjects } from "@/lib/data";
import ProjectGrid from "@/components/projects/ProjectGrid";
import LogoMark from "@/components/ui/LogoMark";

export default async function ProjectsPage() {
  const projects = await getProjects();
  
  return (
    <div className="bg-white min-h-screen">
      {/* Dynamic Work Portfolio Hero */}
      <section className="pt-32 pb-32 border-b border-border-subtle bg-surface-subtle/60 overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical relative z-10 text-center">
          <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">
            Work <span className="text-accent font-black">portfolio.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
            Exploring the interaction between <span className="text-accent-dark font-bold">physical engineering</span> and <span className="text-accent-dark font-bold">digital intelligence</span> in industrial ecosystems.
          </p>
        </div>
      </section>

      {/* Interactive Research Grid */}
      <section className="py-24 bg-white">
        <div className="container-technical">
          <ProjectGrid initialProjects={projects} />
        </div>
      </section>

      {/* Collaboration Call-out - High Density */}
      <section className="py-24 border-t border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="container-technical text-center flex flex-col items-center">
            <div className="inline-flex items-center justify-center w-12 h-12 mb-10">
              <LogoMark className="w-full h-full" />
            </div>
            <h3 className="text-4xl md:text-5xl font-display font-black text-brand mb-8 max-w-2xl tracking-tighter">Ready for an industrial pilot?</h3>
            <p className="text-text-muted text-lg mb-12 max-w-xl font-medium leading-relaxed">Join the I-E³S Sandbox to validate your critical infrastructure with our high-fidelity twin architectures.</p>
            <Link href="/get-involved" className="btn-primary !px-12 !py-5 shadow-2xl shadow-accent/10 accent-glow">
                Inquire about Sandbox Access
            </Link>
        </div>
      </section>
    </div>
  );
}
