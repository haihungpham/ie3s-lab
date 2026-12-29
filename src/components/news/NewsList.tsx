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

  const authorOf = (item: NewsItem) => authors.find(a => a.id === item.authorId);

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat} type="button" onClick={() => setActiveCategory(cat)} aria-pressed={activeCategory === cat} className="filter-button">
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="search"
            aria-label="Search news"
            placeholder="Search news"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="min-h-11 min-w-0 flex-grow rounded-md border border-border-strong bg-white px-4 text-base text-brand placeholder:text-text-muted lg:w-64"
          />
          <button type="button" onClick={() => setViewMode(viewMode === 'list' ? 'grid' : 'list')} className="filter-button shrink-0">
            {viewMode === 'list' ? 'Show pictures' : 'Show as list'}
          </button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p className="border-t border-border-subtle py-12 text-text-muted">No news matches your search.</p>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-border-subtle border-y border-border-subtle">
          {filteredItems.map(item => <NewsRow key={item.id} item={item} author={authorOf(item)} />)}
        </div>
      ) : (
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map(item => <NewsCard key={item.id} item={item} author={authorOf(item)} />)}
        </div>
      )}
    </div>
  );
}
