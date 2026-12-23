'use client';
import { useState } from 'react';
import { ArrowUpRight, MapPin, Clock3, Wallet } from 'lucide-react';
import { jobs } from '../data/site';
export function Openings() {
  const [filter, setFilter] = useState('All');
  const list = jobs.filter((j) => filter === 'All' || j.category === filter);
  return (
    <>
      <div className="filters">
        {['All', ...new Set(jobs.map((j) => j.category))].map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {list.map((j) => (
          <div key={j.title} className="job">
            <div>
              <small>{j.team}</small>
              <h3>{j.title}</h3>
              <p>{j.body}</p>
              <div className="job-meta">
                <span>
                  <MapPin />
                  {j.location}
                </span>
                <span>
                  <Clock3 />
                  {j.type}
                </span>
                <span>
                  <Wallet />
                  {j.pay}
                </span>
              </div>
            </div>
            <a
              className="button secondary apply-coming-soon"
              href="#"
              aria-label={`Apply for ${j.title} — coming soon`}
              onClick={(event) => event.preventDefault()}
            >
              <span className="apply-label">Apply <ArrowUpRight size={17} /></span>
              <span className="coming-soon-label" aria-hidden="true">Coming soon</span>
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
