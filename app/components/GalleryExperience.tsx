'use client';

import Image from 'next/image';
import { ArrowDown, Expand, Play, X } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

type Photo = { kind: 'photo'; src: string; title: string; detail: string };
type Film = { kind: 'video'; src: string; poster: string; title: string; detail: string };
type GalleryItem = Photo | Film;

const officeRoot = '/studio/gallery/office/4k';
const officeVideoRoot = '/studio/gallery/office';
const officePhotos = [
  ['office-01.jpeg', 'The room comes alive', 'Office moments'],
  ['office-02.jpeg', 'A quick team huddle', 'Office moments'],
  ['office-03.jpeg', 'Ideas in the open', 'Office moments'],
  ['office-04.jpeg', 'Building together', 'Office moments'],
  ['office-05.jpeg', 'A closer look', 'Office moments'],
  ['office-06.jpeg', 'Game face on', 'Fun Friday'],
  ['office-07.jpeg', 'A little friendly competition', 'Fun Friday'],
  ['office-08.jpeg', 'The team at work', 'Office moments'],
  ['office-09.jpeg', 'One more round', 'Fun Friday'],
  ['office-10.jpeg', 'Making room for ideas', 'Office moments'],
  ['office-wide-01.jpeg', 'The whole team', 'Office moments'],
  ['office-wide-02.jpeg', 'A shared moment', 'Office moments'],
] as const;

const officeItems: GalleryItem[] = [
  ...officePhotos.slice(0, 10).map(([file, title, detail]) => ({
    kind: 'photo' as const,
    src: `${officeRoot}/${file}`,
    title,
    detail,
  })),
  {
    kind: 'video' as const,
    src: `${officeVideoRoot}/fun-friday-01.mov`,
    poster: `${officeRoot}/office-wide-01.jpeg`,
    title: 'Fun Friday, in motion',
    detail: 'Office film',
  },
  {
    kind: 'video' as const,
    src: `${officeVideoRoot}/fun-friday-02.mov`,
    poster: `${officeRoot}/office-wide-02.jpeg`,
    title: 'The team takes five',
    detail: 'Office film',
  },
  {
    kind: 'video' as const,
    src: `${officeVideoRoot}/fun-friday-03.mp4`,
    poster: `${officeRoot}/office-wide-01.jpeg`,
    title: 'A day with the team',
    detail: 'Office film',
  },
];

const archive = officeItems;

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

function OfficeCarousel({ onOpen }: { onOpen: (item: GalleryItem) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStart = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % officeItems.length), 4600);
    return () => window.clearInterval(timer);
  }, [paused]);

  function move(direction: number) {
    setActive((current) => (current + direction + officeItems.length) % officeItems.length);
  }

  return (
    <div
      className="gallery-office-carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onPointerDown={(event) => { dragStart.current = event.clientX; }}
      onPointerUp={(event) => {
        if (dragStart.current !== null && Math.abs(event.clientX - dragStart.current) > 40) {
          move(event.clientX < dragStart.current ? 1 : -1);
        }
        dragStart.current = null;
      }}
      onPointerCancel={() => { dragStart.current = null; }}
    >
      <div className="gallery-office-stage" aria-live="polite">
        {officeItems.map((item, index) => {
          let offset = index - active;
          if (offset > officeItems.length / 2) offset -= officeItems.length;
          if (offset < -officeItems.length / 2) offset += officeItems.length;
          const distance = Math.abs(offset);
          const visible = distance <= 2;
          return (
            <article
              className={`gallery-office-card${item.title === 'Making room for ideas' ? ' gallery-office-card-focus' : ''}${offset === 0 ? ' is-active' : ''}${visible ? '' : ' is-hidden'}`}
              key={`${item.src}-${index}`}
              style={{
                '--office-offset': offset,
                '--office-scale': 1 - Math.min(distance, 2) * .15,
                '--office-rotate': offset * -7,
                '--office-opacity': visible ? 1 - distance * .2 : 0,
                zIndex: 10 - distance,
              } as CSSProperties}
              tabIndex={visible ? 0 : -1}
              role="button"
              onClick={() => onOpen(item)}
              onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onOpen(item); }}
            >
              {item.kind === 'video' ? (
                <video
                  src={item.src}
                  poster={item.poster}
                  muted
                  playsInline
                  controls
                  preload="metadata"
                  onClick={(event) => event.stopPropagation()}
                  onPointerDown={(event) => event.stopPropagation()}
                />
              ) : (
                <Image src={item.src} alt={item.title} fill sizes="(max-width: 740px) 76vw, 36vw" loading={index < 3 ? 'eager' : 'lazy'} />
              )}
              <div className="gallery-office-card-meta"><small>{item.detail}</small><strong>{item.title}</strong></div>
              {item.kind === 'video' && <span className="gallery-office-card-badge">Video</span>}
            </article>
          );
        })}
      </div>
      <div className="gallery-office-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous office post">←</button>
        <div className="gallery-office-dots">
          {officeItems.map((item, index) => <button key={item.src} type="button" className={index === active ? 'is-active' : ''} onClick={() => setActive(index)} aria-label={`Show ${item.title}`} />)}
        </div>
        <button type="button" onClick={() => move(1)} aria-label="Next office post">→</button>
        <button type="button" className="gallery-office-play" onClick={() => setPaused((current) => !current)}>{paused ? 'Play' : 'Pause'}</button>
      </div>
    </div>
  );
}

export function GalleryExperience({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [masonryVisible, setMasonryVisible] = useState(false);
  const masonryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = masonryRef.current;
    if (!section || !('IntersectionObserver' in window)) {
      setMasonryVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setMasonryVisible(true);
      observer.disconnect();
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="gallery-page">
      {!compact && <section className="gallery-hero wrap" aria-labelledby="gallery-title">
        <div className="gallery-hero-copy">
          <p className="gallery-eyebrow"><span>IMAGINGIQ</span><i>/</i><em>GALLERY</em></p>
          <h1 id="gallery-title">ImagingIQ<br /><em>in focus.</em></h1>
          <p>A closer look at the people, moments<br className="gallery-hero-break" /> and work behind ImagingIQ.</p>
          <a href="#archive-title" className="gallery-scroll-link">Explore the gallery <ArrowDown size={17} /></a>
        </div>
        <figure className="gallery-hero-collage" aria-label="ImagingIQ people and moments">
          <Image
            className="gallery-hero-composite"
            src="/studio/gallery/hero-composite-4k.png"
            alt="ImagingIQ teammates sharing moments together"
            fill
            sizes="(max-width: 740px) 96vw, 58vw"
            priority
          />
          <figcaption className="sr">Moments that move us.</figcaption>
        </figure>
      </section>}
      <section className="gallery-office-section gallery-section" aria-labelledby="office-title">
        <div className="wrap">
          <div className="gallery-section-head">
            <div><p className="gallery-eyebrow"><span>IMAGINGIQ</span><i>/</i><em>OFFICE</em></p><h2 id="office-title">Inside the <em>moment.</em></h2></div>
            <p>Our latest office stories, captured by the people who make ImagingIQ.<br /><a className="gallery-link-inline" href="https://www.linkedin.com/company/imaging-iq/posts/" target="_blank" rel="noreferrer">View ImagingIQ on LinkedIn ↗</a></p>
          </div>
          <OfficeCarousel onOpen={setSelected} />
        </div>
      </section>
      <section ref={masonryRef} className={`gallery-section wrap gallery-masonry-section${masonryVisible ? ' is-visible' : ''}`} aria-labelledby="archive-title">
        <div className="gallery-section-head">
          <h2 id="archive-title">Photos <em>and films.</em></h2>
        </div>
        <div className="gallery-masonry">
          {archive.map((item, index) => (
            <button
              type="button"
              className={`gallery-masonry-card${item.title === 'Making room for ideas' ? ' gallery-masonry-card-focus' : ''}`}
              style={{
                '--masonry-index': index,
                '--masonry-from': index % 2 === 0 ? '-34px' : '34px',
              } as CSSProperties}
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
