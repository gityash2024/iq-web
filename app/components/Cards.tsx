import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3, ArrowRight } from 'lucide-react';
import { cases, insights } from '../data/site';
import { Artwork, type Motif } from './Artwork';
export type Story = (typeof cases)[number] | (typeof insights)[number];
const motifs: Record<Story['slug'], Motif> = {
  'case-radiology-triage': 'triage',
  'case-clinician-loop': 'sign',
  'case-multi-site': 'network',
  'case-longitudinal': 'tracking',
  'case-calcium': 'pulse',
  'case-drift': 'monitoring',
  'insight-explainable-ai': 'explain',
  'insight-trust-feature': 'trust',
  'insight-human-oversight': 'oversight',
  'insight-drift-monitoring': 'drift',
  'insight-dicom-sr': 'dicom',
  'insight-saliency-attention': 'compare',
};
const caseVisuals: Record<string, string> = {
  'case-radiology-triage': '/studio/cases/radiology-triage.png',
  'case-clinician-loop': '/studio/cases/clinician-loop.png',
  'case-multi-site': '/studio/cases/multi-site.png',
  'case-longitudinal': '/studio/cases/longitudinal.png',
  'case-calcium': '/studio/cases/calcium.png',
  'case-drift': '/studio/cases/drift.png',
};
const insightVisuals: Record<string, string> = {
  'insight-explainable-ai': '/studio/insights/explainable-ai.png',
  'insight-trust-feature': '/studio/insights/trust-feature.png',
  'insight-human-oversight': '/studio/insights/human-oversight.png',
  'insight-drift-monitoring': '/studio/insights/drift-monitoring.png',
  'insight-dicom-sr': '/studio/insights/dicom-sr.png',
  'insight-saliency-attention': '/studio/insights/saliency-attention.png',
};
export function StoryArt({ item }: { item: Story }) {
  if ('metric' in item) {
    return (
      <div className="case-story-visual">
        <Image src={caseVisuals[item.slug]} fill sizes="(max-width: 740px) 92vw, 46vw" alt="" />
      </div>
    );
  }
  if (insightVisuals[item.slug]) {
    return (
      <div className="insight-story-visual">
        <Image src={insightVisuals[item.slug]} fill sizes="(max-width: 740px) 92vw, 46vw" alt="" />
      </div>
    );
  }
  return <Artwork motif={motifs[item.slug]} />;
}
export function StoryMeta({ item }: { item: Story }) {
  return (
    <div className="story-meta">
      <b>{item.category}</b>
      <span>{'modality' in item ? item.modality : item.date}</span>
      <span>
        <Clock3 size={14} />
        {item.read.toLowerCase()}
      </span>
    </div>
  );
}
export function StoryCard({ item, featured = false, cover, enter }: { item: Story; featured?: boolean; cover?: string; enter?: 'left' | 'right' }) {
  const isCase = 'metric' in item;
  const visual = isCase ? caseVisuals[item.slug] : cover ?? insightVisuals[item.slug];
  return (
    <Link className={featured ? 'feature' : 'tile'} data-enter={enter} href={'/' + item.slug + '/'}>
      <div className="tile-art">
        {visual ? <Image className="story-cover" src={visual} fill sizes="(max-width: 740px) 92vw, (max-width: 1100px) 45vw, 32vw" alt="" /> : <StoryArt item={item} />}
      </div>
      <div className="tile-copy">
        {isCase && (
          <div className="result">
            <strong>{item.metric}</strong>
            {item.metricLabel}
          </div>
        )}
        {featured && <div className="featured-label">Featured {isCase ? 'case study' : 'article'}</div>}
        <StoryMeta item={item} />
        {featured ? <h2>{item.title}</h2> : <h3>{item.title}</h3>}
        <p>{item.description}</p>
        <span className="more">
          {isCase ? 'Read case study' : 'Read article'} {featured ? <ArrowRight /> : <ArrowUpRight />}
        </span>
      </div>
    </Link>
  );
}
export function StoryGrid({ items, illustrated = false }: { items: readonly Story[]; illustrated?: boolean }) {
  return (
    <div className="tiles">
      {items.map((item, index) => (
        <StoryCard
          item={item}
          key={item.slug}
          enter={index % 2 === 0 ? 'left' : 'right'}
          cover={illustrated ? `/studio/home/${item.slug}.webp${['insight-explainable-ai', 'insight-trust-feature', 'insight-human-oversight'].includes(item.slug) ? '?v=4k' : ''}` : undefined}
        />
      ))}
    </div>
  );
}
