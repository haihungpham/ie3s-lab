import { Suspense } from "react";
import { getPageTexts, getPeople, getProjectsForPerson } from "@/lib/data";
import TeamTabs from "@/components/team/TeamTabs";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function TeamPage() {
  const people = await getPeople();
  const { team: text } = await getPageTexts();

  // Attach participated projects dynamically to each person
  const peopleWithProjects = await Promise.all(
    people.map(async (person) => {
      const projects = await getProjectsForPerson(person);
      return {
        ...person,
        participatedProjects: projects.map(p => p.shortTitle || p.title)
      };
    })
  );

  return (
    <>
      <PageHeader title={<Text at="website/pages/team/title">{text.title}</Text>}>
        <Text at="website/pages/team/lead">{text.lead}</Text>
      </PageHeader>
      <Suspense fallback={<p className="container-page py-16 text-text-muted">Loading the team…</p>}>
        <TeamTabs text={text} people={peopleWithProjects} />
      </Suspense>
    </>
  );
}
