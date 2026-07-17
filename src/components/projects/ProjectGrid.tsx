"use client";

import { useState, useMemo } from 'react';
import { Project } from '@/types/project';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  initialProjects: Project[];
}

export default function ProjectGrid({ initialProjects }: ProjectGridProps) {
  const [filter, setFilter] = useState<string>("All");
  
  // Extract all unique tags for filtering
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    initialProjects.forEach(p => p.tags.forEach(t => tags.add(t)));
    return ["All", ...Array.from(tags)].sort();
  }, [initialProjects]);

  // Handle filtration logic
  const filteredProjects = useMemo(() => {
    let result = initialProjects;
    if (filter !== "All") {
      result = initialProjects.filter(p => p.tags.includes(filter));
    }
    // Limit to 6 cards as requested
    return result.slice(0, 6);
  }, [initialProjects, filter]);

  return (
    <div className="space-y-16">
      {/* Filtration System */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-border-subtle overflow-hidden relative">
        <div className="flex flex-wrap items-center gap-3">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-1.5 text-[10px] font-mono font-bold uppercase tracking-widest rounded-full transition-all duration-300 border ${
                filter === tag 
                  ? 'bg-brand text-white border-brand shadow-lg shadow-brand/10' 
                  : 'bg-zinc-50 text-zinc-400 border-zinc-100 hover:border-brand hover:text-brand'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
        
        <div className="flex items-center gap-4 border-l border-border-subtle pl-8 hidden md:flex">
           <span className="text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-widest leading-none">
             Displaying {filteredProjects.length} of {initialProjects.length} Projects
           </span>
        </div>
      </div>

      {/* High-Fidelity Technical Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div className="py-24 text-center border-2 border-dashed border-zinc-100 rounded-lg">
             <p className="text-zinc-400 font-mono text-sm tracking-widest uppercase ">No technical case studies found for this domain.</p>
          </div>
        )}
      </div>

      {/* Expansion Call-out (If more than 6 exist) */}
      {initialProjects.length > 6 && (
        <div className="pt-12 text-center">
            <p className="text-[10px] font-mono font-bold text-zinc-300 uppercase tracking-widest ">
              Indexing active... More technical payloads available in the laboratory archive.
            </p>
        </div>
      )}
    </div>
  );
}
