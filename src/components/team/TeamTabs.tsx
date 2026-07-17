'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Person } from '@/types/person';
import { Partner } from '@/types/partner';

interface TeamTabsProps {
  people: Person[];
  partners?: Partner[];
}

type TabId = 'pi' | 'member' | 'collaborator' | 'alumni';

export default function TeamTabs({ people, partners = [] }: TeamTabsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get active tab from URL query params
  const getInitialTab = (): TabId => {
    const queryTab = searchParams.get('tab');
    if (queryTab && ['pi', 'member', 'collaborator', 'alumni'].includes(queryTab)) {
      return queryTab as TabId;
    }
    return 'pi';
  };

  const [activeTab, setActiveTab] = useState<TabId>('pi');

  // Sync active tab state with URL parameter on mount or when URL changes
  useEffect(() => {
    setActiveTab(getInitialTab());
  }, [searchParams]);

  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    
    // Update the URL search parameters containing the selected tab
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tabId);
    
    // Update the browser URL without scrolling to top
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Filter logic: PIs are Leadership or have "PI" in their role
  const pis = people.filter(
    (p) => p.category === 'Leadership' || p.role.toLowerCase().includes('pi')
  );
  
  // Members are Researchers, Research Assistants, and Students (excluding PIs to prevent duplication)
  const members = people.filter(
    (p) =>
      ['researcher', 'member', 'lab management', 'lab manager', 'researchers', 'research assistants', 'students'].includes(p.category.toLowerCase()) &&
      !p.role.toLowerCase().includes('pi')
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

  const parsedPartners = [
    ...(partners || []),
    {
      id: "hust",
      name: "Hanoi University of Science & Technology",
      website: "https://hust.edu.vn",
    },
    {
      id: "hknu",
      name: "Hankyong National University",
      website: "https://hknu.ac.kr",
    }
  ].map(p => {
    let type: 'Industry' | 'Academic' | 'Institute' = 'Academic';
    let description = '';
    
    if (p.id === 'vinfast') {
      type = 'Industry';
      description = 'Global smart electric vehicle manufacturer collaborating on battery health, SOH estimation, and energy storage diagnostics.';
    } else if (p.id === 'siemens') {
      type = 'Industry';
      description = 'Leading industrial automation & software enterprise partnering on facility digital twins and energy orchestration.';
    } else if (p.id === 'dmslab') {
      type = 'Industry';
      description = 'Specialist power electronics and distributed energy systems developer.';
    } else if (p.id === 'cei') {
      type = 'Academic';
      description = 'VinUniversity Clean Energy and Intelligence Center, coordinating academic microgrid research.';
    } else if (p.id === 'hust') {
      type = 'Academic';
      description = 'Collaborating on clean combustion systems, smart industrial automation, and hydrogen process modelling.';
    } else if (p.id === 'hknu') {
      type = 'Academic';
      description = 'Collaborating on deep learning telemetry analytics, smart thermal grids, and advanced controls.';
    } else if (p.id === 'kier') {
      type = 'Institute';
      description = 'Korea Institute of Energy Research, pioneering hydrogen combustion and large-scale grid storage.';
    } else if (p.id === 'apl') {
      type = 'Institute';
      description = 'Applied Physics Laboratory, leading research in high-performance sensors and deep telemetry integration.';
    }
    
    return { ...p, type, description };
  });

  const industryAndInstitutePartners = parsedPartners.filter(p => (p.type === 'Industry' || p.type === 'Institute') && p.id !== 'dmslab');
  const academicInstitutes = parsedPartners.filter(p => p.type === 'Academic');
  const industryExpertPartners = parsedPartners.filter(p => p.id === 'dmslab');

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

  return (
    <div>
      {/* Tab Navigation */}
      <div className="border-b border-border-subtle bg-white sticky top-[64px] z-20 shadow-sm">
        <div className="container-technical">
          <div className="flex justify-center overflow-x-auto gap-8 pt-4 pb-0 scrollbar-none -mb-px">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative pb-4 text-sm font-mono font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap focus:outline-none flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'text-accent border-b-2 border-accent'
                      : 'text-text-muted hover:text-brand'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full font-mono transition-colors duration-300 ${
                      isActive
                        ? 'bg-accent/10 text-accent-dark border border-accent/20'
                        : 'bg-surface-subtle text-text-muted border border-border-subtle'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Panels */}
      <div className="py-16 min-h-[400px]">
        <div className="container-technical">
          
          {/* 1. PIs Panel */}
          {activeTab === 'pi' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              {pis.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {pis.map((member) => (
                    <Link
                      href={`/team/${member.slug}`}
                      key={member.id}
                      className="tech-card group p-6 hover:bg-surface-subtle transition-all duration-300 relative border border-border-subtle/50 accent-glow flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-square overflow-hidden bg-zinc-50 mb-6 grayscale group-hover:grayscale-0 transition-all duration-700 rounded-sm">
                          <Image
                            src={member.cover_image}
                            alt={member.name}
                            fill
                            sizes="(max-w-768px) 100vw, 384px"
                            className="object-cover group-hover:scale-105 transition-transform duration-1000"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-4">
                            <h3 className="text-xl font-bold text-brand group-hover:text-accent transition-colors duration-300 leading-none tracking-tight">
                              {member.name}
                            </h3>
                            {member.affiliation && (
                              <span className="text-[11px] font-mono font-bold px-2 py-0.5 bg-accent-muted text-accent-dark rounded-sm border border-accent/10 whitespace-nowrap">
                                {member.affiliation}
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-mono font-black text-zinc-500 uppercase tracking-wider">
                            {member.role}
                          </p>
                          <p className="text-sm text-text-muted mt-4 line-clamp-3 font-medium leading-relaxed">
                            {member.bio}
                          </p>
                        </div>
                      </div>
                      <div className="mt-6 pt-4 border-t border-border-subtle/30 flex items-center justify-between text-[11px] font-mono text-zinc-500 font-bold tracking-wider">
                        <span>JOINED {new Date(member.join_date).getFullYear()}</span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300 text-accent font-bold">
                          VIEW PROFILE →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <EmptyState label="PIs" />
              )}
            </div>
          )}          {/* 2. Members Panel */}
          {activeTab === 'member' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              {members.length > 0 ? (
                <div className="space-y-16">
                  {/* Researchers Section */}
                  {members.filter((p) => ['researcher', 'researchers', 'lab management', 'lab manager'].includes(p.category.toLowerCase())).length > 0 && (
                    <div>
                      <div className="flex items-center gap-4 mb-8">
                        <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-zinc-500">
                          RESEARCHERS & STAFF
                        </h2>
                        <div className="h-px flex-grow bg-border-subtle opacity-30"></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {members
                          .filter((p) => ['researcher', 'researchers', 'lab management', 'lab manager'].includes(p.category.toLowerCase()))
                          .map((member) => (
                            <MemberCard key={member.id} member={member} />
                          ))}
                      </div>
                    </div>
                  )}
 
                  {/* Research Assistants Section */}
                  {members.filter((p) => ['member', 'research assistants'].includes(p.category.toLowerCase())).length > 0 && (
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-zinc-500">
                          RESEARCH ASSISTANTS
                        </h2>
                        <div className="h-px flex-grow bg-border-subtle opacity-30"></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {members
                          .filter((p) => ['member', 'research assistants'].includes(p.category.toLowerCase()))
                          .map((member) => (
                            <MemberCard key={member.id} member={member} />
                          ))}
                      </div>
                    </div>
                  )}
 
                  {/* Students Section */}
                  {members.filter((p) => p.category.toLowerCase() === 'students').length > 0 && (
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.3em] text-zinc-500">
                          STUDENTS
                        </h2>
                        <div className="h-px flex-grow bg-border-subtle opacity-30"></div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {members
                          .filter((p) => p.category.toLowerCase() === 'students')
                          .map((member) => (
                            <MemberCard key={member.id} member={member} />
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <EmptyState label="Members" />
              )}
            </div>
          )}

          {/* 3. Collaborators Panel */}
          {activeTab === 'collaborator' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300 space-y-16 text-left">
              {/* SECTION 2: Academy (Internal) */}
              {academicInternal.length > 0 && (
                <div className="space-y-8">
                  <div className="flex flex-col gap-2 pb-4 border-b border-border-subtle/50">
                    <div className="flex items-center gap-2.5 text-brand">
                      <span className="text-xl">🏫</span>
                      <h2 className="text-base font-mono font-bold uppercase tracking-[0.2em]">
                        Academy (Internal)
                      </h2>
                    </div>
                    <p className="text-sm text-zinc-600 max-w-3xl leading-relaxed font-medium">
                      Academic synergies and joint research efforts within VinUniversity, connecting departments and clean energy centers.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {academicInternal.map((member) => (
                      <CollaboratorCard key={member.id} member={member} />
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 3: Academy (External) */}
              {academicExternal.length > 0 && (
                <div className="space-y-8">
                  <div className="flex flex-col gap-2 pb-4 border-b border-border-subtle/50">
                    <div className="flex items-center gap-2.5 text-brand">
                      <span className="text-xl">🎓</span>
                      <h2 className="text-base font-mono font-bold uppercase tracking-[0.2em]">
                        Academy (External)
                      </h2>
                    </div>
                    <p className="text-sm text-zinc-600 max-w-3xl leading-relaxed font-medium">
                      Academic partnerships with leading national and international universities, collaborating on specialized energy research, thermofluid analysis, and engineering controls.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {academicExternal.map((member) => (
                      <CollaboratorCard key={member.id} member={member} />
                    ))}
                  </div>
                </div>
              )}

              {/* SECTION 4: Industry */}
              <div className="space-y-6">
                <div className="flex flex-col gap-2 pb-4 border-b border-border-subtle/50">
                  <div className="flex items-center gap-2.5 text-brand">
                    <span className="text-xl">🏢</span>
                    <h2 className="text-base font-mono font-bold uppercase tracking-[0.2em]">
                      Industry
                    </h2>
                  </div>
                  <p className="text-sm text-zinc-600 max-w-3xl leading-relaxed font-medium">
                    Aligning laboratory breakthroughs with global product standards, our industrial advisors bring decades of hardware, distribution, and commercial grid testing capabilities to the lab's technical spectrum.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {/* Expert Profile Card */}
                  {industryExperts.map((member) => (
                    <CollaboratorCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Alumni Panel */}
          {activeTab === 'alumni' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
              {alumni.length > 0 ? (
                <div className="flex flex-col divide-y divide-border-subtle/50 max-w-4xl mx-auto">
                  {alumni.map((member) => (
                    <div
                      key={member.id}
                      className="group flex items-center justify-between py-4 hover:bg-surface-subtle transition-all duration-300 px-4"
                    >
                      <div className="flex items-center gap-4 flex-grow min-w-0">
                        <div className="relative w-8 h-8 overflow-hidden bg-zinc-100 rounded-full border border-border-subtle grayscale group-hover:grayscale-0 transition-all shrink-0">
                          <Image
                            src={member.cover_image}
                            alt={member.name}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col gap-0.5 truncate">
                          <h3 className="text-sm font-bold text-brand group-hover:text-accent tracking-tight truncate">
                            {member.name}
                          </h3>
                          <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-tighter truncate">
                            {member.role}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        {member.affiliation && (
                          <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-widest hidden sm:block">
                            {member.affiliation}
                          </span>
                        )}
                        <span className="text-[9px] font-mono font-semibold text-zinc-300 uppercase tracking-widest">
                          ALUMNI
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 border border-dashed border-border-subtle rounded-md bg-surface-subtle/10 max-w-xl mx-auto">
                  <div className="w-12 h-12 rounded-full bg-surface-subtle border border-border-subtle flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-5 h-5 text-zinc-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 14l9-5-9-4-9 4 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-bold text-brand mb-1">No Alumni Records</h3>
                  <p className="text-xs text-text-muted max-w-xs mx-auto font-medium">
                    Alumni records and career destinations are currently being processed for archiving.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


function MemberCard({ member }: { member: Person }) {
  const getTrackInfo = (member: Person) => {
    // Combine fields to scan for keywords
    const text = [
      member.role,
      member.bio,
      ...(member.expertise || [])
    ].join(' ').toLowerCase();
    
    // Track 1: Digital Twin Track
    if (text.includes('digital twin') || text.includes('ai') || text.includes('machine learning') || text.includes('ml') || text.includes('data') || text.includes('software') || text.includes('modeling')) {
      return { 
        name: 'Digital Twin Track', 
        icon: '💻', 
        color: 'bg-blue-50 text-blue-700 border-blue-200/60' 
      };
    }
    
    // Track 2: Materials & Multiphysics
    if (text.includes('material') || text.includes('multiphysics') || text.includes('chemistry') || text.includes('electrochemical') || text.includes('catalyst') || text.includes('physics')) {
      return { 
        name: 'Materials & Multiphysics', 
        icon: '🔬', 
        color: 'bg-purple-50 text-purple-700 border-purple-200/60' 
      };
    }
    
    // Track 3: Process & System Track (Default)
    return { 
      name: 'Process & System Track', 
      icon: '⚙️', 
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200/60' 
    };
  };

  const track = getTrackInfo(member);

  const getTimeline = (joinDate: string) => {
    if (!joinDate) return 'March 2025 – present';
    const date = new Date(joinDate);
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return `${months[date.getMonth()]} ${date.getFullYear()} – present`;
  };

  const timeline = getTimeline(member.join_date);

  return (
    <div
      className="bg-white border border-zinc-200/60 rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300 flex flex-col h-full group"
    >
      <div className="relative w-full aspect-[4/4.5] overflow-hidden bg-zinc-50 border-b border-zinc-100">
        <Image
          src={member.cover_image}
          alt={member.name}
          fill
          sizes="(max-w-768px) 100vw, 200px"
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
        />
        {member.participatedProjects && member.participatedProjects.length > 0 && (
          <div className="absolute top-3 right-3 flex flex-col gap-1 items-end z-10">
            {member.participatedProjects.map((proj, idx) => (
              <span 
                key={idx} 
                className="text-[9px] font-mono font-bold px-2 py-0.5 bg-accent/90 backdrop-blur-xs text-white rounded-sm border border-accent/20 uppercase tracking-wider leading-none shadow-sm"
              >
                {proj}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow gap-2 text-left">
        {/* Track Pill */}
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold border w-fit leading-none ${track.color}`}
        >
          <span>{track.icon}</span>
          <span>{track.name}</span>
        </div>

        {/* Name */}
        <h3 className="text-base font-bold text-zinc-900 leading-snug group-hover:text-accent transition-colors duration-300 mt-1">
          {member.name}
        </h3>

        {/* Role */}
        <p className="text-sm font-semibold text-emerald-600 leading-none">
          {member.role}
        </p>

        {/* Timeline */}
        <p className="text-[11px] text-zinc-500 font-medium">
          {timeline}
        </p>

        {/* Domains / Expertise */}
        {member.expertise && member.expertise.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {member.expertise.map((domain, idx) => (
              <span key={idx} className="text-[9px] font-mono font-bold px-1.5 py-0.5 border border-zinc-200/60 text-zinc-500 rounded-sm bg-zinc-50 uppercase tracking-wider">
                {domain}
              </span>
            ))}
          </div>
        )}

        {/* Research / Bio */}
        <p className="text-sm text-zinc-600 leading-relaxed font-medium mt-2 line-clamp-3">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

function PartnerCard({ partner, type }: { partner: any; type: string }) {
  return (
    <a
      href={partner.website}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white border border-border-subtle rounded-md overflow-hidden hover:shadow-md transition-all duration-300 group text-left flex flex-col"
    >
      <div className="p-3 bg-white">
        {partner.logo && (
          <div className="relative w-full h-20 bg-white rounded-sm border border-border-subtle/30 overflow-hidden flex items-center justify-center">
            <Image
              src={partner.logo}
              alt={`${partner.name} logo`}
              fill
              sizes="(max-w-768px) 100vw, 200px"
              className="object-contain p-4 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            />
          </div>
        )}
      </div>
      <div className="px-4 py-3 border-t border-border-subtle/30 flex items-center justify-between bg-zinc-50/50 flex-grow">
        <h4 className="text-[13px] font-bold text-brand group-hover:text-accent transition-colors duration-300 leading-snug truncate pr-2">
          {partner.name}
        </h4>
        <span className="text-[9px] font-mono font-bold px-2.5 py-1 bg-zinc-100 text-zinc-500 rounded-sm uppercase tracking-wider border border-zinc-200/60 shrink-0">
          {type}
        </span>
      </div>
    </a>
  );
}

function TeamListRow({ member }: { member: Person }) {
  return (
    <div
      className="group flex items-center justify-between py-4 hover:bg-surface-subtle transition-all duration-300 px-4 border-b border-border-subtle/30 last:border-b-0"
    >
      <div className="flex items-center gap-4 flex-grow min-w-0">
        <div className="relative w-8 h-8 overflow-hidden bg-zinc-100 rounded-full border border-border-subtle grayscale group-hover:grayscale-0 transition-all shrink-0">
          <Image src={member.cover_image} alt={member.name} fill className="object-cover" />
        </div>
        <div className="flex flex-col gap-1 truncate">
          <h3 className="text-base font-bold text-brand group-hover:text-accent tracking-tight truncate">
            {member.name}
          </h3>
          <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-wider truncate">
            {member.role}
          </span>
        </div>
      </div>
      {member.affiliation && (
        <span className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest hidden sm:block ml-4 shrink-0">
          {member.affiliation}
        </span>
      )}
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="text-center py-16 border border-dashed border-border-subtle rounded-md bg-surface-subtle/10 max-w-xl mx-auto">
      <h3 className="text-sm font-bold text-brand mb-1">No {label} Found</h3>
      <p className="text-xs text-text-muted max-w-xs mx-auto font-medium">
        Profiles under this category are pending synchronization.
      </p>
    </div>
  );
}

function CollaboratorCard({ member }: { member: Person }) {
  const getCollaboratorTypeInfo = (type?: string) => {
    if (!type) return null;
    if (type === 'Academy (Internal)') {
      return {
        name: 'Academy (Internal)',
        icon: '🏫',
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200/60'
      };
    }
    if (type === 'Academy (External)') {
      return {
        name: 'Academy (External)',
        icon: '🎓',
        color: 'bg-blue-50 text-blue-700 border-blue-200/60'
      };
    }
    if (type === 'Industry') {
      return {
        name: 'Industry',
        icon: '🏢',
        color: 'bg-purple-50 text-purple-700 border-purple-200/60'
      };
    }
    return null;
  };

  const typeInfo = getCollaboratorTypeInfo(member.collaborator_type);

  return (
    <Link
      href={`/team/${member.slug}`}
      className="bg-white border border-zinc-200/60 rounded-xl overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all duration-300 flex flex-col h-full group text-left"
    >
      <div className="relative w-full aspect-[4/4.5] overflow-hidden bg-zinc-50 border-b border-zinc-100 shrink-0">
        <Image
          src={member.cover_image}
          alt={member.name}
          fill
          sizes="(max-w-768px) 100vw, 300px"
          className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.02] transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-1 items-end z-10">
          {member.affiliation && (
            <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-black/75 backdrop-blur-xs text-white rounded-sm border border-white/10 uppercase tracking-wider leading-none">
              {member.affiliation}
            </span>
          )}
          {member.participatedProjects && member.participatedProjects.map((proj, idx) => (
            <span 
              key={idx} 
              className="text-[9px] font-mono font-bold px-2 py-0.5 bg-accent/90 backdrop-blur-xs text-white rounded-sm border border-accent/20 uppercase tracking-wider leading-none shadow-sm"
            >
              {proj}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow gap-2 justify-between">
        <div className="space-y-2">
          {typeInfo && (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold border w-fit leading-none ${typeInfo.color}`}
            >
              <span>{typeInfo.icon}</span>
              <span>{typeInfo.name}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 mt-1">
            <h3 className="text-base font-bold text-zinc-900 leading-snug group-hover:text-accent transition-colors duration-300">
              {member.name}
            </h3>
            {member.scholar_url && (
              <span 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  window.open(member.scholar_url, '_blank');
                }}
                className="text-zinc-400 hover:text-accent transition-colors duration-300 shrink-0 cursor-pointer"
                aria-label="Scholar Profile"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </span>
            )}
          </div>

          <p className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-wider">
            {member.role}
          </p>

          <p className="text-sm text-zinc-600 leading-relaxed font-medium line-clamp-3">
            {member.bio}
          </p>
        </div>

        {member.expertise && member.expertise.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100">
            {member.expertise.map((exp, idx) => (
              <span key={idx} className="text-[9px] font-mono font-bold px-1.5 py-0.5 border border-zinc-200/60 text-zinc-500 rounded-sm bg-zinc-50 uppercase tracking-wider">
                {exp}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
