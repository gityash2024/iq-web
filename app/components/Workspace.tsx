'use client';
import Image from 'next/image';
import { TissueView } from './ScanPreview';
import { MriSlideCarousel } from './MriSlideCarousel';
import { useEffect, useRef, useState } from 'react';
import {
  Check,
  CloudCheck,
  Layers,
  ListOrdered,
  ScanLine,
  Sparkles,
  FileCheck2,
  ChevronRight,
  CheckCircle2,
  Maximize2,
  RotateCcw,
} from 'lucide-react';

const series = [
  { name: 'Axial', frame: 14, count: '03' },
  { name: 'Coronal', frame: 18, count: '05' },
  { name: 'Orbit', frame: 3, count: '07' },
] as const;

// Each square displays exactly one full frame from the 6 × 6 licensed MNI atlas.
export function AtlasFrame({ index, overlay = false }: { index: number; overlay?: boolean }) {
  const { name, frame } = series[index];
  return (
    <span
      className="atlas-frame"
      aria-hidden="true"
      style={{
        backgroundImage: 'url(/studio/' + name.toLowerCase() + '.webp)',
        backgroundPosition: (frame % 6) * 20 + '% ' + Math.floor(frame / 6) * 20 + '%',
      }}
    >
      {overlay && <i className="heat" />}
    </span>
  );
}

const referenceSeries = [
  { name: 'Axial', count: '03', file: 't2-axial-184' },
  { name: 'Coronal', count: '05', file: 't2-coronal-210' },
  { name: 'Sagittal', count: '07', file: 't2-sagittal-180' },
] as const;

const mriSequences = {
  Axial: [160, 168, 176, 184, 192, 200, 208, 216, 224].map((slice) => `/studio/home/mri/t2-axial-${slice}.webp`),
  Coronal: [170, 180, 190, 200, 210, 220, 230, 240, 250].map((slice) => `/studio/home/mri/t2-coronal-${slice}.webp`),
  Orbit: [144, 153, 162, 171, 180, 189, 198, 207, 216].map((slice) => `/studio/home/mri/t2-sagittal-${slice}.webp`),
} as const;

type MriView = keyof typeof mriSequences;
const mriViews: MriView[] = ['Axial', 'Coronal', 'Orbit'];

export function MriWorklistCard() {
  const [activeView, setActiveView] = useState<MriView>('Axial');
  const [slice, setSlice] = useState(18);
  const [overlay, setOverlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const pauseTimer = useRef<number | null>(null);
  const autoplayPaused = useRef(false);

  const pauseAutoplay = () => {
    autoplayPaused.current = true;
    if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    pauseTimer.current = window.setTimeout(() => {
      autoplayPaused.current = false;
    }, 4500);
  };

  useEffect(() => {
    return () => {
      if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    };
  }, []);

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', updateFullscreen);
    return () => document.removeEventListener('fullscreenchange', updateFullscreen);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (autoplayPaused.current) return;
      setActiveView((currentView) => mriViews[(mriViews.indexOf(currentView) + 1) % mriViews.length]);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const setView = (view: MriView) => {
    pauseAutoplay();
    setActiveView(view);
  };

  const setSliceManually = (nextSlice: number) => {
    pauseAutoplay();
    setSlice(nextSlice);
  };

  const reset = () => {
    pauseAutoplay();
    setActiveView('Axial');
    setSlice(18);
    setOverlay(true);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
      return;
    }
    const requestFullscreen = cardRef.current?.requestFullscreen;
    if (!requestFullscreen) {
      setIsFullscreen((current) => !current);
      return;
    }
    void requestFullscreen.call(cardRef.current).catch(() => setIsFullscreen(true));
  };

  const previewViews = mriViews.filter((view) => view !== activeView);

  return (
    <div className="studio enter">
      <div ref={cardRef} className={`station station-mri-worklist${isFullscreen ? ' is-fullscreen' : ''}`}>
        <header className="worklist-top">
          <div className="worklist-title">
            <ScanLine aria-hidden="true" />
            <strong>Brain MRI</strong>
            <span>T1 · Illustrative study</span>
          </div>
          <div className="worklist-actions">
            <button type="button" className="worklist-icon-button" onClick={reset} aria-label="Reset MRI viewer" title="Reset viewer">
              <RotateCcw aria-hidden="true" />
            </button>
            <button type="button" className="worklist-icon-button" onClick={toggleFullscreen} aria-label="Toggle fullscreen" title="Fullscreen">
              <Maximize2 aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="worklist-viewport">
          <div className="worklist-main-view">
            <span className="worklist-slice-count">Slice {slice} / 36</span>
            <span className="worklist-overlay-label"><Layers aria-hidden="true" /> AI overlay</span>
            {mriViews.flatMap((view) => mriSequences[view].map((source, index) => {
              const isActive = view === activeView && index === (slice - 1) % mriSequences[view].length;
              return (
                <Image
                  key={`${view}-${source}`}
                  className={`worklist-scan-image${isActive ? ' is-active' : ''}`}
                  src={source}
                  alt={isActive ? `${activeView} brain MRI slice ${slice} of 36` : ''}
                  fill
                  priority={isActive}
                  loading={isActive ? 'eager' : 'lazy'}
                  sizes="(max-width: 760px) 68vw, 42vw"
                  aria-hidden={!isActive}
                />
              );
            }))}
            {overlay && <span className={`worklist-lesion worklist-lesion-${activeView.toLowerCase()}`} aria-hidden="true" />}
          </div>
          <aside className="worklist-previews" aria-label="Other MRI views">
            {previewViews.map((view) => (
              <button key={view} type="button" className="worklist-preview" onClick={() => setView(view)} aria-label={`Show ${view} view`}>
                <Image
                  src={mriSequences[view][(slice - 1) % mriSequences[view].length]}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 22vw, 12vw"
                />
                <span>{view}</span>
              </button>
            ))}
          </aside>
        </div>

        <div className="worklist-controls">
          <div className="worklist-tabs" role="tablist" aria-label="MRI views">
            {mriViews.map((view) => (
              <button key={view} type="button" role="tab" aria-selected={activeView === view} onClick={() => setView(view)}>
                {view}
              </button>
            ))}
          </div>
          <label className="worklist-range-label">
            <span className="sr-only">MRI slice</span>
            <input type="range" min="1" max="36" value={slice} onChange={(event) => setSliceManually(Number(event.target.value))} />
          </label>
          <button type="button" className="worklist-toggle" role="switch" aria-checked={overlay} onClick={() => { pauseAutoplay(); setOverlay((current) => !current); }}>
            <span>AI overlay</span>
            <i aria-hidden="true" />
          </button>
        </div>
        <footer className="worklist-footnote">Illustrative study · Not for diagnosis</footer>
      </div>
    </div>
  );
}

export function Workspace({ mode, reference = false }: { mode: 'intake' | 'review' | 'report'; reference?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [overlay, setOverlay] = useState(true);
  const [reviewed, setReviewed] = useState(false);
  const intake = mode === 'intake',
    report = mode === 'report';
  const views = reference ? referenceSeries : series;
  const Icon = intake ? ListOrdered : report ? FileCheck2 : ScanLine;
  if (intake && !reference) {
    return (
      <div className="studio enter">
        <div className="station station-mri-carousel">
          <MriSlideCarousel />
        </div>
      </div>
    );
  }
  return (
    <div className="studio enter">
      <div className="station">
        <div className="station-head">
          <Icon />
          <strong>{intake ? 'Study worklist' : report ? 'Structured report' : 'Evidence review'}</strong>
          <small>Interactive example</small>
        </div>
        <div className="station-body">
          <div className="frame-view">
            {reference ? (
              intake ? (
                <Image className="reference-slice" src={'/studio/home/mri/' + referenceSeries[selected].file + '.webp'}
                  width={440} height={440} alt={views[selected].name + ' T2 reference MRI'} />
              ) : (
                <TissueView file="t1-axial-193" alt="Axial T1 reference MRI" overlay={overlay} />
              )
            ) : <AtlasFrame index={intake ? selected : 0} overlay={!intake && overlay} />}
            <span>MR · {intake ? views[selected].name : 'Axial'}</span>
          </div>
          {intake ? (
            <div className="series-list">
              <h3>Brain MRI</h3>
              <p>Select a series to preview</p>
              {views.map(({ name, count }, i) => (
                <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}>
                  <span>{count}</span> {name}
                  <ChevronRight />
                </button>
              ))}
            </div>
          ) : (
            <div className="evidence">
              <div className="signal-key">
                <Sparkles /> {report ? 'Report draft' : reference ? 'Atlas overlay' : 'AI overlay'}
              </div>
              <h3>{report ? 'Brain MRI' : reference ? 'White matter map' : 'Model attention'}</h3>
              <p>
                {report
                  ? 'Source images and review notes attached.'
                  : 'Compare the highlighted area with the source image.'}
              </p>
              {report ? (
                <button onClick={() => setReviewed(!reviewed)} aria-pressed={reviewed}>
                  <Check /> {reviewed ? 'Reviewed' : 'Mark reviewed'}
                </button>
              ) : (
                <button role="switch" aria-checked={overlay} onClick={() => setOverlay(!overlay)}>
                  <i />
                  Overlay
                </button>
              )}
            </div>
          )}
        </div>
        <div className="station-caption" aria-live="polite">
          {intake ? (
            <>
              <CloudCheck /> DICOM received
            </>
          ) : report ? (
            <>
              <CheckCircle2 />
              {reviewed ? 'Review recorded' : 'Awaiting review'}
            </>
          ) : (
            <>
              <Layers />
              {overlay ? 'Overlay on' : 'Source only'}
            </>
          )}
          <a href={reference ? '/studio/home/mri/credits.txt' : '/studio/atlas-license.txt'} target="_blank" rel="noreferrer">
            MNI atlas
          </a>
        </div>
      </div>
    </div>
  );
}
