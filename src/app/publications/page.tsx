import { getPublications } from "@/lib/data";
import PublicationCard from "@/components/publications/PublicationCard";

export default async function PublicationsPage() {
  const publications = await getPublications();
  
  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden">
        <div className="container-technical text-center">
           <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">
             Research <span className="text-zinc-200 italic font-light">publications.</span>
           </h1>
           <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed italic tracking-tight">
             Open-access repository of our <span className="text-brand font-bold underline decoration-brand/20">theoretical breakthroughs</span> and <span className="text-brand font-bold underline decoration-brand/20">industrial implementations</span>.
           </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="flex flex-col gap-8">
            {publications.map(pub => (
              <PublicationCard key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Search/Filter placeholder */}
      <section className="py-12 border-t border-border-subtle bg-surface-subtle">
        <div className="container-technical">
           <p className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-300">
             Indexing 2024 — 2026 Archive ▪ iE³S Repository
           </p>
        </div>
      </section>
    </div>
  );
}
