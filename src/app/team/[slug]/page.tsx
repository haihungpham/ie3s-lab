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
          {person.category === 'Leadership' ? (
            <div className="max-w-5xl mx-auto text-left">
              <Link href="/team?tab=pi" className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-10 inline-block hover:text-brand transition-colors">
                ← Return to Directory
              </Link>
              
              <div className="flex flex-col md:flex-row gap-10">
                {/* Avatar */}
                <div className="relative w-full md:w-[220px] aspect-[3/4] bg-zinc-50 border border-border-subtle/50 rounded-sm overflow-hidden shrink-0">
                  <Image
                    src={person.cover_image}
                    alt={person.name}
                    fill
                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                
                {/* Details */}
                <div className="flex-grow flex flex-col pt-2">
                  <h2 className="text-[28px] font-bold text-brand mb-1">{person.name}</h2>
                  <p className="text-[15px] font-medium text-accent-dark mb-4">{person.role}</p>
                  <p className="text-sm text-zinc-600 mb-6 max-w-md leading-relaxed">
                    {person.affiliation || 'i-E3S Laboratory'}<br />
                    Department of Computer Science & Electrical Engineering
                  </p>
                  
                  {/* Contact Grid */}
                  <div className="grid grid-cols-[70px_1fr] gap-y-3 gap-x-6 text-[13px] font-medium mb-8">
                    <div className="text-zinc-500 font-bold">Email</div>
                    <div className="text-zinc-800">{person.email}</div>
                    
                    <div className="text-zinc-500 font-bold">Office</div>
                    <div className="text-zinc-800">Building E, {person.affiliation || 'University'} Campus</div>
                    
                    <div className="text-zinc-500 font-bold">Phone</div>
                    <div className="text-zinc-800">+84 123 456 789</div>
                    
                    <div className="text-zinc-500 font-bold">Address</div>
                    <div className="text-zinc-800">Hanoi, Vietnam</div>
                  </div>
                  
                  {/* Social Badges */}
                  <div className="flex flex-wrap gap-2.5">
                    <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f4f7fb] text-[#4285f4] border border-[#d2e3fc] rounded-sm text-xs font-bold transition-colors hover:bg-[#e8f0fe]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg> 
                      Google Scholar
                    </a>
                    <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f5fbfa] text-[#a6ce39] border border-[#dcecc1] rounded-sm text-xs font-bold transition-colors hover:bg-[#e9f5d3]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                      ORCID
                    </a>
                    <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#f0f6fa] text-[#0a66c2] border border-[#cfe2f1] rounded-sm text-xs font-bold transition-colors hover:bg-[#e1edf7]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                      LinkedIn
                    </a>
                    <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-50 text-zinc-700 border border-zinc-200 rounded-sm text-xs font-bold transition-colors hover:bg-zinc-100">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="h-px bg-border-subtle/50 my-10" />
              
              {/* EDUCATION */}
              {person.education && (
                <section className="mb-10">
                  <h3 className="text-[11px] font-mono font-bold text-accent-dark uppercase tracking-[0.15em] mb-4">Education</h3>
                  <div className="text-[13px] font-bold text-zinc-800">
                    {person.education}
                  </div>
                </section>
              )}
              
              {/* PROFESSIONAL EXPERIENCE */}
              <section className="mb-10">
                <h3 className="text-[11px] font-mono font-bold text-accent-dark uppercase tracking-[0.15em] mb-6">Professional Experience</h3>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-3 text-[13px]">
                    <div className="text-zinc-500 font-mono mt-0.5">2024.01 – present</div>
                    <div>
                      <div className="font-bold text-zinc-800">{person.role}</div>
                      <div className="text-zinc-500 mt-0.5">{person.affiliation || 'University'}, Department of Electrical Engineering</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-3 text-[13px]">
                    <div className="text-zinc-500 font-mono mt-0.5">2022.09 – 2023.12</div>
                    <div>
                      <div className="font-bold text-zinc-800">Postdoctoral Researcher</div>
                      <div className="text-zinc-500 mt-0.5">Stanford University, Energy Systems Lab</div>
                    </div>
                  </div>
                </div>
              </section>

              {/* BIO / EXPERTISE */}
              <section>
                <h3 className="text-[11px] font-mono font-bold text-accent-dark uppercase tracking-[0.15em] mb-6">Biography</h3>
                <p className="text-sm text-zinc-600 leading-relaxed max-w-4xl">
                  {person.bio}
                </p>
              </section>
            </div>
          ) : (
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
                <h1 className="text-4xl md:text-7xl font-display font-extrabold text-brand mb-6 tracking-tight leading-none text-lowercase">{person.name.toLowerCase()}</h1>
                <div className="flex items-center gap-4 mb-16">
                   <span className="text-xl font-bold text-zinc-400 tracking-tighter">{person.role.toLowerCase()}</span>
                </div>
                
                <div className="space-y-12 max-w-2xl">
                  <div>
                    <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-6">Expertise & Biography</h3>
                    <p className="text-text-body text-lg font-medium leading-relaxed ">
                      {person.bio}
                    </p>
                  </div>
                  
                  {person.education && (
                    <div className="border-t border-border-subtle pt-10">
                      <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Education</h3>
                      <div className="text-sm font-bold text-zinc-800">
                        {person.education}
                      </div>
                    </div>
                  )}
                  <div className={`grid grid-cols-1 sm:grid-cols-2 ${person.collaborator_type ? 'md:grid-cols-3' : ''} gap-10 border-t border-border-subtle pt-10`}>
                     <div>
                        <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Contact Info</h4>
                        <p className="text-sm font-bold text-brand font-mono">{person.email}</p>
                     </div>
                     <div>
                        <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Classification</h4>
                        <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.category}</p>
                     </div>
                     {person.collaborator_type && (
                       <div>
                          <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300 mb-4">Collaborator Type</h4>
                          <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.collaborator_type}</p>
                       </div>
                     )}
                  </div>
                </div>
              </div>
            </div>
          )}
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
                   <h4 className="text-2xl font-bold text-brand group-hover:underline mb-2 tracking-tight">{project.title}</h4>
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
