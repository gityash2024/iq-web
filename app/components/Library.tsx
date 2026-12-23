'use client';
import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { cases, insights } from '../data/site';
import { StoryCard, StoryGrid } from './Cards';
const names: Record<string, string> = {
  MLOPS: 'MLOps',
  'EXPLAINABLE AI': 'Explainable AI',
  'RESPONSIBLE AI': 'Responsible AI',
};
export function Library({ clinical = false }: { clinical?: boolean }) {
  const [query, setQuery] = useState(''),
    [category, setCategory] = useState('All');
  const data = clinical ? cases : insights;
  const options = ['All', ...new Set(data.map((i) => i.category))];
  const results = data.filter(
    (i) =>
      (category === 'All' || i.category === category) &&
      [i.title, i.category, i.description, 'modality' in i ? i.modality : i.by]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  const full = category === 'All' && !query.trim();
  return (
    <div className="library">
      <div className="tools">
        <div className="filters">
          {options.map((o) => (
            <button key={o} aria-pressed={category === o} onClick={() => setCategory(o)}>
              {names[o] || o[0] + o.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={17} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search library"
            placeholder={clinical ? 'Search case studies' : 'Search articles'}
          />
        </label>
      </div>
      {full && <StoryCard item={results[0]} featured />}
      <div aria-live="polite" className="sr">
        {results.length} results
      </div>
      {results.length ? (
        <StoryGrid items={full ? results.slice(1) : results} />
      ) : (
        <div className="empty">
          <h2>No matching {clinical ? 'case studies' : 'articles'}</h2>
          <button
            className="more"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Clear filters <X />
          </button>
        </div>
      )}
    </div>
  );
}
