'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Scan, Plus, Brain, Layers3, UserRoundCheck, FileCheck2 } from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useState, useRef, type KeyboardEvent } from 'react';
import { ButtonLink, Eyebrow } from './Elements';
import { ClinicalViewer } from './ClinicalViewer';
import { TissueView } from './ScanPreview';
import { Workspace } from './Workspace';
import { journey } from '../data/site';

const scenes = [
  [
    'Explainable imaging AI',
    'Clinical intelligence',
    'for ',
    'every scan.',
    'ImagingIQ helps radiologists trace AI findings back to the scan, review the evidence and sign the final report.',
    'Brain anatomy',
    '/solutions/',
    'Explore solutions',
  ],
  [
    'Imaging workflow',
    'From study intake',
    'to the ',
    'worklist.',
    'Bring every study into the reading queue through DICOM and see why the model has flagged it for review.',
    'DICOM intake',
    '#signal-path',
    'See the workflow',
  ],
  [
    'Clinical oversight',
    'The radiologist',
    'has the ',
    'final say.',
    'Review the image behind each suggestion. Accept, edit or dismiss it before the report goes back to the care team.',
    'Evidence review',
    '/explainable-ai/',
    'Explore the evidence',
  ],
];

export function Showcase() {
  const [index, setIndex] = useState(0),
    [reducedMotion, setReducedMotion] = useState(false);
  const [tag, line, start, highlight, body, caption, href, action] = scenes[index];
  const startX = useRef(0);
  const wheelDistance = useRef(0);
  const wheelLocked = useRef(false);
  const heroRef = useRef<HTMLElement>(null);
  const indexRef = useRef(index);
  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const resetAfterRestore = window.requestAnimationFrame(() => window.scrollTo(0, 0));
    return () => {
      window.cancelAnimationFrame(resetAfterRestore);
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener('change', updateMotion);
    return () => media.removeEventListener('change', updateMotion);
  }, []);
  useEffect(() => {
    indexRef.current = index;
  }, [index]);
  function turn(delta: number) {
    if (indexRef.current < 2 || delta < 0) window.scrollTo(0, 0);
    setIndex((i) => Math.max(0, Math.min(2, i + delta)));
  }
  function goToScene(next: number) {
    window.scrollTo(0, 0);
    setIndex(Math.max(0, Math.min(2, next)));
    wheelDistance.current = 0;
  }
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const actions: Record<string, () => void> = {
      ArrowDown: () => turn(1),
      ArrowRight: () => turn(1),
      ArrowUp: () => turn(-1),
      ArrowLeft: () => turn(-1),
      Home: () => goToScene(0),
      End: () => goToScene(2),
    };
    const action = actions[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  }
  const applyWheel = useCallback((delta: number, preventDefault: () => void) => {
    const current = indexRef.current;
    const movingDown = delta > 0;
    const movingUp = delta < 0;
    const canMove = (movingDown && current < 2) || (movingUp && current > 0);
    if (!canMove) return;
    preventDefault();
    if (wheelLocked.current) return;
    wheelDistance.current += delta;
    if (Math.abs(wheelDistance.current) < 42) return;
    wheelDistance.current = 0;
    wheelLocked.current = true;
    setIndex((i) => (i + 3 + (movingDown ? 1 : -1)) % 3);
    window.setTimeout(() => {
      wheelLocked.current = false;
    }, reducedMotion ? 180 : 1200);
  }, [reducedMotion]);
  useEffect(() => {
    function handleWindowWheel(event: globalThis.WheelEvent) {
      const hero = heroRef.current;
      if (!hero) return;
      // At the last scene, let the document return to the hero's top before
      // consuming another upward wheel gesture for the previous scene.
      if (event.deltaY < 0 && indexRef.current === 2 && window.scrollY > 0) {
        wheelDistance.current = 0;
        wheelLocked.current = false;
        return;
      }
      const rect = hero.getBoundingClientRect();
      const returningFromLastScene = event.deltaY < 0 && indexRef.current === 2 && window.scrollY === 0;
      if (!returningFromLastScene && (rect.top > 20 || rect.bottom < window.innerHeight * .45)) return;
      applyWheel(event.deltaY, () => event.preventDefault());
    }
    window.addEventListener('wheel', handleWindowWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWindowWheel);
  }, [applyWheel]);
  return (
    <section ref={heroRef} className="hero" data-scene={`0${index + 1}`} aria-label="ImagingIQ overview" aria-roledescription="carousel" tabIndex={0} onKeyDown={handleKeyDown}>
      <div className="wrap hero-grid">
        <div className="hero-copy" aria-live="polite">
          <div className="enter" key={index}>
            <Eyebrow>{tag}</Eyebrow>
            <h1>
              {line} <br />
              {start}
              <em>{highlight}</em>
            </h1>
            <p>{body}</p>
            <div className="actions">
              <ButtonLink href="/contact/">Request a demo</ButtonLink>
              <ButtonLink variant="secondary" href={href}>
                {action}
              </ButtonLink>
            </div>
          </div>
        </div>
        <div
          className="hero-visual"
          onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if ((e.target as Element).closest('input, button, a')) return;
            const delta = startX.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 60) turn(Math.sign(delta));
          }}
        >
          <div className="hero-scene-slot" key={index}>
            {index === 0 ? (
            <div className="anatomy">
              <div className="guides" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
                <Plus />
                <Plus />
              </div>
              <Image
                width={1254}
                height={1254}
                loading="eager"
                src="/studio/brain-transparent.webp"
                alt="Anatomical illustration of the brain with colored fiber pathways"
                fetchPriority="high"
              />
              <svg className="trace" viewBox="0 0 100 100" aria-hidden="true">
                <path
                  d="M 6 55 C 19 57 29 52 40 41 S 52 34 59 21 M 40 41 C 49 34 68 42 71 63 S 62 80 60 87"
                  pathLength="1"
                />
              </svg>
              <Link className="pin pin-a" href="/explainable-ai/" aria-label="Explore MRI planes">
                <span>Explore MRI planes</span>
              </Link>
              <Link className="pin pin-b" href="#signal-path" aria-label="See the workflow">
                <span>See the workflow</span>
              </Link>
            </div>
            ) : index === 1 ? (
              <VideoScene />
            ) : null}
          </div>
        </div>
        <div className="controls">
          <button className="round" aria-label="Previous scene" onClick={() => turn(-1)}>
            <ArrowLeft />
          </button>
          <button className="round" aria-label="Next scene" onClick={() => turn(1)}>
            <ArrowRight />
          </button>
          <b>0{index + 1}</b>
          <span className="track">
            <i style={{ width: ((index + 1) * 100) / 3 + '%' }} />
          </span>
          03
          <span className="scroll-cue">Scroll to explore</span>
        </div>
        <div className="hero-dots" role="tablist" aria-label="Hero stages">
          {scenes.map((scene, i) => (
            <button
              key={scene[5]}
              type="button"
              role="tab"
              aria-selected={index === i}
              aria-label={`Show stage 0${i + 1}`}
              onClick={() => goToScene(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <div className="figure-tag">
          <Scan size={16} />
          Fig. 0{index + 1} <i />
          {caption} · {index === 0 ? 'Illustration' : 'Clinical scene'}
        </div>
      </div>
    </section>
  );
}

function VideoScene() {
  return (
    <figure className="hero-video-scene">
      <div className="hero-video-frame">
        <video
          className="hero-video"
          src="/studio/home/deeptek-hero.mp4"
          poster="/studio/home/deeptek-hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Radiology AI workflow animation"
        />
        <div className="hero-video-wash" aria-hidden="true" />
      </div>
    </figure>
  );
}

const stageIcons = [Scan, Brain, Layers3, UserRoundCheck, FileCheck2];

export function JourneyStory() {
  const [step, setStep] = useState(0);
  const selected = journey[step];
  const tabs = useRef<HTMLDivElement>(null);
  const Icon = stageIcons[step];

  return (
    <div className="journey">
      <div ref={tabs} className="journey-nav" role="tablist" aria-label="Study journey">
        {journey.map((stage, i) => {
          const StageIcon = stageIcons[i];
          return (
            <button
              className="journey-tab"
              id={'journey-tab-' + i}
              tabIndex={step === i ? 0 : -1}
              onKeyDown={(event) => {
                const next = { ArrowRight: (i + 1) % journey.length, ArrowLeft: (i + journey.length - 1) % journey.length, Home: 0, End: journey.length - 1 }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setStep(next);
                tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
              }}
              data-step={i}
              key={stage.number}
              role="tab"
              aria-selected={i === step}
              aria-controls="journey-panel"
              onClick={() => setStep(i)}
            >
              <span className="journey-tab-icon"><StageIcon size={18} /></span>
              <span className="journey-tab-copy">
                <b>{stage.number}</b>
                <strong>{stage.label}</strong>
              </span>
            </button>
          );
        })}
      </div>
      <div className="journey-panel" id="journey-panel" role="tabpanel" aria-labelledby={'journey-tab-' + step} tabIndex={0}>
        <div className="journey-panel-copy">
          <div className="journey-panel-kicker"><Icon size={17} /> <span className="stage-caption">{selected.label}</span><b>0{step + 1} / 05</b></div>
          <h3>{selected.title}</h3>
          <p>{selected.description}</p>
        </div>
        <div className="journey-panel-frame">
          <div className="journey-frame enter" key={step}>
            {step === 1 ? (
              <ClinicalViewer />
            ) : step === 2 ? (
              <div className="journey-comparison">
                {[false, true].map((overlay) => (
                  <figure key={String(overlay)}>
                    <TissueView file="t1-axial-163" alt="Axial reference MRI" overlay={overlay} />
                    <figcaption>{overlay ? 'Atlas white matter labels' : 'Source T1 MRI'}</figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <Workspace key={step} reference mode={step === 0 ? 'intake' : step === 3 ? 'review' : 'report'} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
