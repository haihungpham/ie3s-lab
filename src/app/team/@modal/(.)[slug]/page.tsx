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
    <Modal label={person.name}>
      <div className="grid md:grid-cols-[2fr_3fr]">
        <div className="group relative aspect-[4/3] bg-surface-subtle md:aspect-auto">
          <Image src={person.cover_image} alt={person.name} fill sizes="(max-width: 768px) 100vw, 400px" className="photo" priority />
        </div>

        <div className="p-6 sm:p-10">
          <h2 className="pr-10 text-h2">{person.name}</h2>
          <p className="mt-1 font-medium text-accent-dark">{person.role}</p>
          <p className="text-small text-text-muted">{person.affiliation || 'VinUniversity'}</p>
          <p className="mt-5">{person.bio}</p>

          <dl className="mt-6 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-2 border-t border-border-subtle pt-5 text-small">
            {person.email && (
              <>
                <dt className="text-text-muted">Email</dt>
                <dd className="min-w-0"><a href={`mailto:${person.email}`} className="text-link [overflow-wrap:anywhere]">{person.email}</a></dd>
              </>
            )}
            {person.education && (
              <>
                <dt className="text-text-muted">Education</dt>
                <dd className="font-medium text-brand">{person.education}</dd>
              </>
            )}
            <dt className="text-text-muted">Group</dt>
            <dd className="font-medium text-brand">{person.collaborator_type || person.category}</dd>
          </dl>

          {projects.length > 0 && (
            <div className="mt-6">
              <h3 className="text-small">Projects</h3>
              <ul className="mt-2 space-y-2 text-small">
                {projects.map(project => (
                  <li key={project.id}><Link href={`/projects/${project.slug}`} className="text-link">{project.title}</Link></li>
                ))}
              </ul>
            </div>
          )}

          {/* A plain link on purpose: a client-side one would be caught by this pop-up again. */}
          <a href={`/team/${person.slug}`} className="btn-secondary mt-8">View full profile</a>
        </div>
      </div>
    </Modal>
  );
}
