'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Course {
  id: string;
  title: string;
  level: string;
  instructor: string;
  description: string;
  semester: string;
  image: string;
  outcomes: string[];
  syllabusUrl: string;
}

export default function CourseCard({ course }: { course: Course }) {
  const [activeTab, setActiveTab] = useState<'about' | 'outcome' | null>(null);

  const toggleTab = (tab: 'about' | 'outcome') => {
    setActiveTab(activeTab === tab ? null : tab);
  };

  return (
    <div className="tech-card p-4 md:p-6 flex flex-col sm:flex-row items-start gap-6 hover:bg-surface-subtle transition-colors group">
      {/* Left: Thumbnail */}
      <div className="w-full sm:w-32 aspect-square relative overflow-hidden rounded-sm bg-zinc-100 border border-border-subtle shrink-0">
        <Image 
          src={course.image}
          alt={course.title}
          fill
          className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>

      {/* Right: Info */}
      <div className="flex flex-col flex-grow gap-1">
        <h2 className="text-[18.5px] font-bold text-brand leading-snug tracking-tight uppercase group-hover:underline decoration-brand/20">
          {course.title}
        </h2>
        
        <p className="text-[13.5px] text-text-muted font-medium">
          Lead Instructor: {course.instructor}
        </p>
        
        <p className="text-[13.5px] text-text-muted font-light">
          {course.semester} ▪ {course.level}
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          <Link 
            href="/get-involved" 
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-widest text-text-body hover:bg-white hover:border-brand transition-all shadow-sm group/btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-0.5 transition-transform"><path d="m16 13 5.223 3.482a.5.5 0 0 1 0 .836L16 21.333"/><path d="M5.594 13.9a11 11 0 0 1 18.18 2.348"/><path d="M2.777 7.167 2.24 2.167a.5.5 0 0 1 .832-.489L7.42 5.5"/><path d="M18.406 10.1a11 11 0 0 0-18.18-2.348"/></svg>
            Register
          </Link>

          <button 
            onClick={() => toggleTab('about')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 border rounded-md text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm ${
              activeTab === 'about' 
              ? 'bg-brand text-white border-brand' 
              : 'border-border-subtle text-text-body hover:bg-white hover:border-brand'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
            About
            <svg className={`transition-transform duration-300 ${activeTab === 'about' ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>

          <button 
            onClick={() => toggleTab('outcome')}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 border rounded-md text-[11px] font-bold uppercase tracking-widest transition-all shadow-sm ${
              activeTab === 'outcome' 
              ? 'bg-brand text-white border-brand' 
              : 'border-border-subtle text-text-body hover:bg-white hover:border-brand'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            Outcome
            <svg className={`transition-transform duration-300 ${activeTab === 'outcome' ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </button>

          <a 
            href={course.syllabusUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-border-subtle rounded-md text-[11px] font-bold uppercase tracking-widest text-text-body hover:bg-white hover:border-brand transition-all shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
            Syllabus
          </a>
        </div>

        {/* Expandable Content area */}
        {activeTab === 'about' && (
          <div className="mt-4 p-5 bg-brand/5 border-l-2 border-brand rounded-r-md animate-in fade-in slide-in-from-top-2 duration-300">
             <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-brand mb-2">about.</h4>
             <p className="text-[15.5px] text-brand/80 font-medium leading-relaxed ">
               &quot;{course.description}&quot;
             </p>
          </div>
        )}

        {activeTab === 'outcome' && (
          <div className="mt-4 p-5 bg-brand/5 border-l-2 border-brand rounded-r-md animate-in fade-in slide-in-from-top-2 duration-300">
             <h4 className="text-[10px] font-mono font-black uppercase tracking-widest text-brand mb-4">outcome.</h4>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.outcomes.map((outcome, i) => (
                   <li key={i} className="flex gap-3 text-[12px] text-brand/70 font-bold uppercase tracking-widest border-l border-brand/20 pl-4 py-0.5 ">
                      {outcome}
                   </li>
                ))}
             </ul>
          </div>
        )}
      </div>
    </div>
  );
}
