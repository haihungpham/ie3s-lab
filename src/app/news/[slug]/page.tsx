import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getNews, 
  getPeople,
  getRelatedEntities,
  getProjects
} from "@/lib/data";
import { MDXRemote } from 'next-mdx-remote/rsc';

const mdxComponents = {
  h3: (props: any) => {
    const text = props.children;
    const id = typeof text === 'string' ? text.toLowerCase().replace(/[^a-z0-9]+/g, '-') : undefined;
    return <h3 id={id} className="text-2xl md:text-3xl font-display font-black tracking-tight text-brand mb-8 mt-16 pt-12 border-t border-border-subtle/50 scroll-mt-32" {...props} />;
  },
  p: (props: any) => {
    // Handle our bold blockquote trick if standard paragraph starts with bold text
    const text = props.children;
    if (typeof text === 'string' && text.startsWith('**') && text.includes('**', 2)) {
      const parts = text.split('**');
      if (parts.length >= 3) {
         return (
           <div className="my-8 pl-6 border-l-2 border-accent/30">
             <span className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted block mb-2">{parts[1].replace(':', '')}</span>
             <p className="text-base font-medium leading-[1.8] text-brand">{parts.slice(2).join('**').trim()}</p>
           </div>
         );
      }
    }
    // Also handle nested elements inside paragraph (if MDX parses it as strong + text)
    if (Array.isArray(text) && text[0]?.props?.mdxType === 'strong' && typeof text[1] === 'string') {
         const title = text[0].props.children;
         return (
           <div className="my-8 pl-6 border-l-2 border-accent/30">
             <span className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted block mb-2">{typeof title === 'string' ? title.replace(':', '') : title}</span>
             <p className="text-base font-medium leading-[1.8] text-brand">{text.slice(1).join('').trim()}</p>
           </div>
         );
    }
    return <p className="text-base font-medium leading-[1.8] text-text-body/90 mb-4" {...props} />;
  },
  ul: (props: any) => <ul className="space-y-4 mb-8" {...props} />,
  li: (props: any) => (
    <li className="flex items-start gap-3 my-4">
      <span className="text-accent mt-1.5 opacity-50 text-sm">✦</span>
      <span className="text-base font-medium leading-[1.8] text-text-body/90">{props.children}</span>
    </li>
  ),
  strong: (props: any) => <strong className="font-bold text-brand" {...props} />,
  HighlightBox: ({ title, children }: any) => (
    <div className="my-16 p-10 md:p-14 bg-accent/5 border border-accent/20 rounded-2xl shadow-sm relative overflow-hidden">
       <h5 className="text-2xl md:text-3xl font-display font-bold mb-10 tracking-tight text-accent-dark leading-snug">{title}</h5>
       <ul className="space-y-6 list-none p-0 m-0">
          {children}
       </ul>
    </div>
  ),
  HighlightItem: ({ children }: any) => (
    <li className="flex items-start gap-4 text-base font-medium leading-[1.8] text-accent-dark">
       <span className="text-accent mt-1.5 font-black">✦</span>
       <span>{children}</span>
    </li>
  ),
  Figure: ({ src, alt, label, pulsing }: any) => (
    <div className="my-20">
      <div className="relative aspect-[16/9] bg-zinc-50 rounded-2xl border border-border-subtle overflow-hidden shadow-xl group mb-12">
         <Image src={src} alt={alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
         <div className={`absolute ${pulsing ? 'bottom-6 right-6' : 'top-6 left-6'} bg-white/95 backdrop-blur px-5 py-2.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-accent-dark border border-accent/20 shadow-md flex items-center gap-3`}>
           {pulsing && <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>}
           {label}
         </div>
      </div>
    </div>
  )
};

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await getNews();
  const item = news.find(n => n.slug === slug);

  if (!item) {
    notFound();
  }

  const people = await getPeople();
  const author = people.find(p => p.id === item.authorId);
  const relatedProjectIds = await getRelatedEntities(item.id, 'mentions');
  const allProjects = await getProjects();
  const relatedProjects = allProjects.filter(p => relatedProjectIds.includes(p.id));

  // Extract headers for Navigation Menu
  const headers = item.content
    .split('\n')
    .filter(line => line.startsWith('### '))
    .map(line => {
      const text = line.replace('### ', '').trim();
      return { text, id: text.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
    });

  return (
    <div className="bg-white min-h-screen">
      {/* Article Header - Minimalist & High-Density */}
      <section className="pt-32 pb-20 bg-surface-subtle/50 border-b border-border-subtle">
        <div className="container-technical">
          <div className="max-w-4xl">
            <Link href="/news" className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] text-zinc-400 mb-12 inline-flex items-center gap-2 hover:text-brand transition-colors">
              <span className="text-lg">←</span> Archive / {item.category || 'Research'}
            </Link>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-brand leading-[1.1] mb-12 tracking-tight max-w-5xl">
              {item.title}
            </h1>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            
            {/* Sidebar - Desktop Sticky */}
            <aside className="lg:col-span-3 order-2 lg:order-1">
              <div className="sticky top-32 space-y-16">
                {/* Author Info */}
                {author && (
                  <div className="space-y-6">
                    <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">Lead Researcher</h3>
                    <div className="flex items-center gap-4">
                       <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border-subtle bg-zinc-50 grayscale">
                          <Image src={author.cover_image} alt={author.name} fill className="object-cover" />
                       </div>
                       <div>
                          <p className="text-base font-bold text-brand leading-tight">{author.name}</p>
                          <p className="text-[10px] text-text-muted uppercase font-mono tracking-wider">{author.role}</p>
                       </div>
                    </div>
                  </div>
                )}

                {/* Navigation Menu */}
                {headers.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-6">Outline</h3>
                    <ul className="space-y-3">
                      {headers.map(h => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="text-sm font-medium text-brand hover:text-accent transition-colors block border-l-2 border-transparent hover:border-accent pl-3 -ml-3">{h.text}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Metadata */}
                <div className="space-y-8 pt-8 border-t border-border-subtle/50">
                  <div className="space-y-2">
                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">Dispatch Date</h4>
                    <p className="text-base font-medium text-brand">{new Date(item.date).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">Classifiers</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-surface-subtle border border-border-subtle rounded text-[9px] font-mono font-bold text-text-muted uppercase tracking-widest">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Body */}
            <main className="lg:col-span-9 order-1 lg:order-2 flex justify-center lg:justify-start">
              <div className="w-full">
                {/* Hero Image */}
                <div className="relative aspect-[21/9] bg-zinc-100 overflow-hidden rounded-xl border border-border-subtle shadow-lg mb-24 grayscale hover:grayscale-0 transition-all duration-1000 group">
                   <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-105" priority />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                {/* Dynamic Article Flow */}
                <div className="prose prose-zinc prose-lg max-w-none text-text-body font-medium leading-[1.8] space-y-8 mb-32">
                   <MDXRemote source={item.content} components={mdxComponents} />
                </div>

                {/* Related Projects Section */}
                {relatedProjects.length > 0 && (
                  <div className="pt-24 border-t border-border-subtle">
                    <h3 className="text-[11px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] mb-16">Connected Case Studies</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {relatedProjects.map(project => (
                        <Link href={`/projects/${project.slug}`} key={project.id} className="group bg-surface-subtle/30 p-10 rounded-2xl border border-border-subtle hover:bg-white hover:border-accent hover:shadow-2xl transition-all duration-500">
                          <span className="text-[9px] font-mono font-bold text-text-muted mb-6 block uppercase tracking-widest group-hover:text-accent transition-colors">TECHNICAL PAYLOAD</span>
                          <h4 className="text-2xl font-bold text-brand group-hover:text-accent-dark mb-4 tracking-tight leading-tight">{project.title}</h4>
                          <p className="text-text-muted text-sm font-medium mb-12 leading-relaxed line-clamp-3">{project.summary}</p>
                          <div className="flex items-center justify-between">
                             <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand group-hover:text-accent group-hover:gap-4 transition-all flex items-center">Open Dataset →</span>
                             <div className="w-8 h-8 rounded-full border border-accent/20 flex items-center justify-center text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                             </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </main>
          </div>
        </div>
      </section>
    </div>
  );
}
