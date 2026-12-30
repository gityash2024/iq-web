'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Brain, Code2, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import { team } from '../data/site';
import { ButtonLink } from './Elements';
import { GalleryExperience } from './GalleryExperience';

const portraitPool = team.filter((person): person is typeof team[number] & { image: string } => 'image' in person);

const departments = [
  {
    name: 'Management & operations',
    description: 'The people setting direction and making the work move.',
    icon: Users,
    members: [13, 7, 16, 10, 19],
  },
  {
    name: 'Data science & AI',
    description: 'Research, modelling and clinical intelligence in one loop.',
    icon: Brain,
    members: [6, 9, 12, 14, 4, 5, 8, 18],
  },
  {
    name: 'Engineering & design',
    description: 'Building calm, dependable tools for complex decisions.',
    icon: Code2,
    members: [2, 11, 15, 17, 3, 1],
  },
] as const;

const boardMembers = [
  { name: 'Board member 01', role: 'Independent director', crop: '0% 0%' },
  { name: 'Board member 02', role: 'Strategic advisor', crop: '50% 0%' },
  { name: 'Board member 03', role: 'Independent director', crop: '100% 0%' },
  { name: 'Board member 04', role: 'Strategic advisor', crop: '0% 50%' },
] as const;

const heroImages = portraitPool.map((person) => person.image);
const heroOrder = [0, 7, 3, 12, 5, 1, 10, 14, 4, 9, 2, 13, 6, 15, 8, 11, 5, 14, 0, 9, 3, 12, 7, 1, 15, 6, 10, 2, 13];

function setTilt(event: PointerEvent<HTMLElement>, active: boolean) {
  if (event.pointerType === 'touch') return;
  const element = event.currentTarget;
  if (!active) {
    element.style.setProperty('--tilt-x', '0deg');
    element.style.setProperty('--tilt-y', '0deg');
    element.style.setProperty('--pointer-x', '50%');
    element.style.setProperty('--pointer-y', '50%');
    return;
  }
  const bounds = element.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  element.style.setProperty('--tilt-x', `${(0.5 - y) * 7}deg`);
  element.style.setProperty('--tilt-y', `${(x - 0.5) * 7}deg`);
  element.style.setProperty('--pointer-x', `${x * 100}%`);
  element.style.setProperty('--pointer-y', `${y * 100}%`);
}

function pulseCard(event: MouseEvent<HTMLElement>) {
  const element = event.currentTarget;
  const bounds = element.getBoundingClientRect();
  element.style.setProperty('--ripple-x', `${event.clientX - bounds.left}px`);
  element.style.setProperty('--ripple-y', `${event.clientY - bounds.top}px`);
  element.classList.remove('team-card-ripple');
  void element.offsetWidth;
  element.classList.add('team-card-ripple');
  window.setTimeout(() => element.classList.remove('team-card-ripple'), 700);
}

function TiltCard({ children, className = '', ...props }: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLElement>) {
  const { onClick, ...rest } = props;
  return (
    <article
      {...rest}
      className={`team-tilt ${className}`}
      onPointerMove={(event) => setTilt(event, true)}
      onPointerLeave={(event) => setTilt(event, false)}
      onClick={(event) => {
        pulseCard(event);
        onClick?.(event);
      }}
    >
      {children}
    </article>
  );
}

function Portrait({ src, alt, crop = '50% 50%', className = '' }: { src?: string; alt: string; crop?: string; className?: string }) {
  if (!src) {
    return (
      <div
        className={`team-placeholder ${className}`}
        role="img"
        aria-label={alt}
        style={{ backgroundImage: "url('/studio/people-a.webp')", backgroundPosition: crop }}
      />
    );
  }
  return <Image className={className} src={src} alt={alt} fill sizes="(max-width: 740px) 45vw, 24vw" style={{ objectPosition: crop }} />;
}

function HeroMesh() {
  const [tiles, setTiles] = useState(() => heroOrder.map((index) => ({
    src: heroImages[index],
    previous: undefined as string | undefined,
  })));

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = heroOrder.map((index) => heroImages[index]);
    let lastPair: number[] = [];
    let timer: number;
    let cancelled = false;

    const schedule = () => {
      timer = window.setTimeout(rotate, 2200);
    };

    async function rotate() {
      if (reducedMotion.matches || document.hidden) {
        schedule();
        return;
      }

      const available = heroOrder.map((_, index) => index).filter((index) => !lastPair.includes(index));
      const [first] = available.splice(Math.floor(Math.random() * available.length), 1);
      const second = available[Math.floor(Math.random() * available.length)];
      const pair = [first, second];
      const replacements = pair.map((index) => {
        const choices = heroImages.filter((src) => src !== current[index]);
        return choices[Math.floor(Math.random() * choices.length)];
      });

      // Keep both outgoing photos visible until both replacements are ready to paint.
      try {
        await Promise.all(replacements.map((src) => {
          const image = new window.Image();
          image.src = src;
          return image.decode();
        }));
        if (cancelled) return;
        const next = current.map((src, index) => {
          const replacement = pair.indexOf(index);
          return replacement < 0
            ? { src, previous: undefined }
            : { src: replacements[replacement], previous: src };
        });
        current = next.map(({ src }) => src);
        lastPair = pair;
        setTiles(next);
      } catch {
        // A failed image request leaves the current pair visible.
      }
      if (!cancelled) schedule();
    }

    schedule();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div className="team-hero-mesh" aria-hidden="true">
      {tiles.map(({ src, previous }, index) => (
        <div className={`team-mesh-tile ${index === 0 ? 'team-mesh-feature' : ''}`} key={index}>
          {previous && <Image key={previous} src={previous} alt="" fill sizes="25vw" />}
          <Image
            key={src}
            className={previous ? 'team-mesh-slide' : undefined}
            src={src}
            alt=""
            fill
            sizes={index === 0 ? '(max-width: 740px) 50vw, 25vw' : '(max-width: 740px) 25vw, 12.5vw'}
            loading="eager"
          />
        </div>
      ))}
    </div>
  );
}

function DepartmentCard({ department }: { department: (typeof departments)[number] }) {
  const Icon = department.icon;
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.team-member-card'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    type Point = { x: number; y: number };
    let target: Point | null = null;
    let position: Point | null = null;
    let frame = 0;
    let previousTime = 0;

    function paint(time: number) {
      frame = 0;
      if (!grid || !target) return;

      const settling = position && !reducedMotion.matches
        && Math.hypot(target.x - position.x, target.y - position.y) > 0.35;
      const progress = 1 - Math.exp(-Math.max(0, time - previousTime) / 42);
      previousTime = time;
      position = settling && position ? {
        x: position.x + (target.x - position.x) * progress,
        y: position.y + (target.y - position.y) * progress,
      } : target;

      const { x, y } = position;
      const bounds = grid.getBoundingClientRect();
      const rects = cards.map((card) => card.getBoundingClientRect());
      grid.style.setProperty('--bento-x', `${x - bounds.left}px`);
      grid.style.setProperty('--bento-y', `${y - bounds.top}px`);

      // Share the eased cursor position across the hovered card and its neighbors.
      cards.forEach((card, index) => {
        const rect = rects[index];
        const dx = Math.max(rect.left - x, 0, x - rect.right);
        const dy = Math.max(rect.top - y, 0, y - rect.bottom);
        const proximity = 1 - Math.min(1, Math.hypot(dx, dy) / 150);
        card.style.setProperty('--bento-light-x', `${x - rect.left}px`);
        card.style.setProperty('--bento-light-y', `${y - rect.top}px`);
        card.style.setProperty('--bento-proximity', (proximity ** 2).toFixed(3));
      });

      if (settling) frame = window.requestAnimationFrame(paint);
    }

    function track(event: globalThis.PointerEvent) {
      if (event.pointerType === 'touch') return;
      target = { x: event.clientX, y: event.clientY };
      if (!frame) {
        previousTime = performance.now();
        frame = window.requestAnimationFrame(paint);
      }
    }

    function clear() {
      if (!grid) return;
      window.cancelAnimationFrame(frame);
      frame = 0;
      position = target = null;
      grid.style.removeProperty('--bento-x');
      grid.style.removeProperty('--bento-y');
      for (const card of cards) card.style.removeProperty('--bento-proximity');
    }

    grid.addEventListener('pointerenter', track);
    grid.addEventListener('pointermove', track, { passive: true });
    grid.addEventListener('pointerleave', clear);
    grid.addEventListener('pointercancel', clear);
    return () => {
      grid.removeEventListener('pointerenter', track);
      grid.removeEventListener('pointermove', track);
      grid.removeEventListener('pointerleave', clear);
      grid.removeEventListener('pointercancel', clear);
      clear();
    };
  }, []);

  return (
    <section className="team-department" data-count={department.members.length}>
      <header className="team-department-head">
        <span className="team-icon"><Icon size={18} /></span>
        <div>
          <p className="team-overline">{String(department.members.length).padStart(2, '0')} people</p>
          <h3>{department.name}</h3>
          <p>{department.description}</p>
        </div>
      </header>
      <div className="team-member-grid team-member-grid-bento" ref={gridRef}>
        {department.members.map((index) => {
          const person = team[index];
          const image = 'image' in person ? person.image : undefined;
          return (
            <TiltCard key={person.name} className="team-member-card">
              <span className="team-member-light" aria-hidden="true" />
              <div className="team-member-portrait">
                <Portrait src={image} alt={person.name} className={person.name === 'Aditya Sharma' || person.name === 'Ashutosh Nanda' ? 'team-portrait-contain' : ''} crop={image ? undefined : `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`} />
              </div>
              <div className="team-member-copy"><h4>{person.name}</h4><p>{person.role}</p></div>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}

function Governance() {
  const track = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState({ back: false, forward: true });

  function move(direction: number) {
    const element = track.current;
    const cards = element?.children;
    if (!element || !cards || cards.length < 2) return;
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    element.scrollBy({ left: direction * step });
  }

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      setCanScroll({
        back: element.scrollLeft > 2,
        forward: element.scrollLeft < element.scrollWidth - element.clientWidth - 2,
      });
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    element.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', update);
    };
  }, []);

  return (
    <section className="team-board-section" aria-labelledby="board-title">
      <div className="wrap section team-governance">
        <div className="team-governance-copy">
          <p className="team-overline">02 / Governance</p>
          <h2 id="board-title">A clear line from <em>vision to action.</em></h2>
          <p>Rajeev works with a focused board of advisors who bring long-term perspective, thoughtful challenge and accountable decision-making.</p>
          <TiltCard className="org-founder-card">
            <div className="org-founder-avatar">
              <Image src="/studio/people/rajeev-sachdeva-4k.webp" alt="" fill sizes="76px" />
            </div>
            <div>
              <p className="team-overline">Founder &amp; director</p>
              <h3>Rajeev Sachdeva</h3>
              <span>Company vision &amp; strategy</span>
            </div>
          </TiltCard>
        </div>
        <div className="team-governance-gallery">
          <div className="team-board-controls">
            <span>Board of advisors · 4 cards</span>
            <button type="button" onClick={() => move(-1)} disabled={!canScroll.back} aria-label="Previous board member" aria-controls="board-members"><ArrowLeft size={18} /></button>
            <button type="button" onClick={() => move(1)} disabled={!canScroll.forward} aria-label="Next board member" aria-controls="board-members"><ArrowRight size={18} /></button>
          </div>
          <div ref={track} className="board-scroll" id="board-members" tabIndex={0} aria-label="Board of advisors, four cards">
            {boardMembers.map((member) => (
              <TiltCard className="board-card" key={member.name}>
                <div className="board-avatar"><Portrait alt="Placeholder portrait" crop={member.crop} /></div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamExperience() {
  return (
    <div className="team-page">
      <section className="team-hero" aria-labelledby="team-hero-title">
        <HeroMesh />
        <div className="team-hero-vignette" />
        <div className="wrap team-hero-content">
          <div className="team-hero-kicker"><span /> ImagingIQ / People & culture</div>
          <h1 id="team-hero-title">The people behind<br /><em>better imaging.</em></h1>
          <p>Different disciplines. One clear purpose: helping clinicians make confident decisions from every scan.</p>
          <div className="team-hero-actions">
            <ButtonLink href="#leadership">Meet our leadership</ButtonLink>
            <Link href="/careers/#open-roles" className="team-hero-link">See open roles <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="wrap team-hero-footer">
          <div className="team-hero-stat"><strong>19</strong><span>people<br />across 4 disciplines</span></div>
          <div className="team-hero-stat"><strong>01</strong><span>shared<br />clinical mission</span></div>
          <a href="#directory" className="team-scroll-cue">Scroll to explore <ArrowDown size={16} /></a>
        </div>
      </section>

      <section className="wrap team-leadership section" id="leadership">
        <div className="team-section-heading"><div><p className="team-overline">01 / Leadership</p><h2>Experience that keeps<br />the mission grounded.</h2></div><p>ImagingIQ brings together clinical context, technical depth and the operating discipline needed to make AI useful in the real world.</p></div>
        <div className="leader-feature-grid">
          <TiltCard className="leader-feature-card">
            <div className="leader-feature-portrait"><Image src="/studio/people/rajeev-sachdeva-4k.webp" alt="Rajeev Sachdeva" fill sizes="(max-width: 740px) 92vw, 48vw" priority /><div className="leader-feature-badge">Founder & director</div><a className="leader-linkedin" href="https://in.linkedin.com/in/rajeevsachdeva" target="_blank" rel="noreferrer"><span className="leader-linkedin-mark">in</span> LinkedIn <ArrowUpRight size={13} /></a></div>
            <div className="leader-feature-footer"><span>RS</span><span>ImagingIQ / 2026</span></div>
          </TiltCard>
          <div className="leader-feature-copy"><p className="team-overline">Rajeev Sachdeva</p><h3>Building the bridge between healthcare and intelligent technology.</h3><p>Rajeev is an accomplished business leader, entrepreneur and investor with more than two decades of experience across financial services, technology, strategic investments and business transformation.</p><p>As Founder and Director of ImagingIQ, he shapes the company’s strategic vision, builds industry partnerships and keeps every product decision tied to meaningful clinical value.</p><div className="leader-stats"><div><strong>20+</strong><span>years of<br />leadership</span></div><div><strong>4</strong><span>sectors of<br />experience</span></div><div><strong>IIM-C</strong><span>alumni &<br />operator</span></div></div><div className="leader-note"><ShieldCheck size={17} /><span>Strategy, governance and responsible innovation in one seat.</span></div></div>
        </div>
      </section>

      <Governance />

      <section className="wrap team-directory section" id="directory"><div className="team-section-heading"><div><p className="team-overline">03 / The team</p><h2>Many specialties.<br />One thoughtful team.</h2></div><p>Every person brings a different lens to the same problem. Browse the groups that turn our clinical mission into a working product.</p></div><div className="team-department-grid">{departments.map((department) => <DepartmentCard key={department.name} department={department} />)}</div></section>

      <section className="team-gallery-section" id="gallery">
        <div className="wrap section team-section-heading"><div><p className="team-overline">04 / Team moments</p><h2>People, moments<br />and progress.</h2></div><p>Our photo stories now live inside the Team experience, alongside the people and culture they show.</p></div>
        <GalleryExperience compact />
      </section>

      <section className="team-culture-section"><div className="wrap section"><div className="team-section-heading team-section-heading-centered"><div><p className="team-overline">05 / How we work</p><h2>Good work feels<br /><em>clear and human.</em></h2></div><p>We make space for deep work, direct feedback and the careful decisions that clinical software deserves.</p></div><div className="culture-bento"><div className="culture-bento-card culture-bento-wide"><span className="team-icon"><HeartHandshake size={18} /></span><h3>Clinician involvement</h3><p>We work with clinicians from the first design discussion through review in the reading room.</p><span className="culture-index">01</span></div><div className="culture-bento-card"><span className="team-icon"><ShieldCheck size={18} /></span><h3>Reliable deployment</h3><p>We test how software behaves under real workloads and across different imaging systems.</p><span className="culture-index">02</span></div><div className="culture-bento-card"><span className="team-icon"><Brain size={18} /></span><h3>Patient privacy</h3><p>Access controls, audit histories and careful handling of health information guide each release.</p><span className="culture-index">03</span></div></div></div></section>

    </div>
  );
}
