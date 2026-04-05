import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getPeople, 
  getProjectsForPerson,
} from "@/lib/data";

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const people = await getPeople();
  const person = people.find(p => p.slug === slug);

  if (!person) {
    notFound();
  }

  const projects = await getProjectsForPerson(person.id);

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle overflow-hidden">
        <div className="container-technical">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4 lg:col-span-4 relative aspect-[4/5] bg-zinc-100 border border-border-subtle rounded-md overflow-hidden">
              <Image 
                src={person.cover_image}
                alt={person.name}
                fill
                className="object-cover grayscale"
                priority
              />
            </div>
            
            <div className="md:col-span-8 lg:col-span-8">
              <Link href="/team" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-10 inline-block hover:text-brand transition-colors">
                ← Return to Directory
              </Link>
              <h1 className="text-4xl md:text-7xl font-display font-extrabold italic text-brand mb-6 tracking-tight leading-none text-lowercase">{person.name.toLowerCase()}</h1>
              <div className="flex items-center gap-4 mb-16">
                 <span className="text-xl font-bold text-zinc-400 tracking-tighter">{person.role.toLowerCase()}</span>
              </div>
              
              <div className="space-y-12 max-w-2xl">
                <div>
                  <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-6">Expertise & Biography</h3>
                  <p className="text-text-body text-lg font-medium leading-relaxed italic">
                    {person.bio}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-border-subtle pt-10">
                   <div>
                      <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Contact Info</h4>
                      <p className="text-sm font-bold text-brand font-mono">{person.email}</p>
                   </div>
                   <div>
                      <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Classification</h4>
                      <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.category}</p>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Linked Projects */}
      {projects.length > 0 && (
        <section className="py-24 bg-surface-subtle">
          <div className="container-technical">
            <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-12">Related Contributions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map(project => (
                <Link href={`/projects/${project.slug}`} key={project.id} className="tech-card p-10 group hover:shadow-lg transition-all bg-white">
                   <span className="text-[9px] font-mono font-bold text-zinc-300 mb-4 block">PROJECT #{project.id}</span>
                   <h4 className="text-2xl font-bold text-brand group-hover:underline mb-2 italic tracking-tight">{project.title}</h4>
                   <p className="text-text-muted text-sm font-medium mb-8 leading-relaxed line-clamp-2">{project.summary}</p>
                   <span className="text-[10px] font-mono font-black uppercase tracking-widest text-brand group-hover:gap-4 flex items-center transition-all">Details →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
