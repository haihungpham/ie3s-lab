import Image from "next/image";
import Link from "next/link";
import { getProjects, getResearchAreas, getPartners } from "@/lib/data";
import PartnerCloud from "@/components/sections/PartnerCloud";
import CallToAction from "@/components/ui/CallToAction";
import FlowField from "@/components/ui/FlowField";

export default async function Home() {
  const [projects, areas, partners] = await Promise.all([getProjects(), getResearchAreas(), getPartners()]);
  const [leadProject, ...otherProjects] = projects;

  return (
    <>
      <section className="relative overflow-hidden bg-brand text-white">
        <div className="container-page grid lg:min-h-[620px] lg:grid-cols-2 lg:items-center">
          <div className="relative z-10 py-14 md:py-20 lg:pr-12">
            <h1 className="text-hero text-white">Engineering intelligence</h1>
            <p className="mt-6 max-w-[46ch] text-lead text-white/85">
              Advancing simulation-driven engineering by bridging engineering fundamentals,
              multiscale modeling, and physical AI digital twins.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/get-involved" className="btn-light">Join our lab</Link>
              <Link href="/projects" className="btn-outline-light">See our projects</Link>
            </div>
          </div>
        </div>
        <figure className="relative h-64 sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
          <FlowField className="absolute inset-0 size-full lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]" />
          <figcaption className="absolute bottom-4 right-5 rounded-sm bg-brand px-3 py-1.5 text-meta text-white/85 sm:right-8">
            Ideal cooling flow around a bank of battery cells
          </figcaption>
        </figure>
      </section>

      <PartnerCloud partners={partners} />

      <section className="section">
        <div className="container-page">
          <h2 className="text-h2">Research areas</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {areas.map((area) => (
              <div key={area.id} className="border-t-2 border-brand pt-5">
                <h3 className="text-h3">{area.title}</h3>
                <p className="mt-2 text-text-muted">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {leadProject && (
        <section className="section bg-surface-subtle">
          <div className="container-page">
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
              <h2 className="text-h2">Flagship projects</h2>
              <Link href="/projects" className="text-link">View all projects</Link>
            </div>

            <div className="mt-8 grid gap-x-12 gap-y-10 lg:grid-cols-12">
              <Link href={`/projects/${leadProject.slug}`} className="group lg:col-span-7">
                <div className="relative aspect-video overflow-hidden rounded-md">
                  <Image src={leadProject.coverImage} alt="" fill sizes="(max-width: 1024px) 100vw, 720px" className="photo" />
                </div>
                <p className="mt-5 text-meta text-text-muted">{leadProject.category}</p>
                <h3 className="mt-1 text-h2 decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                  {leadProject.title}
                </h3>
                <p className="mt-3 max-w-[62ch] text-text-muted">{leadProject.summary}</p>
              </Link>

              <ul className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-5 lg:self-start">
                {otherProjects.slice(0, 3).map((project) => (
                  <li key={project.id}>
                    <Link href={`/projects/${project.slug}`} className="group grid grid-cols-[6.5rem_1fr] gap-5 py-6 sm:grid-cols-[9rem_1fr]">
                      <div className="relative aspect-[4/3] self-start overflow-hidden rounded-md">
                        <Image src={project.coverImage} alt="" fill sizes="150px" className="photo" />
                      </div>
                      <div>
                        <p className="text-meta text-text-muted">{project.category}</p>
                        <h3 className="mt-1 text-body font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
                          {project.title}
                        </h3>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <CallToAction
        title="Ready to pioneer the future of engineering?"
        text="Collaborate with I-E³S Lab to build resilient, intelligent systems for the modern world. Join 10+ industry partners in our active sandbox."
      >
        <Link href="/get-involved" className="btn-light">Get involved</Link>
        <Link href="/connect" className="btn-outline-light">Contact us</Link>
      </CallToAction>
    </>
  );
}
