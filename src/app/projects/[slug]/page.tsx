import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getProjects, 
  getPeopleForProject,
  getNewsForProject
} from "@/lib/data";

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  const team = await getPeopleForProject(project.id);
  const relatedNews = await getNewsForProject(project.id);

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle">
        <div className="container-technical">
          <div className="max-w-4xl">
            <Link href="/projects" className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 mb-12 inline-block hover:text-brand transition-colors">
              ← Return to Archive
            </Link>
            <div className="flex flex-wrap gap-4 items-center mb-8">
               <span className="tech-tag bg-brand text-white border-brand">{project.status.toLowerCase()}</span>
               <span className="text-[10px] font-mono font-bold text-text-muted tracking-widest">active since {project.year}</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-display font-extrabold italic text-brand mb-8 tracking-tighter leading-none">{project.title.toLowerCase()}</h1>
            <p className="text-lg md:text-2xl text-text-body font-medium leading-relaxed italic max-w-3xl">
               {project.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-8 space-y-16">
               <div className="relative aspect-video border border-border-subtle rounded-md overflow-hidden bg-zinc-100 grayscale hover:grayscale-0 transition-all duration-1000 shadow-xl">
                 <Image src={project.image} alt={project.title} fill className="object-cover" priority />
               </div>
               
               <div className="prose prose-zinc prose-lg max-w-none text-text-body font-medium leading-relaxed space-y-10">
                  <h3 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-[0.4em] mb-8">Technical Narrative</h3>
                  <div className="space-y-6">
                    {project.description.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  
                  <div className="pt-16 border-t border-border-subtle">
                    <h4 className="text-xs font-mono font-black text-zinc-300 uppercase tracking-[0.4em] mb-12">Consortium & Partners</h4>
                    <div className="flex flex-wrap gap-12 items-center opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700">
                      {project.partners.map(p => (
                        <span key={p} className="text-2xl font-mono font-black italic tracking-tighter text-brand">{p}</span>
                      ))}
                    </div>
                  </div>
               </div>
            </div>
            
            <aside className="lg:col-span-4 space-y-16">
              {/* Sidebar Team */}
              <div className="bg-surface-subtle p-8 rounded-lg border border-border-subtle">
                <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-10">Sandbox Team</h3>
                <div className="space-y-10">
                  {team.map(member => (
                    <Link href={`/team/${member.slug}`} key={member.id} className="flex items-center gap-5 group">
                      <div className="relative w-12 h-12 overflow-hidden bg-zinc-100 rounded-md border border-border-subtle grayscale group-hover:grayscale-0 transition-all">
                        <Image src={member.cover_image} alt={member.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-brand group-hover:underline leading-none mb-2 italic">{member.name}</h4>
                        <p className="text-[9px] font-mono uppercase font-bold text-zinc-400 tracking-widest">{member.role}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              
              {/* Metadata Sidebar */}
              {relatedNews.length > 0 && (
                <div className="p-8">
                  <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-10">Intelligence Alerts</h3>
                  <div className="space-y-12">
                    {relatedNews.map(item => (
                      <Link href={`/news/${item.slug}`} key={item.id} className="block group">
                        <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest block mb-3 italic">{new Date(item.date).toLocaleDateString()}</span>
                        <h4 className="text-sm font-bold text-brand leading-snug group-hover:underline italic tracking-tight">{item.title}</h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="p-10 bg-brand text-white rounded-lg space-y-8">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest opacity-50">Technical Inquiries</h3>
                  <p className="text-sm leading-relaxed font-medium">Interested in the dataset or methodology used in this project?</p>
                  <Link href="/get-involved" className="btn-secondary !bg-white !text-brand w-full !text-[10px] !py-3">Request Sandbox Access</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
