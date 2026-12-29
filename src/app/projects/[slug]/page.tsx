import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import fs from "fs";
import path from "path";
import { getProjects } from "@/lib/data";
import ProjectCard from "@/components/projects/ProjectCard";

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await getProjects();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Get related projects (same category, excluding current)
  const relatedProjects = projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, 3);



  return (
    <div className="bg-surface-base min-h-screen text-text-body">
      {/* 1. Hero */}
      <section className="pt-32 pb-20 bg-surface-subtle border-b border-border-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <Link href="/projects" className="text-[11px] font-mono font-bold tracking-[0.2em] text-text-muted hover:text-accent transition-colors flex items-center gap-2 uppercase">
                <span className="text-lg">←</span> Project Archive
              </Link>
              <div>
                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent-muted border border-accent/20 rounded-full text-[10px] font-mono font-black text-accent-dark tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                    {project.status}
                  </div>
                  <span className="text-[11px] font-mono font-bold text-text-muted tracking-widest uppercase opacity-60">
                    INDEX: #{project.id.split('-').pop()?.toUpperCase()}
                  </span>
                </div>
                <h1 className="text-5xl md:text-7xl font-display font-black text-brand leading-[0.9] tracking-tighter mb-10">
                  {project.title}
                </h1>
                <p className="text-lg md:text-xl font-medium leading-relaxed text-text-muted max-w-2xl">
                  {project.summary}
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border-subtle shadow-2xl grayscale hover:grayscale-0 transition-all duration-[1500ms]">
              <Image src={project.heroImage} alt={project.title} fill className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Metadata ribbon */}
      <section className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md border-b border-border-subtle py-5">
        <div className="container-technical">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Deployment</span>
              <span className="text-[15px] font-black text-brand">{project.year}</span>
            </div>
            <div className="space-y-1.5 border-l border-border-subtle pl-10">
              <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Maturity (TRL)</span>
              <div className="flex items-center gap-3">
                <span className="text-[15px] font-black text-brand">{project.trl}</span>
                <div className="h-1 w-12 bg-zinc-100 rounded-full overflow-hidden">
                  <div className="h-full bg-accent" style={{ width: `${(project.trl / 9) * 100}%` }} />
                </div>
              </div>
            </div>
            <div className="space-y-1.5 border-l border-border-subtle pl-10">
              <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Domain</span>
              <span className="text-[15px] font-black text-brand uppercase tracking-tight">{project.category}</span>
            </div>
            <div className="space-y-1.5 border-l border-border-subtle pl-10">
              <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Principal Lead</span>
              <div className="flex flex-col gap-1">
                {project.lead.name.split(',').map((name, i) => (
                  <span key={i} className="text-[15px] font-black text-brand leading-none block">{name.trim()}</span>
                ))}
              </div>
            </div>
            {project.metadata?.funding && (
              <div className="space-y-1.5 border-l border-border-subtle pl-10">
                <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Funding</span>
                <span className="text-[15px] font-black text-brand">{project.metadata.funding}</span>
              </div>
            )}
            <div className="space-y-1.5 border-l border-border-subtle pl-10">
              <span className="text-[10px] font-mono font-bold text-text-muted uppercase tracking-[0.4em] block">Active Span</span>
              <span className="text-[15px] font-black text-brand">{project.duration || 'Ongoing'}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-technical py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-16">
            {/* 3. Challenge statement */}
            <section id="challenge">
              <div className="p-8 bg-white border border-border-subtle rounded-2xl shadow-sm">
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-accent mb-3">THE CHALLENGE</h2>
                <div className="w-8 h-0.5 bg-accent mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  {/* Left: Problem text */}
                  <p className="text-[17px] font-bold text-brand leading-relaxed">
                    {project.problem}
                  </p>
                  {/* Right: Challenge labels grid */}
                  {project.challengeLabels && (
                    <div className="grid grid-cols-2 gap-3">
                      {project.challengeLabels.map((label, i) => {
                        const colorMap: Record<string, string> = {
                          orange: 'text-orange-400 border-orange-200 bg-orange-50',
                          red: 'text-red-400 border-red-200 bg-red-50',
                          amber: 'text-amber-500 border-amber-200 bg-amber-50',
                          blue: 'text-blue-400 border-blue-200 bg-blue-50',
                          accent: 'text-accent border-accent/30 bg-accent/5',
                        };
                        const colorClass = colorMap[label.color] ?? 'text-zinc-500 border-border-subtle bg-white';
                        return (
                          <div key={i} className={`flex items-center gap-2 px-3 py-2.5 border rounded-xl shadow-sm ${colorClass}`}>
                            <div className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest leading-tight">{label.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 3.1 Solution statement */}
            <section id="solution">
              <div className="p-8 bg-accent/5 border border-accent/20 rounded-2xl shadow-sm">
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-accent mb-3">THE SOLUTION</h2>
                <div className="w-8 h-0.5 bg-accent mb-8" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  {/* Left: Solution text */}
                  <p className="text-[17px] font-bold text-accent-dark leading-relaxed">
                    {project.solution}
                  </p>
                  {/* Right: Circular framework diagram */}
                  {project.solutionNodes && (
                    <div className="flex items-center justify-center">
                      <div className="relative w-52 h-52">
                        {/* Center label */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center px-2">
                            <p className="text-[8px] font-mono font-black text-accent-dark uppercase tracking-widest leading-tight">DIGITAL TWIN<br/>FRAMEWORK</p>
                          </div>
                        </div>
                        {/* Circular arrows SVG */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
                          <circle cx="100" cy="100" r="68" fill="none" stroke="#40BA8D" strokeWidth="1" strokeDasharray="4 4" opacity="0.3"/>
                          <path d="M100 32 A68 68 0 0 1 168 100" fill="none" stroke="#40BA8D" strokeWidth="1.5" markerEnd="url(#arrow2)"/>
                          <path d="M168 100 A68 68 0 0 1 100 168" fill="none" stroke="#40BA8D" strokeWidth="1.5" markerEnd="url(#arrow2)"/>
                          <path d="M100 168 A68 68 0 0 1 32 100" fill="none" stroke="#40BA8D" strokeWidth="1.5" markerEnd="url(#arrow2)"/>
                          <path d="M32 100 A68 68 0 0 1 100 32" fill="none" stroke="#40BA8D" strokeWidth="1.5" markerEnd="url(#arrow2)"/>
                          <defs>
                            <marker id="arrow2" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
                              <path d="M0,0 L0,6 L6,3 z" fill="#40BA8D"/>
                            </marker>
                          </defs>
                        </svg>
                        {/* 4 node labels from data */}
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white border border-accent/30 rounded-lg px-2 py-1 text-center shadow-sm w-28">
                          <div className="text-[7px] font-mono font-black text-accent-dark uppercase tracking-wide leading-tight">{project.solutionNodes[0]}</div>
                        </div>
                        <div className="absolute top-1/2 -right-10 -translate-y-1/2 bg-white border border-accent/30 rounded-lg px-2 py-1 text-center shadow-sm w-24">
                          <div className="text-[7px] font-mono font-black text-accent-dark uppercase tracking-wide leading-tight">{project.solutionNodes[1]}</div>
                        </div>
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white border border-accent/30 rounded-lg px-2 py-1 text-center shadow-sm w-28">
                          <div className="text-[7px] font-mono font-black text-accent-dark uppercase tracking-wide leading-tight">{project.solutionNodes[2]}</div>
                        </div>
                        <div className="absolute top-1/2 -left-10 -translate-y-1/2 bg-white border border-accent/30 rounded-lg px-2 py-1 text-center shadow-sm w-24">
                          <div className="text-[7px] font-mono font-black text-accent-dark uppercase tracking-wide leading-tight">{project.solutionNodes[3]}</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* 4. Strategic objectives */}
            <section id="objectives">
              <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-12">STRATEGIC OBJECTIVES</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {project.objectives.map((obj, i) => (
                  <div key={i} className="flex gap-6 items-start">
                    <span className="text-3xl font-display font-black text-accent leading-none">0{i+1}</span>
                    <p className="text-[15px] font-medium text-text-body leading-relaxed">{obj}</p>
                  </div>
                ))}
              </div>
            </section>



            {/* 6. Key deliverables */}
            <section id="deliverables">
              <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-6">KEY DELIVERABLES</h2>
              <div className="flex flex-col border-t border-border-subtle bg-white rounded-xl shadow-sm overflow-hidden">
                {project.outputs.map((output, i) => {
                  const isString = typeof output === 'string';
                  const label = isString ? output : output.label;
                  const isDone = isString ? false : output.status === 'done';

                  return (
                    <div key={i} className="group flex flex-col md:flex-row items-center justify-between py-6 border-b border-border-subtle last:border-b-0 hover:bg-surface-subtle px-8 transition-all duration-300">
                      {/* Left: Checkmark & Label */}
                      <div className="flex items-center gap-6 flex-grow min-w-0 pr-8">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-colors shadow-sm overflow-hidden">
                          {isDone ? (
                            <div className="w-full h-full bg-accent flex items-center justify-center text-white">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                          ) : (
                            <div className="w-full h-full border-2 border-border-subtle bg-surface-subtle rounded-full group-hover:border-accent/50 group-hover:bg-accent/10 transition-colors" />
                          )}
                        </div>
                        <h3 className={`text-[17px] font-bold transition-colors truncate tracking-tight ${isDone ? 'text-brand' : 'text-zinc-500 group-hover:text-brand'}`}>
                          {label}
                        </h3>
                      </div>

                      {/* Right: Status Pill */}
                      <div className="flex items-center mt-4 md:mt-0 shrink-0">
                        <span className={`px-4 py-1.5 border rounded-full text-[9px] font-mono font-bold uppercase tracking-widest transition-all ${isDone ? 'border-accent/30 text-accent bg-accent/5' : 'border-border-subtle text-zinc-400 group-hover:border-accent/40 group-hover:text-accent bg-white'}`}>
                          {isDone ? 'Completed' : 'On-going'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* 7. Publications / datasets / software */}
            <section id="resources" className="pt-16 border-t border-border-subtle">
              <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-12">REPOSITORY & INTEL</h2>
              <div className="space-y-4">
                {Object.entries(project.links).map(([key, value]) => value ? (
                  <a href={value} target="_blank" rel="noopener noreferrer" key={key} className="flex items-center justify-between p-6 border border-border-subtle rounded-xl hover:border-accent hover:bg-accent-muted transition-all group">
                    <div className="flex items-center gap-6">
                      <span className="text-[10px] font-mono font-black uppercase tracking-widest text-text-muted group-hover:text-accent-dark">{key}</span>
                      <span className="text-[15px] font-bold text-brand">{value.split('/').pop()}</span>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-300 group-hover:text-accent group-hover:translate-x-1 transition-all"><path d="M5 12h14m-7-7l7 7-7 7" /></svg>
                  </a>
                ) : null)}
                {!Object.values(project.links).some(v => v) && (
                  <div className="p-8 border-2 border-dashed border-border-subtle rounded-2xl text-center bg-surface-subtle/30">
                    <p className="text-text-muted font-mono text-[10px] uppercase tracking-[0.4em] opacity-60">Technical artifacts pending security clearance ▪ VinUni CEI</p>
                  </div>
                )}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-16">
            {/* 8. Team & governance */}
            <div className="bg-surface-subtle p-6 rounded-2xl border border-border-subtle relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 opacity-[0.03] -mr-16 -mt-16 bg-accent rounded-full pointer-events-none"></div>
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-10 relative z-10">TEAM & GOVERNANCE</h3>
              <div className="space-y-8 relative z-10">
                {/* PI First */}
                <div className="space-y-6">
                  {project.lead.name.split(',').map((name, idx) => {
                    const trimmedName = name.trim();
                    const roles = project.lead.role.split(',');
                    const trimmedRole = (roles[idx] || roles[0] || '').trim();
                    const initials = trimmedName.split(' ').map(n => n[0]).join('');
                    return (
                      <div key={idx} className="flex items-center gap-5 animate-in fade-in slide-in-from-bottom-1 duration-300">
                        <div className="w-14 h-14 bg-brand rounded-lg flex items-center justify-center text-white font-display font-black text-xl border-2 border-white shadow-lg shrink-0">
                          {initials}
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-black text-accent-dark uppercase tracking-[0.3em] block mb-1">
                            {idx === 0 ? 'Principal Investigator' : 'Co-Principal Investigator'}
                          </span>
                          <h4 className="text-base font-black text-brand leading-none">{trimmedName}</h4>
                          <p className="text-[10px] font-mono uppercase font-bold text-text-muted tracking-widest mt-1.5">{trimmedRole}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="w-full h-px bg-border-subtle" />

                {/* Team Members */}
                <div className="space-y-8">
                  {project.team.map((member, i) => (
                    <div key={i} className="flex items-center gap-5 group">
                      <div className="relative w-12 h-12 overflow-hidden bg-white rounded-lg border border-border-subtle grayscale group-hover:grayscale-0 transition-all shadow-sm">
                        {member.avatar ? (
                          <Image src={member.avatar} alt={member.name} fill className="object-cover" />
                        ) : (
                          <span className="absolute inset-0 flex items-center justify-center text-sm font-black text-brand" aria-hidden="true">
                            {member.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-[14px] font-bold text-brand leading-tight group-hover:underline">{member.name}</h4>
                        <p className="text-[10px] font-mono uppercase font-bold text-text-muted tracking-widest mt-1">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 9. Partners */}
            <div className="p-6">
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-8">CONSORTIUM</h3>
              <div className="grid grid-cols-2 gap-4">
                {project.partners.map(p => {
                  const filename = `${p.toLowerCase().replace(/[^a-z0-9]/g, '')}.png`;
                  const imagePath = path.join(process.cwd(), 'public', 'images', 'partners', filename);
                  const hasLogo = fs.existsSync(imagePath);
                  
                  return (
                    <div key={p} className="h-16 p-3 border border-border-subtle rounded-md bg-white flex items-center justify-center text-center hover:border-accent transition-colors shadow-sm">
                      {hasLogo ? (
                        <div className="relative w-full h-full opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
                           <Image src={`/images/partners/${filename}`} alt={p} fill className="object-contain" />
                        </div>
                      ) : (
                        <span className="text-[10px] font-mono font-black tracking-tighter text-brand">{p}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Card */}
            <div className="p-8 bg-brand text-white rounded-2xl shadow-2xl shadow-brand/20 space-y-6 relative overflow-hidden group">
                <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] pointer-events-none" style={{ background: 'radial-gradient(ellipse at center bottom, #40BA8D20 0%, transparent 70%)' }}></div>
                
                <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] opacity-40 relative z-10">Inquiry</h3>
                <p className="text-lg leading-snug font-medium relative z-10">Partner with us on this high-TRL industrial pilot.</p>
                <Link href="/get-involved" className="btn-secondary !bg-white !text-brand w-full !text-[11px] !py-4 font-black uppercase tracking-[0.2em] relative z-10 accent-glow">
                  Request Pilot Access
                </Link>
            </div>
          </aside>
        </div>

        {/* 10. Related projects */}
        {relatedProjects.length > 0 && (
          <section id="related" className="mt-20 pt-16 border-t border-border-subtle">
            <div className="flex justify-between items-end mb-16">
               <div className="space-y-4">
                 <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted">DOMAIN ARCHIVE</h2>
                 <h3 className="text-4xl font-display font-black text-brand tracking-tighter">Related Research</h3>
               </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {relatedProjects.map(p => (
                 <ProjectCard key={p.id} project={p} />
               ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}




