'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Position {
  id: string;
  title: string;
  type: string;
  deadline: string;
  summary: string;
  requirements: string[];
  image: string;
}

export default function PositionCard({ pos }: { pos: Position }) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  return (
    <div className="tech-card p-4 md:p-6 flex flex-col sm:flex-row items-start gap-6 hover:bg-surface-subtle transition-colors group">
      {/* Left: Thumbnail */}
      <div className="w-full sm:w-32 aspect-square relative overflow-hidden rounded-sm bg-zinc-100 border border-border-subtle shrink-0">
        <Image 
          src={pos.image}
          alt={pos.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>

      {/* Right: Info */}
      <div className="flex flex-col flex-grow gap-1">
        <h2 className="text-[18.5px] font-bold text-brand leading-snug tracking-tight uppercase group-hover:underline decoration-brand/20">
          {pos.title}
        </h2>
        
        <p className="text-[13.5px] text-text-muted font-medium">
          {pos.type}
        </p>
        
        <p className="text-[13.5px] text-text-muted font-light">
          Deadline: {pos.deadline}
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          <Link 
            href="/get-involved" 
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-widest text-text-body hover:bg-white hover:border-brand transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
            Apply
          </Link>

          <button 
            onClick={() => setIsDetailsOpen(!isDetailsOpen)}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 border rounded-md text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm ${
              isDetailsOpen 
              ? 'bg-brand text-white border-brand' 
              : 'border-border-subtle text-text-body hover:bg-white hover:border-brand'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Details
            <svg className={`transition-transform duration-300 ${isDetailsOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>

        {/* Details Expansion */}
        {isDetailsOpen && (
          <div className="mt-4 p-5 bg-brand/5 border-l-2 border-brand rounded-r-md animate-in fade-in slide-in-from-top-2 duration-300 space-y-4">
             <div>
                <h4 className="text-[10px] font-mono font-black uppercase tracking_widest text-brand mb-2">objective.</h4>
                <p className="text-[15.5px] text-brand/80 font-medium leading-relaxed ">
                  &quot;{pos.summary}&quot;
                </p>
             </div>
             <div>
                <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-brand mb-2">prerequisites.</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                   {pos.requirements.map((req, i) => (
                      <li key={i} className="flex gap-3 text-[12px] text-brand/70 font-bold uppercase tracking-widest border-l border-brand/20 pl-4 py-0.5">
                         {req}
                      </li>
                   ))}
                </ul>
             </div>
          </div>
        )}
      </div>
    </div>
  );
}
