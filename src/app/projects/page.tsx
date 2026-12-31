import Link from "next/link";
import { getPageTexts, getProjects } from "@/lib/data";
import ProjectGrid from "@/components/projects/ProjectGrid";
import CallToAction from "@/components/ui/CallToAction";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function ProjectsPage() {
  const projects = await getProjects();
  const { projects: text } = await getPageTexts();

  return (
    <>
      <PageHeader title={<Text at="website/pages/projects/title">{text.title}</Text>}>
        <Text at="website/pages/projects/lead">{text.lead}</Text>
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <ProjectGrid initialProjects={projects} />
        </div>
      </section>

      <CallToAction
        title={<Text at="website/pages/projects/cta_title">{text.cta_title}</Text>}
        text={<Text at="website/pages/projects/cta_text">{text.cta_text}</Text>}
      >
        <Link href="/get-involved" className="btn-light">Ask about sandbox access</Link>
      </CallToAction>
    </>
  );
}
