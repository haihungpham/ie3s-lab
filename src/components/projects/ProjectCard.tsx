import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle">
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 620px"
          className="photo"
        />
      </div>

      <div className="flex flex-grow flex-col pt-5">
        <p className="text-meta text-text-muted">
          {project.category}, <span className="font-medium text-accent-dark">{project.status}</span>
        </p>
        <h3 className="mt-1.5 text-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline">
          {project.title}
        </h3>
        <p className="mt-3 line-clamp-3 text-small text-text-muted">{project.summary}</p>

        <dl className="mt-5 grid grid-cols-[5.5rem_1fr] gap-y-1.5 border-t border-border-subtle pt-4 text-small">
          <dt className="text-text-muted">Lead</dt>
          <dd className="font-medium text-brand">{project.lead.name}</dd>
          {project.metadata?.funding && (
            <>
              <dt className="text-text-muted">Funding</dt>
              <dd className="font-medium text-brand">{project.metadata.funding}</dd>
            </>
          )}
          <dt className="text-text-muted">Partners</dt>
          <dd className="font-medium text-brand">{project.partners.join(', ')}</dd>
        </dl>
      </div>
    </Link>
  );
}
