import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getPeople, 
  getProjectsForPerson,
} from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const people = await getPeople();
  const person = people.find(p => p.slug === slug);

  if (!person) {
    notFound();
  }

  const projects = await getProjectsForPerson(person.id);

  const isLeader = person.category === 'Leadership';

  return (
    <>
      <section className="py-10 md:py-14">
        <div className="container-page">
          <Link href={isLeader ? "/team?tab=pi" : "/team"} className="text-link text-small">All team members</Link>

          <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-12">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-md bg-surface-subtle md:col-span-4">
              <Image src={person.cover_image} alt={person.name} fill sizes="(max-width: 768px) 100vw, 400px" className="photo" priority />
            </div>

            <div className="md:col-span-8">
              <h1 className="text-h1">{person.name}</h1>
              <p className="mt-2 text-lead font-medium text-accent-dark">{person.role}</p>
              <p className="text-text-muted">
                {person.affiliation || 'i-E3S Laboratory'}
                {isLeader && <><br />Department of Computer Science &amp; Electrical Engineering</>}
              </p>
              <p className="mt-6 max-w-[65ch] text-lead">{person.bio}</p>

              <dl className="mt-8 grid max-w-[44rem] grid-cols-[7rem_1fr] gap-x-6 gap-y-3 border-t border-border-subtle pt-6 sm:grid-cols-[9rem_1fr]">
                {person.email && (
                  <>
                    <dt className="text-text-muted">Email</dt>
                    <dd><a href={`mailto:${person.email}`} className="text-link [overflow-wrap:anywhere]">{person.email}</a></dd>
                  </>
                )}
                {person.education && (
                  <>
                    <dt className="text-text-muted">Education</dt>
                    <dd className="font-medium text-brand">{person.education}</dd>
                  </>
                )}
                {isLeader && (
                  <>
                    <dt className="text-text-muted">Office</dt>
                    <dd className="font-medium text-brand">Building E, {person.affiliation || 'University'} Campus, Hanoi, Vietnam</dd>
                    <dt className="text-text-muted">Phone</dt>
                    <dd className="font-medium text-brand">+84 123 456 789</dd>
                  </>
                )}
                {!isLeader && (
                  <>
                    <dt className="text-text-muted">Group</dt>
                    <dd className="font-medium text-brand">{person.collaborator_type || person.category}</dd>
                  </>
                )}
                {person.scholar_url && (
                  <>
                    <dt className="text-text-muted">Publications</dt>
                    <dd><a href={person.scholar_url} target="_blank" rel="noopener noreferrer" className="text-link">Google Scholar</a></dd>
                  </>
                )}
              </dl>

              {isLeader && (
                <section className="mt-10 max-w-[44rem]">
                  <h2 className="text-h3">Professional experience</h2>
                  <dl className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
                    {[
                      { period: '2024.01 – present', role: person.role, place: `${person.affiliation || 'University'}, Department of Electrical Engineering` },
                      { period: '2022.09 – 2023.12', role: 'Postdoctoral Researcher', place: 'Stanford University, Energy Systems Lab' },
                    ].map((job) => (
                      <div key={job.period} className="grid gap-x-6 py-4 sm:grid-cols-[10rem_1fr]">
                        <dt className="text-small text-text-muted">{job.period}</dt>
                        <dd>
                          <span className="block font-semibold text-brand">{job.role}</span>
                          <span className="text-small text-text-muted">{job.place}</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )}
            </div>
          </div>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section bg-surface-subtle">
          <div className="container-page">
            <h2 className="text-h2">Projects</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {projects.map(project => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
