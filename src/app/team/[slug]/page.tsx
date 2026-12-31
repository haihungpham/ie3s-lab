import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getPeople, 
  getProjectsForPerson,
} from "@/lib/data";
import { Picture, Text } from "@/components/ui/Editable";
import ProjectCard from "@/components/projects/ProjectCard";

export async function generateStaticParams() {
  return (await getPeople()).map(({ slug }) => ({ slug }));
}

export default async function TeamMemberPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const people = await getPeople();
  const person = people.find(p => p.slug === slug);

  if (!person) {
    notFound();
  }

  const projects = await getProjectsForPerson(person);

  const experience = person.experience ?? [];
  const isLeader = person.category === 'Leadership';

  return (
    <>
      <section className="py-10 md:py-14">
        <div className="container-page">
          <Link href={isLeader ? "/team?tab=pi" : "/team"} className="text-link text-small">All team members</Link>

          <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-12">
            <div className="group relative aspect-[4/5] overflow-hidden rounded-md bg-surface-subtle md:col-span-4">
              <Picture at={`people/${person.file}/cover_image`} src={person.cover_image} alt={person.name} sizes="(max-width: 768px) 100vw, 400px" priority />
            </div>

            <div className="md:col-span-8">
              <h1 className="text-h1"><Text at={`people/${person.file}/name`}>{person.name}</Text></h1>
              <p className="mt-2 text-lead font-medium text-accent-dark"><Text at={`people/${person.file}/role`}>{person.role}</Text></p>
              <p className="text-text-muted">
                <Text at={`people/${person.file}/affiliation`}>{person.affiliation}</Text>
                {person.department && <><br /><Text at={`people/${person.file}/department`}>{person.department}</Text></>}
              </p>
              <p className="mt-6 max-w-[65ch] text-lead"><Text at={`people/${person.file}/bio`}>{person.bio}</Text></p>

              <dl className="mt-8 grid max-w-[44rem] grid-cols-[7rem_1fr] gap-x-6 gap-y-3 border-t border-border-subtle pt-6 sm:grid-cols-[9rem_1fr]">
                {person.email && (
                  <>
                    <dt className="text-text-muted">Email</dt>
                    <dd><a href={`mailto:${person.email}`} className="text-link [overflow-wrap:anywhere]"><Text at={`people/${person.file}/email`}>{person.email}</Text></a></dd>
                  </>
                )}
                {person.education && (
                  <>
                    <dt className="text-text-muted">Education</dt>
                    <dd className="font-medium text-brand"><Text at={`people/${person.file}/education`}>{person.education}</Text></dd>
                  </>
                )}
                {person.office && (
                  <>
                    <dt className="text-text-muted">Office</dt>
                    <dd className="font-medium text-brand"><Text at={`people/${person.file}/office`}>{person.office}</Text></dd>
                  </>
                )}
                {person.phone && (
                  <>
                    <dt className="text-text-muted">Phone</dt>
                    <dd className="font-medium text-brand"><Text at={`people/${person.file}/phone`}>{person.phone}</Text></dd>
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

              {experience.length > 0 && (
                <section className="mt-10 max-w-[44rem]">
                  <h2 className="text-h3">Professional experience</h2>
                  <dl className="mt-3 divide-y divide-border-subtle border-y border-border-subtle">
                    {experience.map((job, i) => (
                      <div key={i} className="grid gap-x-6 py-4 sm:grid-cols-[10rem_1fr]">
                        <dt className="text-small text-text-muted"><Text at={`people/${person.file}/experience/${i}/period`}>{job.period}</Text></dt>
                        <dd>
                          <span className="block font-semibold text-brand"><Text at={`people/${person.file}/experience/${i}/role`}>{job.role}</Text></span>
                          <span className="text-small text-text-muted"><Text at={`people/${person.file}/experience/${i}/place`}>{job.place}</Text></span>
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
