'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Publication } from '@/types/publication';

export default function PublicationCard({ pub }: { pub: Publication }) {
  const [isAbstractOpen, setIsAbstractOpen] = useState(false);

  return (
    <div className="tech-card p-4 md:p-6 flex flex-col sm:flex-row items-start gap-6 hover:bg-surface-subtle transition-colors group">
      {/* Left: Thumbnail */}
      <div className="w-full sm:w-32 aspect-square relative overflow-hidden rounded-sm bg-zinc-100 border border-border-subtle shrink-0">
        <Image 
          src={pub.image}
          alt={pub.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>

      {/* Right: Info */}
      <div className="flex flex-col flex-grow gap-1">
        <h2 className="text-[18.5px] font-bold text-brand leading-snug tracking-tight group-hover:underline decoration-brand/20">
          {pub.title}
        </h2>
        
        <p className="text-[13.5px] text-brand/70 font-semibold tracking-tight">
          {pub.authors}
        </p>
        
        <p className="text-[12.5px] text-brand/50 font-medium tracking-tight">
          {pub.venue} &bull; {pub.year}
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          <a 
            href={pub.doi} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-widest text-brand hover:bg-white hover:border-brand transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            Link
          </a>

          {pub.code && (
            <a 
              href={pub.code} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-widest text-brand hover:bg-white hover:border-brand transition-all shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              Code
            </a>
          )}

          {pub.abstract && (
            <button 
              onClick={() => setIsAbstractOpen(!isAbstractOpen)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 border rounded-md text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm ${
                isAbstractOpen 
                ? 'bg-brand text-white border-brand' 
                : 'border-border-subtle text-brand hover:bg-white hover:border-brand'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
              Abstract
              <svg className={`transition-transform duration-300 ${isAbstractOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          )}
        </div>

        {/* Abstract Expansion */}
        {isAbstractOpen && pub.abstract && (
          <div className="mt-4 p-5 bg-brand/5 border-l-2 border-brand rounded-r-md animate-in fade-in slide-in-from-top-2 duration-300">
             <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-brand mb-2">abstract.</h4>
             <p className="text-[15.5px] text-brand/80 font-medium leading-relaxed ">
               "{pub.abstract}"
             </p>
          </div>
        )}
      </div>
    </div>
  );
}
