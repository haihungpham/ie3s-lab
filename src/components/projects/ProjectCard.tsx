import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types/project';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link 
      href={`/projects/${project.slug}`} 
      className="tech-card group flex flex-col bg-white border border-border-subtle rounded-xl overflow-hidden hover:shadow-xl transition-all duration-500 h-full"
    >
      {/* Top: Image Area with Overlays */}
      <div className="relative aspect-video overflow-hidden border-b border-border-subtle grayscale group-hover:grayscale-0 transition-all duration-1000">
        <Image 
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-1000"
        />
        
        {/* Category Pill (Top-Left) */}
        <div className="absolute top-4 left-4">
           <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-[10px] font-mono font-black text-black uppercase tracking-widest shadow-sm">
             {project.category}
           </span>
        </div>

        {/* Status Pill (Top-Right) */}
        <div className="absolute top-4 right-4">
           <span className="px-3 py-1 bg-brand text-white rounded-full text-[9px] font-black uppercase tracking-widest shadow-md">
             {project.status.toUpperCase()}
           </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-8 flex flex-col flex-grow">
        {/* Legacy Metadata Row */}
        <div className="flex justify-between items-center text-[10.5px] font-mono text-zinc-400 font-bold uppercase tracking-[0.2em] mb-4">
           <span>{project.year}</span>
           <span>#PROJECT-{project.id.split('-').pop()?.toUpperCase()}</span>
        </div>

        {/* Title */}
        <h3 className="text-[22px] font-black text-brand leading-[1.2] mb-4 group-hover:text-black transition-colors">
          {project.title}
        </h3>

        {/* Summary */}
        <p className="text-zinc-400 text-[15px] font-medium leading-relaxed italic mb-8">
          {project.summary}
        </p>

        {/* Technical Metadata */}
        <div className="mt-auto space-y-6">
           <div className="w-full h-px bg-zinc-100" />
           
           {/* Lead */}
           <div>
              <h4 className="text-[10px] font-mono font-black text-brand uppercase tracking-widest mb-1.5">LEAD</h4>
              <p className="text-[14px] text-zinc-500 font-medium">{project.lead}</p>
           </div>

           {/* Partners */}
           <div>
              <h4 className="text-[10px] font-mono font-black text-brand uppercase tracking-widest mb-2.5">PARTNERS</h4>
              <div className="flex flex-wrap gap-2">
                 {project.partners.map(partner => (
                   <span 
                     key={partner} 
                     className="px-2.5 py-1 bg-zinc-50 border border-zinc-100 text-[10px] font-bold text-zinc-400 uppercase tracking-wider"
                   >
                     {partner}
                   </span>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </Link>
  );
}
