import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { getProjects } from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

const LINK_NAMES: Record<string, string> = {
  projectPage: "Project page",
  dataset: "Dataset",
  publication: "Publication",
  demo: "Demo",
  github: "GitHub",
};

const STATUS_NAMES: Record<string, string> = { done: "Completed", ongoing: "Ongoing", planned: "Planned" };

const initialsOf = (name: string) => name.split(' ').map(n => n[0]).join('').slice(0, 3);

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, 2);

  const leadRoles = project.lead.role.split(',');
  const leads = project.lead.name.split(',').map((name, i) => ({
    name: name.trim(),
    role: (leadRoles[i] || leadRoles[0] || '').trim(),
  }));
  // The leads are usually in the team list too, so show each person once.
  const people = [
    ...leads.map((lead, i) => {
      const position = i === 0 ? 'Principal Investigator' : 'Co-Principal Investigator';
      return {
        name: lead.name,
        role: lead.role && lead.role !== 'Principal Investigator' ? `${position}, ${lead.role}` : position,
        avatar: project.team.find(member => member.name === lead.name)?.avatar,
      };
    }),
    ...project.team.filter(member => !leads.some(lead => lead.name === member.name)),
  ];
  const links = Object.entries(project.links).filter(([, url]) => url);

  const facts = [
    { label: "Year", value: project.year },
    { label: "Duration", value: project.duration || 'Ongoing' },
    { label: "Domain", value: project.category },
    { label: "Readiness level", value: `TRL ${project.trl} of 9` },
    ...(project.metadata?.funding ? [{ label: "Funding", value: project.metadata.funding }] : []),
  ];

  return (
    <>
      <section className="bg-surface-subtle">
        <div className="container-page grid items-center gap-10 py-10 md:py-14 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:pr-6">
            <Link href="/projects" className="text-link text-small">All projects</Link>
            <h1 className={`mt-6 ${project.title.length > 70 ? "text-h2" : "text-h1"}`}>{project.title}</h1>
            <p className="mt-5 max-w-[62ch] text-lead text-text-muted">{project.summary}</p>
            <p className="mt-6 text-small">
              Status: <span className="font-semibold text-accent-dark">{project.status}</span>
            </p>
          </div>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-md lg:col-span-5">
            <Image src={project.heroImage} alt="" fill sizes="(max-width: 1024px) 100vw, 520px" className="photo" priority />
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-white">
        <dl className="container-page grid grid-cols-2 gap-x-8 gap-y-5 py-6 md:grid-cols-3 lg:flex lg:justify-between">
          {facts.map((fact) => (
            <div key={fact.label} className="lg:max-w-[15rem]">
              <dt className="text-meta text-text-muted">{fact.label}</dt>
              <dd className="font-semibold leading-snug text-brand">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="container-page section grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-8">
          <section id="challenge">
            <h2 className="text-h2">The challenge</h2>
            <p className="mt-4 max-w-[68ch]">{project.problem}</p>
            {project.challengeLabels && (
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {project.challengeLabels.map((label) => (
                  <li key={label.text} className="border-t border-border-subtle py-3 font-medium text-brand">{label.text}</li>
                ))}
              </ul>
            )}
          </section>

          <section id="solution">
            <h2 className="text-h2">The solution</h2>
            <p className="mt-4 max-w-[68ch]">{project.solution}</p>
            {project.solutionNodes && (
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.solutionNodes.map((node) => (
                  <li key={node} className="rounded-md bg-accent-muted px-5 py-4 font-medium text-brand">{node}</li>
                ))}
              </ul>
            )}
          </section>

          <section id="objectives">
            <h2 className="text-h2">Objectives</h2>
            <ol className="mt-5 grid list-decimal gap-x-12 gap-y-4 pl-5 marker:font-semibold marker:text-accent-dark md:grid-cols-2">
              {project.objectives.map((objective) => (
                <li key={objective} className="pl-2">{objective}</li>
              ))}
            </ol>
          </section>

          <section id="deliverables">
            <h2 className="text-h2">Key deliverables</h2>
            <ul className="mt-5 divide-y divide-border-subtle border-y border-border-subtle">
              {project.outputs.map((output) => {
                const label = typeof output === 'string' ? output : output.label;
                const status = typeof output === 'string' ? 'ongoing' : output.status;
                return (
                  <li key={label} className="flex items-baseline justify-between gap-6 py-4">
                    <span className="font-medium text-brand">{label}</span>
                    <span className={`shrink-0 text-small ${status === 'done' ? 'font-semibold text-accent-dark' : 'text-text-muted'}`}>
                      {STATUS_NAMES[status] ?? status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          {links.length > 0 && (
            <section id="resources">
              <h2 className="text-h2">Links and resources</h2>
              <ul className="mt-4 space-y-2">
                {links.map(([key, url]) => (
                  <li key={key}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="text-link">
                      {LINK_NAMES[key] ?? key} on {new URL(url).hostname.replace(/^www\./, '')}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="space-y-12 lg:col-span-4">
          <section>
            <h2 className="text-h3">Team</h2>
            <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
              {people.map((member) => (
                <li key={member.name} className="group flex items-center gap-4 py-3">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-surface-subtle">
                    {member.avatar ? (
                      <Image src={member.avatar} alt="" fill sizes="48px" className="photo" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-small font-semibold text-brand" aria-hidden="true">
                        {initialsOf(member.name)}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-semibold leading-snug text-brand">{member.name}</p>
                    <p className="text-meta text-text-muted">{member.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-h3">Partners</h2>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {project.partners.map(p => {
                const filename = `${p.toLowerCase().replace(/[^a-z0-9]/g, '')}.png`;
                const hasLogo = fs.existsSync(path.join(process.cwd(), 'public', 'images', 'partners', filename));
                return (
                  <li key={p} className="flex min-h-20 items-center justify-center rounded-md border border-border-subtle p-3 text-center">
                    {hasLogo ? (
                      <div className="relative h-12 w-full">
                        <Image src={`/images/partners/${filename}`} alt={p} fill sizes="160px" className="object-contain grayscale" />
                      </div>
                    ) : (
                      <span className="text-small font-medium leading-snug text-brand">{p}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="rounded-md bg-brand p-6 text-white">
            <p className="text-h3 font-semibold">Partner with us on this project</p>
            <Link href="/get-involved" className="btn-light mt-5 w-full">Request pilot access</Link>
          </section>
        </aside>
      </div>

      {relatedProjects.length > 0 && (
        <section className="section bg-surface-subtle">
          <div className="container-page">
            <h2 className="text-h2">Related projects</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {relatedProjects.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
