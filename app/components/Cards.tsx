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
export function StoryArt({ item }: { item: Story }) {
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
export function StoryCard({ item, featured = false, cover }: { item: Story; featured?: boolean; cover?: string }) {
  const isCase = 'metric' in item;
  return (
    <Link className={featured ? 'feature' : 'tile'} href={'/' + item.slug + '/'}>
      <div className="tile-art">
        {cover ? <Image className="story-cover" src={cover} width={506} height={504} alt="" /> : <StoryArt item={item} />}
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
      {items.map((item) => (
        <StoryCard item={item} key={item.slug} cover={illustrated ? '/studio/home/' + item.slug + '.webp' : undefined} />
      ))}
    </div>
  );
}
