import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getNews, 
  getRelatedEntities,
  getProjects
} from "@/lib/data";

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await getNews();
  const item = news.find(n => n.slug === slug);

  if (!item) {
    notFound();
  }

  const relatedProjectIds = await getRelatedEntities(item.id, 'mentions');
  const allProjects = await getProjects();
  const relatedProjects = allProjects.filter(p => relatedProjectIds.includes(p.id));

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle">
        <div className="container-technical">
          <div className="max-w-4xl mx-auto">
            <Link href="/news" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-12 inline-block hover:text-brand">
              ← Archive
            </Link>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 block">{new Date(item.date).toLocaleDateString('en-US', { dateStyle: 'full' })}</span>
              <span className="w-1 h-1 bg-zinc-200 rounded-full"></span>
              <span className="text-[10px] font-mono font-bold text-brand uppercase tracking-widest leading-none">Intelligence.</span>
            </div>
            
            <h1 className="text-4xl md:text-7xl font-display font-black text-brand italic leading-[1.1] mb-12 tracking-tighter uppercase">{item.title}</h1>
            
            <div className="relative aspect-video bg-zinc-100 overflow-hidden rounded-md border border-border-subtle shadow-2xl mb-16 grayscale">
               <Image src={item.image} alt={item.title} fill className="object-cover" priority />
            </div>

            <div className="prose prose-zinc prose-lg max-w-none text-text-body font-medium leading-relaxed mb-24 space-y-12">
               {item.content.split('\n\n').map((para, i) => (
                 <p key={i}>{para}</p>
               ))}
            </div>
            
            {relatedProjects.length > 0 && (
              <div className="bg-surface-subtle p-12 border border-border-subtle rounded-lg">
                <h3 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-[0.4em] mb-12">Subject Matter Linking</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedProjects.map(project => (
                    <Link href={`/projects/${project.slug}`} key={project.id} className="group bg-white p-8 border border-border-subtle tech-card shadow-sm">
                      <span className="text-[9px] font-mono font-bold text-zinc-200 mb-4 block">PROJECT ARCHIVE</span>
                      <h4 className="text-xl font-bold text-brand group-hover:underline mb-2 italic tracking-tight">{project.title}</h4>
                      <p className="text-text-muted text-xs font-medium mb-8 leading-relaxed line-clamp-2">{project.summary}</p>
                      <span className="text-[9px] font-mono font-black uppercase tracking-widest text-brand group-hover:gap-4 transition-all flex items-center">Open Technical Documentation →</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
