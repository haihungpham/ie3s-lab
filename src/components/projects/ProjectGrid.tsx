"use client";

import { useState, useMemo } from 'react';
import { Project } from '@/types/project';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  initialProjects: Project[];
}

export default function ProjectGrid({ initialProjects }: ProjectGridProps) {
  const [filter, setFilter] = useState<string>("All");

  // A tag used by a single project isn't a useful filter, so only shared ones are offered.
  const sharedTags = useMemo(() => {
    const counts = new Map<string, number>();
    initialProjects.forEach(p => p.tags?.forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts].filter(([, count]) => count > 1).map(([tag]) => tag).sort();
  }, [initialProjects]);

  const filteredProjects = filter === "All" ? initialProjects : initialProjects.filter(p => p.tags?.includes(filter));

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {["All", ...sharedTags].map((tag) => (
          <button key={tag} type="button" onClick={() => setFilter(tag)} aria-pressed={filter === tag} className="filter-button">
            {tag}
          </button>
        ))}
        <p role="status" className="w-full pt-2 text-small text-text-muted md:ml-auto md:w-auto md:pt-0">
          Showing {filteredProjects.length} of {initialProjects.length} projects
        </p>
      </div>

      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
