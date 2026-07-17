import { Suspense } from "react";
import { getPeople, getPartners, getProjectsForPerson } from "@/lib/data";
import TeamTabs from "@/components/team/TeamTabs";

export default async function TeamPage() {
  const people = await getPeople();
  const partners = await getPartners();

  // Attach participated projects dynamically to each person
  const peopleWithProjects = await Promise.all(
    people.map(async (person) => {
      const projects = await getProjectsForPerson(person.id);
      return {
        ...person,
        participatedProjects: projects.map(p => p.shortTitle || p.title)
      };
    })
  );

  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-24 pb-16 border-b border-border-subtle bg-surface-subtle relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical text-center relative z-10">
           <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter whitespace-nowrap">
             The <span className="text-accent font-black">Collective.</span>
           </h1>
           <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
             Specialists in <span className="text-accent-dark font-bold">energy systems</span>, <span className="text-accent-dark font-bold">digital twins</span>, and <span className="text-accent-dark font-bold">ai-driven intelligence</span>.
           </p>
        </div>
      </section>

      <Suspense fallback={
        <div className="py-16 text-center text-xs font-mono text-zinc-400">
          Loading team interface...
        </div>
      }>
        <TeamTabs people={peopleWithProjects} partners={partners} />
      </Suspense>
    </div>
  );
}



