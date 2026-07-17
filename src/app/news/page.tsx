import { getNews, getPeople } from "@/lib/data";
import NewsList from "@/components/news/NewsList";

export default async function NewsPage() {
  const news = await getNews();
  const people = await getPeople();
  
  return (
    <div className="bg-surface-base min-h-screen">
      {/* Centered Hero - Simplified for Banding */}
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical text-center relative z-10">
           <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">
             Research <span className="text-accent font-black">log.</span>
           </h1>
           <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
             Automated chronicle of <span className="text-accent-dark font-bold">laboratory breakthroughs</span>, academic achievements, and industrial milestones.
           </p>
        </div>
      </section>

      {/* High-Density News Ledger */}
      <section className="py-24 bg-surface-base">
        <div className="container-technical">
           <NewsList items={news} authors={people} />
        </div>
      </section>

      {/* Persistence Note */}
      <section className="py-12 border-t border-border-subtle bg-surface-subtle">
        <div className="container-technical text-center">
           <p className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-zinc-300">
             Indexing 2024 — 2026 Archive ▪ VinUni iE³S Repository
           </p>
        </div>
      </section>
    </div>
  );
}
