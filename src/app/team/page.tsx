import Image from "next/image";
import Link from "next/link";
import { getPeople } from "@/lib/data";

export default async function TeamPage() {
  const people = await getPeople();
  const categories = ["Leadership", "Researchers", "Collaborators", "Students", "Alumni"];

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle">
        <div className="container-technical text-center">
           <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter capitalize whitespace-nowrap">The <span className="text-zinc-200 italic font-light font-medium">Collective.</span></h1>
           <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed italic">
             Specialists in <span className="text-brand font-bold underline decoration-brand/20">energy systems</span>, <span className="text-brand font-bold underline decoration-brand/20">digital twins</span>, and <span className="text-brand font-bold underline decoration-brand/20">ai-driven intelligence</span>.
           </p>
        </div>
      </section>

      {categories.map(category => {
        const members = people.filter(p => p.category === category);
        if (members.length === 0) return null;
        
        const isDenseList = ["Collaborators", "Students", "Alumni"].includes(category);
        const isResearchers = category === "Researchers";

        return (
          <section key={category} className="py-24 border-b border-border-subtle last:border-0 overflow-hidden">
            <div className="container-technical">
              <div className="flex items-center gap-4 mb-16">
                 <h2 className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">{category}</h2>
                 <div className="h-px flex-grow bg-border-subtle opacity-30"></div>
              </div>
              
              {!isDenseList ? (
                /* Grid Layout for Leadership & Researchers */
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${isResearchers ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-6`}>
                  {members.map(member => (
                    <Link 
                      href={`/team/${member.slug}`} 
                      key={member.id} 
                      className="tech-card group p-6 hover:bg-surface-subtle transition-all duration-300 relative border-border-subtle/50"
                    >
                      <div className="relative aspect-square overflow-hidden bg-zinc-50 mb-6 grayscale group-hover:grayscale-0 transition-all duration-700 rounded-sm">
                        <Image 
                          src={member.cover_image}
                          alt={member.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-1000"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="flex flex-col gap-1">
                          <h3 className="text-[17px] font-bold text-brand group-hover:underline italic leading-none tracking-tight lowercase">
                            {member.name.toLowerCase()}
                          </h3>
                          {member.affiliation && (
                            <span className="text-[8px] font-mono font-bold text-zinc-300 uppercase tracking-widest truncate">{member.affiliation}</span>
                          )}
                        </div>
                        <p className="text-[10px] font-mono font-black text-zinc-400 uppercase tracking-tighter">
                          {member.role}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                /* Condensed Row List for Others */
                <div className="space-y-1">
                  {members.map(member => (
                    <Link 
                      href={`/team/${member.slug}`} 
                      key={member.id} 
                      className="group flex flex-col md:flex-row items-center justify-between py-4 px-6 border border-transparent hover:border-border-subtle hover:bg-surface-subtle transition-all rounded-sm cursor-pointer grayscale group"
                    >
                      <div className="flex items-center gap-6 flex-grow">
                        <div className="relative w-10 h-10 overflow-hidden bg-zinc-100 rounded-full border border-border-subtle grayscale group-hover:grayscale-0 transition-all">
                          <Image src={member.cover_image} alt={member.name} fill className="object-cover" />
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-8">
                           <h3 className="text-base font-bold text-brand group-hover:underline italic tracking-tight lowercase">{member.name.toLowerCase()}</h3>
                           <span className="text-[10px] font-mono font-black text-zinc-400 uppercase tracking-tighter">{member.role}</span>
                        </div>
                      </div>
                      <div className="mt-2 md:mt-0 flex items-center gap-6">
                        {member.affiliation && (
                          <span className="text-[9px] font-mono font-bold text-zinc-300 uppercase tracking-widest">{member.affiliation}</span>
                        )}
                        <span className="text-[10px] font-mono font-black text-brand opacity-0 group-hover:opacity-100 transition-opacity">Scholarly Profile →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
