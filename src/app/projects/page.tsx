import Link from "next/link";
import { getProjects } from "@/lib/data";
import ProjectGrid from "@/components/projects/ProjectGrid";
import CallToAction from "@/components/ui/CallToAction";
import PageHeader from "@/components/ui/PageHeader";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader title="Projects">
        Exploring the interaction between physical engineering and digital intelligence in industrial ecosystems.
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <ProjectGrid initialProjects={projects} />
        </div>
      </section>

      <CallToAction
        title="Ready for an industrial pilot?"
        text="Join the I-E³S Sandbox to validate your critical infrastructure with our high-fidelity twin architectures."
      >
        <Link href="/get-involved" className="btn-light">Ask about sandbox access</Link>
      </CallToAction>
    </>
  );
}
