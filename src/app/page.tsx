import Image from "next/image";
import Link from "next/link";
import {
  getSiteConfig,
  getProjects,
  getNews,
  getResearchAreas,
  getPartners
} from "@/lib/data";
import PartnerCloud from "@/components/sections/PartnerCloud";
import ProjectCard from "@/components/projects/ProjectCard";

export default async function Home() {
  const site = await getSiteConfig();
  const projects = await getProjects();
  const news = await getNews();
  const areas = await getResearchAreas();

  const featuredProjects = projects.slice(0, 3);
  const latestNews = news.slice(0, 3);
  const partners = await getPartners();

  return (
    <div className="bg-white">
      {/* Typographic-First Hero Section */}
      <section className="pt-32 pb-32 border-b border-border-subtle relative overflow-hidden bg-surface-subtle/50">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#001D3D 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <div className="container-technical relative z-10">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-subtle border border-border-subtle rounded-full text-[10px] font-mono font-bold text-brand mb-10 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>
              I-E³S LAB — INTELLIGENCE FOR COMPLEX SYSTEMS
            </div>
            <h1 className="text-5xl md:text-[92px] font-display font-black text-brand leading-[0.9] mb-10 tracking-tighter">
              Engineering <br />
              <span className="text-zinc-200 italic font-light">Intelligence.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-3xl font-medium leading-relaxed tracking-tight mx-auto">
              Advancing simulation-driven engineering by bridging <span className="text-brand font-bold underline decoration-brand/20">Engineering Fundamentals</span>, <span className="text-brand font-bold underline decoration-brand/20">Multiscale Modeling</span>, and <span className="text-brand font-bold underline decoration-brand/20">Physical AI Digital Twins</span>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-involved" className="btn-primary !px-10 !py-4 text-xs uppercase tracking-widest font-black w-full sm:w-auto">
                Join Our Lab
              </Link>
              <Link href="/projects" className="btn-secondary !px-10 !py-4 text-xs uppercase tracking-widest font-black w-full sm:w-auto">
                Highlight Projects
              </Link>
            </div>
          </div>

          <PartnerCloud partners={partners} />
        </div>
      </section>

      {/* Research Pillars - Bento Grid */}
      <section className="py-24 bg-white border-b border-border-subtle">
        <div className="container-technical">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">RESEARCH PILLARS</h2>
              <h3 className="text-4xl font-display italic">Research Areas</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area, i) => (
              <div key={area.id} className={`bento-card group flex flex-col justify-between h-[320px] bg-white ${i === 0 ? 'md:col-span-1' : ''}`}>
                <div className="space-y-6">
                  <div className="w-12 h-12 flex items-center justify-center border border-border-subtle rounded-md group-hover:bg-brand transition-colors duration-500">
                    <span className="font-mono text-xs font-bold text-brand group-hover:text-white uppercase tracking-tighter">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand mb-3 italic tracking-tight">{area.title}</h4>
                    <p className="text-text-body text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
                <Link href={`/projects?area=${area.id}`} className="text-[10px] font-mono font-bold text-brand uppercase tracking-widest pt-4 border-t border-border-subtle group-hover:translate-x-1 transition-transform">
                  Browse Projects →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects - High-Density Technical Cards */}
      <section className="py-24 bg-surface-subtle/30">
        <div className="container-technical">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">Innovation Hub</h2>
              <h3 className="text-4xl font-display italic">Flagship Projects</h3>
            </div>
            <Link href="/projects" className="btn-secondary !text-[10px] !py-2 !px-4 font-mono uppercase tracking-widest">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action - High Contrast Color Block */}
      <section className="py-32 bg-brand text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <div className="container-technical text-center max-w-3xl mx-auto relative z-10">
          <div className="inline-block p-4 bg-white/10 border border-white/20 rounded-full mb-10">
            <div className="w-12 h-12 bg-white text-brand flex items-center justify-center font-black text-2xl italic rounded-full">i</div>
          </div>
          <h2 className="text-5xl md:text-6xl text-white italic mb-8 font-display tracking-tighter">Ready to pioneer the future of engineering?</h2>
          <p className="text-lg text-zinc-300 mb-12 font-medium leading-relaxed">
            Collaborate with IE³S Lab to build resilient, intelligent systems for the modern world. Join 10+ industry partners in our active sandbox.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/get-involved" className="btn-secondary !bg-white !text-brand !border-white !px-12 !py-5 shadow-2xl transition-transform hover:scale-101 active:scale-95">
              Join the Hub
            </Link>
            <Link href="/contact" className="btn-secondary !bg-white !text-brand !border-white !px-12 !py-5 shadow-2xl transition-transform hover:scale-101 active:scale-95">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
