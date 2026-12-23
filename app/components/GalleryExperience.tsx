'use client';

import Image from 'next/image';
import { ArrowDown, Expand, Play, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Photo = { kind: 'photo'; src: string; title: string; detail: string };
type Film = { kind: 'video'; src: string; poster: string; title: string; detail: string };
type GalleryItem = Photo | Film;

function photo(file: string, title: string, detail: string): Photo {
  return { kind: 'photo', src: `/studio/home/${file}.webp`, title, detail };
}

const photos = [
  photo('insight-explainable-ai', 'Evidence in view', 'Explainable AI'),
  photo('case-radiology-triage', 'A faster first read', 'Radiology triage'),
  photo('insight-trust-feature', 'Designing for trust', 'Clinical trust'),
  photo('case-clinician-loop', 'The clinician loop', 'Product research'),
  photo('insight-human-oversight', 'Human oversight', 'Responsible AI'),
  photo('evidence-review-realistic', 'Review with context', 'Evidence review'),
  photo('worklist-realistic', 'Inside the reading room', 'Workflow design'),
  photo('decision', 'A clear decision', 'Decision support'),
  photo('reporting', 'From signal to report', 'Reporting'),
  photo('integration', 'Connecting the workflow', 'Integrations'),
  photo('triage', 'Prioritise what matters', 'Triage'),
  photo('analytics', 'Patterns become visible', 'Analytics'),
];

const domePhotos = [
  ...photos,
  photo('hero-evidence', 'Traceable evidence', 'Model output'),
  photo('clinical-consult', 'Clinical consultation', 'Clinical collaboration'),
  photo('optical-film', 'A closer look', 'Imaging systems'),
  photo('case-multi-site', 'One system, many sites', 'Deployment'),
  photo('imaging', 'The image stays central', 'Imaging intelligence'),
  photo('hero-intake', 'Scan intake', 'Data intake'),
];

const videos: Film[] = [
  ['Signals in motion', 'deeptek-hero-poster.jpg'],
  ['A calmer worklist', 'worklist-realistic.webp'],
  ['Built for the reading room', 'clinical-consult.webp'],
  ['The evidence layer', 'evidence-review-realistic.webp'],
  ['From scan to sign-off', 'reporting.webp'],
  ['People in the loop', 'case-clinician-loop.webp'],
].map(([title, poster]) => ({
  kind: 'video',
  src: '/studio/home/deeptek-hero.mp4',
  poster: `/studio/home/${poster}`,
  title,
  detail: 'Sample film',
}));

const archive = [
  photos[0], videos[0], photos[2], videos[1], photos[4], photos[5], videos[2],
  photos[7], videos[3], photos[9], photos[10], videos[4], videos[5], photos[11],
];

function Lightbox({ item, onClose }: { item: GalleryItem; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="gallery-lightbox"
      aria-labelledby="gallery-media-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="gallery-lightbox-inner">
        <button className="gallery-close" type="button" onClick={onClose} aria-label="Close media">
          <X size={20} />
        </button>
        <div className="gallery-lightbox-media">
          {item.kind === 'video' ? (
            <video className="gallery-media" src={item.src} controls autoPlay playsInline preload="metadata" aria-label={item.title} />
          ) : (
            <Image className="gallery-media" src={item.src} alt={item.title} fill sizes="90vw" />
          )}
        </div>
        <div className="gallery-lightbox-copy">
          <span>{item.detail}</span>
          <h2 id="gallery-media-title">{item.title}</h2>
        </div>
      </div>
    </dialog>
  );
}

function CircularGallery({ onOpen }: { onOpen: (item: Photo) => void }) {
  const [active, setActive] = useState(0);

  return (
    <div className="gallery-circular-wrap">
      <div className="gallery-circular">
        {[-2, -1, 0, 1, 2].map((offset) => {
          const index = (active + offset + photos.length) % photos.length;
          const item = photos[index];
          const distance = Math.abs(offset);
          const focused = offset === 0;
          return (
            <button
              key={`${item.src}-${offset}`}
              type="button"
              className={`gallery-orbit-card${focused ? ' is-active' : ''}`}
              style={{
                '--orbit-offset': offset,
                '--orbit-drop': Math.min(distance * distance * 12, 52) + 'px',
                '--orbit-scale': 1 - Math.min(distance, 3) * 0.13,
                '--orbit-visible': 1,
                zIndex: 4 - Math.min(distance, 4),
              } as CSSProperties}
              aria-label={`${focused ? 'Open' : 'Select'} ${item.title}`}
              onClick={() => {
                if (focused) onOpen(item);
                else setActive(index);
              }}
            >
              <Image src={item.src} alt="" fill draggable={false} loading="eager" sizes="(max-width: 740px) 58vw, 26vw" />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>
      <div className="gallery-circular-counter">{String(active + 1).padStart(2, '0')} / {photos.length}</div>
    </div>
  );
}

function DomeGallery({ onOpen }: { onOpen: (item: Photo) => void }) {
  return (
    <div className="gallery-dome-stage">
      <div className="gallery-dome-sphere">
        {Array.from({ length: 60 }, (_, index) => {
          const item = domePhotos[index % domePhotos.length];
          const column = index % 12;
          const row = Math.floor(index / 12);
          const longitude = ((column - 5.5) / 5.5) * 1.08;
          const latitude = ((row - 2) / 2) * 0.62;
          const domeCurve = 0.55 + Math.cos(longitude) * 0.45;
          const x = Math.sin(longitude) * 630;
          const y = Math.sin(latitude) * 390 * domeCurve;
          const z = Math.cos(longitude) * Math.cos(latitude) * 250;
          return (
            <button
              type="button"
              className="gallery-dome-tile"
              style={{
                '--tile-x': `${x.toFixed(2)}px`,
                '--tile-y': `${y.toFixed(2)}px`,
                '--tile-z': `${z.toFixed(2)}px`,
                '--tile-rotate-y': `${(longitude * -30).toFixed(2)}deg`,
                '--tile-rotate-x': `${(latitude * -24).toFixed(2)}deg`,
                zIndex: Math.round(z + 240),
              } as CSSProperties}
              key={`${item.src}-${index}`}
              aria-label={`Open ${item.title}`}
              onClick={() => onOpen(item)}
            >
              <Image src={item.src} alt="" fill loading="eager" sizes="150px" />
            </button>
          );
        })}
      </div>
      <div className="gallery-dome-vignette" aria-hidden="true" />
    </div>
  );
}

export function GalleryExperience() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <div className="gallery-page">
      <section className="gallery-hero wrap" aria-labelledby="gallery-title">
        <div className="gallery-hero-copy">
          <p className="gallery-eyebrow">ImagingIQ / Gallery</p>
          <h1 id="gallery-title">ImagingIQ<br /><em>in focus.</em></h1>
          <p>A visual look at the work behind clinical AI.</p>
          <a href="#circular" className="gallery-scroll-link">Explore the gallery <ArrowDown size={16} /></a>
        </div>
        <div className="gallery-hero-media" aria-label="A preview of ImagingIQ work">
          <video autoPlay muted loop playsInline poster="/studio/home/deeptek-hero-poster.jpg" src="/studio/home/deeptek-hero.mp4" />
          <div className="gallery-hero-media-shade" />
          <div className="gallery-hero-media-meta"><span>IMAGINGIQ / VISUAL SYSTEM</span><strong>Where clinical signal becomes clear.</strong></div>
          <div className="gallery-hero-photo gallery-hero-photo-0"><Image src={photos[0].src} alt="" fill sizes="180px" /></div>
          <div className="gallery-hero-photo gallery-hero-photo-1"><Image src={photos[2].src} alt="" fill sizes="180px" /></div>
        </div>
      </section>
      <section className="gallery-section gallery-circular-section wrap" id="circular" aria-labelledby="circular-title">
        <div className="gallery-section-head">
          <h2 id="circular-title">Work in <em>motion.</em></h2>
          <p>Hover a card for depth, then open it for a closer look.</p>
        </div>
        <CircularGallery onOpen={setSelected} />
      </section>
      <section className="gallery-section gallery-dome-section" aria-labelledby="dome-title">
        <div className="wrap">
          <div className="gallery-section-head">
            <h2 id="dome-title">A wider <em>field of view.</em></h2>
            <p>Explore the still dome and hover any image for depth.</p>
          </div>
          <DomeGallery onOpen={setSelected} />
        </div>
      </section>
      <section className="gallery-section wrap gallery-masonry-section" aria-labelledby="archive-title">
        <div className="gallery-section-head">
          <h2 id="archive-title">Photos <em>and films.</em></h2>
        </div>
        <div className="gallery-masonry">
          {archive.map((item) => (
            <button
              type="button"
              className="gallery-masonry-card"
              key={item.title}
              onClick={() => setSelected(item)}
              aria-label={`${item.kind === 'video' ? 'Play' : 'Open'} ${item.title}`}
            >
              <Image className="gallery-media" src={item.kind === 'video' ? item.poster : item.src} alt="" fill sizes="(max-width: 740px) 50vw, 34vw" />
              <span className="gallery-card-action" aria-hidden="true">
                {item.kind === 'video' ? <Play size={17} fill="currentColor" /> : <Expand size={17} />}
              </span>
              <span className="gallery-masonry-meta"><small>{item.detail}</small><strong>{item.title}</strong></span>
            </button>
          ))}
        </div>
      </section>
      {selected && <Lightbox item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
