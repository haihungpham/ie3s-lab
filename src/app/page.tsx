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
      <section className="pt-32 pb-32 border-b border-border-subtle relative overflow-hidden bg-surface-subtle/60">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        {/* Radial teal glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at center top, #40BA8D10 0%, transparent 70%)' }}></div>
        <div className="container-technical relative z-10">
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-muted border border-accent/20 rounded-full text-[10px] font-mono font-bold text-accent-dark mb-10 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              I-E³S LAB — INTELLIGENCE FOR COMPLEX SYSTEMS
            </div>
            <h1 className="text-5xl md:text-[92px] font-display font-black text-brand leading-[0.9] mb-10 tracking-tighter">
              Engineering <br />
              <span className="text-accent font-black">Intelligence.</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted mb-12 max-w-3xl font-medium leading-relaxed tracking-tight mx-auto">
              Advancing simulation-driven engineering by bridging <span className="text-accent-dark font-bold">Engineering Fundamentals</span>, <span className="text-accent-dark font-bold">Multiscale Modeling</span>, and <span className="text-accent-dark font-bold">Physical AI Digital Twins</span>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/get-involved" className="btn-primary !px-10 !py-4 text-xs uppercase tracking-widest font-black w-full sm:w-auto accent-glow">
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
              <h3 className="text-4xl font-display ">Research Areas</h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {areas.map((area, i) => (
              <div key={area.id} className={`bento-card group flex flex-col justify-between h-[320px] bg-white ${i === 0 ? 'md:col-span-1' : ''}`}>
                <div className="space-y-6">
                  <div className="w-12 h-12 flex items-center justify-center border border-accent/30 rounded-md bg-accent-muted group-hover:bg-accent transition-colors duration-300">
                    <span className="font-mono text-xs font-bold text-accent-dark group-hover:text-white uppercase tracking-tighter">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-brand mb-3 tracking-tight">{area.title}</h4>
                    <p className="text-text-body text-sm leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
                <Link href={`/projects?area=${area.id}`} className="text-[10px] font-mono font-bold text-accent-dark uppercase tracking-widest pt-4 border-t border-border-subtle group-hover:translate-x-1 transition-transform">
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
              <h3 className="text-4xl font-display ">Flagship Projects</h3>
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

      {/* Final Call to Action - Navy + Teal Accent Block */}
      <section className="py-32 bg-brand text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        {/* Teal glow from bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at center bottom, #40BA8D18 0%, transparent 70%)' }}></div>
        <div className="container-technical text-center max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full mb-10">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">I-E³S LAB — Open Positions & Collaborations</span>
          </div>
          <h2 className="text-5xl md:text-6xl text-white font-black mb-8 font-display tracking-tighter">Ready to pioneer the future of engineering?</h2>
          <p className="text-lg text-white/50 mb-12 font-medium leading-relaxed">
            Collaborate with I-E³S Lab to build resilient, intelligent systems for the modern world. Join 10+ industry partners in our active sandbox.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/get-involved" className="btn-primary !bg-accent !border-accent !text-white !px-12 !py-5 shadow-2xl accent-glow transition-transform hover:scale-[1.01] active:scale-95">
              Join the Hub
            </Link>
            <Link href="/connect" className="btn-secondary !bg-white/5 !text-white !border-white/20 hover:!bg-white/10 !px-12 !py-5 transition-transform hover:scale-[1.01] active:scale-95">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
