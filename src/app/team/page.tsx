import { Suspense } from "react";
import { getPeople, getProjectsForPerson } from "@/lib/data";
import TeamTabs from "@/components/team/TeamTabs";
import PageHeader from "@/components/ui/PageHeader";

export default async function TeamPage() {
  const people = await getPeople();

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
    <>
      <PageHeader title="Team">
        Specialists in energy systems, digital twins, and AI-driven intelligence.
      </PageHeader>
      <Suspense fallback={<p className="container-page py-16 text-text-muted">Loading the team…</p>}>
        <TeamTabs people={peopleWithProjects} />
      </Suspense>
    </>
  );
}
