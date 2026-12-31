'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Picture, Text } from '@/components/ui/Editable';
import { PageTexts } from '@/types/pages';
import { Person } from '@/types/person';

interface TeamTabsProps {
  text: PageTexts['team'];
  people: Person[];
}

const TAB_IDS = ['pi', 'member', 'collaborator', 'alumni'] as const;
type TabId = (typeof TAB_IDS)[number];

const isPi = (person: Person) => /\bpi\b/i.test(person.role);

export default function TeamTabs({ text, people }: TeamTabsProps) {
  const searchParams = useSearchParams();

  // The URL holds the active tab, so a link to one tab works. A profile pop-up replaces
  // that URL, so the last tab is remembered to keep the page behind it unchanged.
  const queryTab = TAB_IDS.find((id) => id === searchParams.get('tab'));
  const [lastTab, setLastTab] = useState<TabId>(queryTab ?? 'pi');
  const activeTab = queryTab ?? lastTab;

  const handleTabChange = (tabId: TabId) => {
    setLastTab(tabId);
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tabId);
    window.history.replaceState(null, '', `?${params.toString()}`);
  };

  // Filter logic: PIs are Leadership or have "PI" in their role
  const pis = people.filter(
    (p) => p.category === 'Leadership' || isPi(p)
  );
  
  // Members are Researchers, Research Assistants, and Students (excluding PIs to prevent duplication)
  const members = people.filter(
    (p) =>
      ['researcher', 'member', 'lab management', 'lab manager', 'researchers', 'research assistants', 'students'].includes(p.category.toLowerCase()) &&
      !isPi(p)
  ).sort((a, b) => {
    const aIsLabManager = a.role.toLowerCase() === 'lab manager' || a.category.toLowerCase() === 'lab management';
    const bIsLabManager = b.role.toLowerCase() === 'lab manager' || b.category.toLowerCase() === 'lab management';
    if (aIsLabManager && !bIsLabManager) return -1;
    if (!aIsLabManager && bIsLabManager) return 1;
    return 0;
  });
  
  const collaborators = people.filter(
    (p) => ['collaborator', 'collaborators'].includes(p.category.toLowerCase())
  );
  const alumni = people.filter((p) => p.category === 'Alumni' || p.status === 'Alumni');

  const academicInternal = collaborators.filter(c => 
    c.collaborator_type === 'Academy (Internal)' ||
    (!c.collaborator_type && c.affiliation && ['vinuniversity', 'vinuni'].includes(c.affiliation.trim().toLowerCase()))
  );
  const academicExternal = collaborators.filter(c => 
    c.collaborator_type === 'Academy (External)' ||
    (!c.collaborator_type && c.affiliation && c.affiliation.trim() !== 'External Collaborator' && !['vinuniversity', 'vinuni'].includes(c.affiliation.trim().toLowerCase()))
  );
  const industryExperts = collaborators.filter(c => 
    c.collaborator_type === 'Industry' ||
    (!c.collaborator_type && c.affiliation && c.affiliation.trim() === 'External Collaborator')
  );



  const tabs = [
    { id: 'pi' as const, label: 'PIs', count: pis.length },
    { id: 'member' as const, label: 'Members', count: members.length },
    { id: 'collaborator' as const, label: 'Collaborators', count: collaborators.length },
    { id: 'alumni' as const, label: 'Alumni', count: alumni.length },
  ];

  const isStaff = (p: Person) => ['researcher', 'researchers', 'lab management', 'lab manager'].includes(p.category.toLowerCase());
  const memberGroups = [
    { title: 'Researchers and staff', people: members.filter(isStaff) },
    { title: 'Research assistants', people: members.filter((p) => ['member', 'research assistants'].includes(p.category.toLowerCase())) },
    { title: 'Students', people: members.filter((p) => p.category.toLowerCase() === 'students') },
  ];
  const collaboratorGroups = [
    {
      title: 'Within VinUniversity',
      at: 'within' as const,
      people: academicInternal,
    },
    {
      title: 'Other universities and institutes',
      at: 'universities' as const,
      people: academicExternal,
    },
    {
      title: 'Industry',
      at: 'industry' as const,
      people: industryExperts,
    },
  ];

  return (
    <div>
      <div className="sticky top-16 z-20 border-b border-border-subtle bg-white">
        <div className="container-page flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              aria-pressed={activeTab === tab.id}
              className="mr-5 whitespace-nowrap border-b-3 border-transparent py-4 text-small font-medium text-text-muted -outline-offset-2 transition-colors hover:text-brand aria-pressed:border-accent-dark aria-pressed:font-semibold aria-pressed:text-brand sm:mr-9 sm:text-body"
            >
              {tab.label} <span className="font-normal text-text-muted">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="container-page min-h-[400px] py-12 md:py-16">
        {activeTab === 'pi' && (
          <div className="grid gap-x-12 gap-y-12 lg:grid-cols-2">
            {pis.map((member) => <LeaderCard key={member.id} member={member} />)}
          </div>
        )}

        {activeTab === 'member' && (
          <div className="space-y-14">
            {memberGroups.filter((group) => group.people.length > 0).map((group) => (
              <section key={group.title}>
                <h2 className="text-h2">{group.title}</h2>
                <PeopleGrid>
                  {group.people.map((member) => <MemberCard key={member.id} member={member} />)}
                </PeopleGrid>
              </section>
            ))}
          </div>
        )}

        {activeTab === 'collaborator' && (
          <div className="space-y-16">
            {collaboratorGroups.filter((group) => group.people.length > 0).map((group) => (
              <section key={group.title}>
                <h2 className="text-h2">{group.title}</h2>
                <p className="mt-3 max-w-[68ch] text-text-muted"><Text at={`website/pages/team/${group.at}`}>{text[group.at]}</Text></p>
                <PeopleGrid>
                  {group.people.map((member) => <CollaboratorCard key={member.id} member={member} />)}
                </PeopleGrid>
              </section>
            ))}
          </div>
        )}

        {activeTab === 'alumni' && (
          alumni.length > 0 ? (
            <ul className="divide-y divide-border-subtle border-y border-border-subtle">
              {alumni.map((member) => (
                <li key={member.id} className="group flex items-center gap-4 py-4">
                  <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-surface-subtle">
                    <Picture at={`people/${member.file}/cover_image`} src={member.cover_image} sizes="48px" />
                  </div>
                  <div>
                    <h3 className="text-body leading-snug"><Text at={`people/${member.file}/name`}>{member.name}</Text></h3>
                    <p className="text-meta text-text-muted">{[member.role, member.affiliation].filter(Boolean).join(', ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-text-muted">Alumni will be listed here.</p>
          )
        )}
      </div>
    </div>
  );
}

function PeopleGrid({ children }: { children: ReactNode }) {
  return <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-8">{children}</div>;
}

function Portrait({ member }: { member: Person }) {
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface-subtle">
      <Picture at={`people/${member.file}/cover_image`} src={member.cover_image} sizes="(max-width: 768px) 50vw, 300px" className="photo mix-blend-multiply" />
    </div>
  );
}

function LeaderCard({ member }: { member: Person }) {
  return (
    <Link href={`/team/${member.slug}`} className="group grid gap-6 sm:grid-cols-[14rem_1fr]">
      <Portrait member={member} />
      <div className="sm:py-2">
        <h2 className="text-h2 decoration-accent decoration-2 underline-offset-4 group-hover:underline"><Text at={`people/${member.file}/name`}>{member.name}</Text></h2>
        <p className="mt-1 font-medium text-accent-dark"><Text at={`people/${member.file}/role`}>{member.role}</Text></p>
        <p className="text-small text-text-muted"><Text at={`people/${member.file}/affiliation`}>{member.affiliation}</Text></p>
        <p className="mt-4"><Text at={`people/${member.file}/bio`}>{member.bio}</Text></p>
      </div>
    </Link>
  );
}

const researchTrack = (member: Person) => {
  const text = [member.role, member.bio, ...(member.expertise || [])].join(' ').toLowerCase();
  if (['digital twin', 'ai', 'machine learning', 'ml', 'data', 'software', 'modeling'].some((word) => text.includes(word))) {
    return 'Digital Twin Track';
  }
  if (['material', 'multiphysics', 'chemistry', 'electrochemical', 'catalyst', 'physics'].some((word) => text.includes(word))) {
    return 'Materials & Multiphysics';
  }
  return 'Process & System Track';
};

const joinedText = (joinDate: string) =>
  joinDate
    ? `Since ${new Date(joinDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })}`
    : 'Since March 2025';

function MemberCard({ member }: { member: Person }) {
  return (
    <article className="group">
      <Portrait member={member} />
      <h3 className="mt-4 text-h3"><Text at={`people/${member.file}/name`}>{member.name}</Text></h3>
      <p className="mt-0.5 text-small font-medium text-accent-dark"><Text at={`people/${member.file}/role`}>{member.role}</Text></p>
      <p className="mt-1 text-meta text-text-muted">{researchTrack(member)}</p>
      <p className="text-meta text-text-muted">{joinedText(member.join_date)}</p>
      <p className="mt-3 text-small"><Text at={`people/${member.file}/bio`}>{member.bio}</Text></p>
      <Projects names={member.participatedProjects} />
    </article>
  );
}

function CollaboratorCard({ member }: { member: Person }) {
  return (
    <Link href={`/team/${member.slug}`} className="group block">
      <Portrait member={member} />
      <h3 className="mt-4 text-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline"><Text at={`people/${member.file}/name`}>{member.name}</Text></h3>
      <p className="mt-0.5 text-small font-medium text-accent-dark"><Text at={`people/${member.file}/affiliation`}>{member.affiliation}</Text></p>
      {member.role !== 'Collaborator' && <p className="text-meta text-text-muted"><Text at={`people/${member.file}/role`}>{member.role}</Text></p>}
      <p className="mt-3 text-small"><Text at={`people/${member.file}/bio`}>{member.bio}</Text></p>
      <Projects names={member.participatedProjects} />
    </Link>
  );
}

function Projects({ names }: { names?: string[] }) {
  if (!names?.length) return null;
  return (
    <p className="mt-3 text-meta text-text-muted">
      {names.length > 1 ? 'Projects' : 'Project'}: <span className="font-medium text-brand">{names.join(', ')}</span>
    </p>
  );
}
