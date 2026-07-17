import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getPeople, 
  getProjectsForPerson,
} from "@/lib/data";
import Modal from "@/components/team/Modal";

export default async function TeamMemberModal({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const people = await getPeople();
  const person = people.find(p => p.slug === slug);

  if (!person) {
    notFound();
  }

  const projects = await getProjectsForPerson(person.id);

  return (
    <Modal>
      <div className="flex flex-col lg:flex-row bg-white h-full max-h-[90vh]">
        {/* Profile Image - Fixed on Desktop */}
        <div className="lg:w-2/5 relative aspect-[4/5] lg:aspect-auto bg-zinc-100 grayscale hover:grayscale-0 transition-all duration-1000">
          <Image 
            src={person.cover_image}
            alt={person.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content Section - Scrollable */}
        <div className="lg:w-3/5 p-8 md:p-12 overflow-y-auto custom-scrollbar bg-white">
          <div className="space-y-12">
            {/* Header */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-brand bg-brand/5 border border-brand/10 px-3 py-1 rounded-sm">
                  {person.status}
                </span>
                <span className="text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-zinc-300">
                  Joined {new Date(person.join_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-brand tracking-tighter leading-none lowercase">
                {person.name.toLowerCase()}
              </h2>
              <p className="text-xl font-bold text-zinc-400 tracking-tighter lowercase">
                {person.role.toLowerCase()}
              </p>
            </div>

            {/* Bio */}
            <div className="space-y-4">
              <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Technical Profile</h3>
              <p className="text-text-body text-base md:text-lg font-medium leading-relaxed border-l-2 border-brand/10 pl-6">
                {person.bio}
              </p>
            </div>

            {/* Structured Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-border-subtle">
              <div className="space-y-2">
                <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Digital Identity</h4>
                <p className="text-sm font-bold text-brand font-mono truncate">{person.email}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Institutional Affiliation</h4>
                <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.affiliation || 'VinUniversity'}</p>
              </div>
              {person.collaborator_type ? (
                <div className="space-y-2">
                  <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Collaborator Type</h4>
                  <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.collaborator_type}</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Classification</h4>
                  <p className="text-sm text-zinc-400 font-bold uppercase tracking-widest">{person.category}</p>
                </div>
              )}
              {person.education && (
                <div className="space-y-2">
                  <h4 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Education</h4>
                  <p className="text-sm text-zinc-600 font-bold">{person.education}</p>
                </div>
              )}
            </div>

            {/* Associated Projects */}
            {projects.length > 0 && (
              <div className="space-y-8">
                <h3 className="text-[9px] font-mono font-bold uppercase tracking-[0.4em] text-zinc-300">Research & Intelligence Contributions</h3>
                <div className="space-y-4">
                  {projects.map(project => (
                    <Link 
                      href={`/projects/${project.slug}`} 
                      key={project.id} 
                      className="group flex items-center justify-between p-5 border border-border-subtle hover:bg-surface-subtle transition-all rounded-sm shadow-sm"
                    >
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono font-bold text-zinc-300 uppercase tracking-widest">Project #{project.id}</span>
                        <h4 className="text-sm font-bold text-brand group-hover:underline tracking-tight">{project.title}</h4>
                      </div>
                      <span className="text-[10px] font-mono font-black text-brand opacity-0 group-hover:opacity-100 transition-opacity">Launch →</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
            
            <div className="pt-8">
               <Link 
                 href={`/team/${person.slug}`} 
                 className="text-[10px] font-mono font-black uppercase tracking-[0.2em] text-brand flex items-center gap-2 group underline decoration-brand/20 hover:decoration-brand transition-all"
               >
                 View Full Scholar Dossier <span className="group-hover:translate-x-1 transition-transform">→</span>
               </Link>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
