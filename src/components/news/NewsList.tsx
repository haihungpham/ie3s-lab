'use client';

import { useState, useMemo } from 'react';
import { NewsItem } from '@/types/news';
import { Person } from '@/types/person';
import NewsRow from './NewsRow';
import NewsCard from './NewsCard';

interface NewsListProps {
  items: NewsItem[];
  authors: Person[];
}

export default function NewsList({ items, authors }: NewsListProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(items.map(item => item.category).filter((c): c is string => !!c))];
    return cats;
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.summary.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [items, activeCategory, searchQuery]);

  return (
    <div className="w-full min-h-[600px]">
      {/* Search & Filter Header - Minimalist */}
      <div className="flex flex-col lg:flex-row justify-between items-center pb-12 gap-6 bg-transparent">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest transition-all ${
                activeCategory === cat
                ? 'bg-brand text-white shadow-md shadow-brand/10 scale-105'
                : 'bg-white text-zinc-400 border border-border-subtle hover:border-brand/40 hover:text-brand'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & View Toggle Group */}
        <div className="flex items-center gap-4 w-full lg:w-auto">
          {/* Search Input */}
          <div className="relative flex-grow lg:w-72 group">
            <input
              type="text"
              placeholder="Search research log..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-border-subtle rounded-md py-2.5 pl-10 pr-4 text-xs font-mono text-zinc-500 placeholder-zinc-300 focus:outline-none focus:ring-1 focus:ring-brand/20 focus:border-brand transition-all"
            />
            <svg className="absolute left-3 top-3 w-4 h-4 text-zinc-300 group-focus-within:text-brand transition-colors" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>

          {/* View Toggle (Contextual Single Icon) */}
          <button 
            onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')}
            className="flex items-center justify-center w-10 h-10 bg-surface-subtle border border-border-subtle rounded-md text-zinc-500 hover:text-brand hover:border-brand/40 transition-all group/toggle"
            title={viewMode === 'list' ? 'Switch to Grid Gallery' : 'Switch to List Ledger'}
          >
             {viewMode === 'list' ? (
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/toggle:scale-110 transition-transform"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
             ) : (
               <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/toggle:scale-110 transition-transform"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
             )}
          </button>
        </div>
      </div>

      {/* List Container - Conditional Rendering */}
      {viewMode === 'list' ? (
        <div className="flex flex-col border-t border-border-subtle animate-in fade-in duration-500">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <NewsRow 
                key={item.id} 
                item={{
                  id: item.id,
                  title: item.title,
                  slug: item.slug,
                  date: item.date,
                  category: item.category || 'General',
                  authorId: item.authorId
                }} 
                author={authors.find(a => a.id === item.authorId)}
              />
            ))
          ) : (
            <NoResults />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in-95 duration-500">
          {filteredItems.length > 0 ? (
            filteredItems.map(item => (
              <NewsCard 
                key={item.id} 
                item={item as any} 
                author={authors.find(a => a.id === item.authorId)}
              />
            ))
          ) : (
            <div className="col-span-full">
              <NoResults />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NoResults() {
  return (
    <div className="py-32 text-center border-b border-border-subtle w-full">
      <p className="text-zinc-400 font-mono text-xs uppercase tracking-widest ">No matching research logs found</p>
    </div>
  );
}
