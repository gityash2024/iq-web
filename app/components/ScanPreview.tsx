'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import {
  ArrowUpRight, Check, ChevronsLeftRight, Layers3, Brain, FlipHorizontal2, UserRoundCheck, Pause, Play, ScanLine,
} from 'lucide-react';

const root = '/studio/home/mri/';
const planes = [
  { name: 'Axial', first: 160, stride: 8, left: 'R', right: 'L' },
  { name: 'Coronal', first: 170, stride: 10, left: 'R', right: 'L' },
  { name: 'Sagittal', first: 144, stride: 9, left: 'A', right: 'P' },
];
const frameCount = 9;
const middle = Math.floor(frameCount / 2);

function source(plane: typeof planes[number], frame: number) {
  return root + 't2-' + plane.name.toLowerCase() + '-' + (plane.first + frame * plane.stride) + '.webp';
}

function ScanHeader({ format, title }: { format: string; title: string }) {
  return (
    <div className="scan-header">
      <ScanLine aria-hidden="true" />
      <strong>{format}</strong>
      <span>{title}</span>
      <a href="/studio/home/mri/credits.txt" target="_blank" rel="noreferrer">
        MNI atlas <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export function DicomPreview() {
  const [plane, setPlane] = useState(planes[0]);
  const [frame, setFrame] = useState(middle);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setFrame((f) => (f + 1) % frameCount), 550);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div className="scan-console dicom-preview enter">
      <ScanHeader format="DICOM" title="T2 brain MRI" />
      <div className="scan-body">
        <div className="series-list" role="group" aria-label="MRI plane">
          {planes.map((view) => (
            <button
              key={view.name}
              aria-pressed={view === plane}
              onClick={() => { setPlane(view); setFrame(middle); setPlaying(false); }}
            >
              <Image src={source(view, middle)} alt="" width={90} height={90} loading="eager" />
              {view.name}
            </button>
          ))}
        </div>
        <div className="slice-view" key={plane.name}>
          <span>{plane.name}</span>
          <b>{plane.left}</b>
          <Image
            src={source(plane, frame)}
            alt={plane.name + ' T2 MRI atlas, slice ' + (frame + 1) + ' of ' + frameCount}
            fill
            loading="eager"
          />
          <b>{plane.right}</b>
        </div>
      </div>
      <div className="scan-toolbar">
        <button
          className="cine-button"
          aria-label={playing ? 'Pause slices' : 'Play slices'}
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <label>
          <span>Slice {frame + 1} / {frameCount}</span>
          <input style={{ '--filled': (frame / (frameCount - 1)) * 100 + '%' } as CSSProperties} type="range" aria-label="MRI slice" min={1} max={frameCount} value={frame + 1}
            onChange={(e) => { setPlaying(false); setFrame(e.target.valueAsNumber - 1); }} />
        </label>
      </div>
    </div>
  );
}

// The overlay shares the exact voxel grid of the underlying reference image.
export function TissueView({ file, alt, overlay, light = false }: { file: string; alt: string; overlay: boolean; light?: boolean }) {
  const imageRoot = light ? root + 'hd/' : root;
  return (
    <div className="tissue-view">
      <Image src={imageRoot + file + (light ? '.png' : '.webp')} fill alt={alt} />
      {overlay && <Image className="tissue-layer" src={imageRoot + file + '-wm' + (light ? '.png' : '.webp')} fill alt="White matter labels from the atlas" />}
    </div>
  );
}

export function AtlasComparison() {
  const [opacity, setOpacity] = useState(80);
  const [autoPreview, setAutoPreview] = useState(true);
  const opacityRef = useRef(opacity);
  const directionRef = useRef(-1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    opacityRef.current = opacity;
  }, [opacity]);

  useEffect(() => {
    if (!autoPreview || reduceMotion) return;
    const timer = window.setInterval(() => {
      let next = opacityRef.current + directionRef.current;
      if (next <= 35) {
        next = 36;
        directionRef.current = 1;
      } else if (next >= 85) {
        next = 84;
        directionRef.current = -1;
      }
      opacityRef.current = next;
      setOpacity(next);
    }, 90);
    return () => window.clearInterval(timer);
  }, [autoPreview, reduceMotion]);

  const stopAutoPreview = () => setAutoPreview(false);

  return (
    <div className="atlas-comparison reveal" data-enter="left">
      <ScanHeader format="T1 MRI" title="Axial view" />
      <div className="atlas-comparison-pair" style={{ '--map-opacity': opacity / 100 } as CSSProperties}>
        {[false, true].map((overlay) => (
          <figure key={String(overlay)}>
            <TissueView file="t1-axial-148" alt="Axial T1 MRI from the Colin 27 reference atlas" overlay={overlay} />
            <figcaption>{overlay ? 'White matter map' : 'Source MRI'}</figcaption>
          </figure>
        ))}
      </div>
      <label className="atlas-opacity" data-auto-preview={autoPreview}>
        <span>Map opacity</span>
        <input type="range" min="0" max="100" step="1" value={opacity}
          aria-label="Map opacity" aria-valuetext={opacity + ' percent'}
          onFocus={stopAutoPreview}
          onPointerDown={stopAutoPreview}
          onChange={(event) => { stopAutoPreview(); setOpacity(event.target.valueAsNumber); }} />
        <span aria-hidden="true">{opacity}%</span>
      </label>
    </div>
  );
}

export function NiftiPreview({
  autoIntro = false,
  onIntroComplete,
}: {
  autoIntro?: boolean;
  onIntroComplete?: () => void;
}) {
  const [overlay, setOverlay] = useState(true);
  const [split, setSplit] = useState(42);
  const [comparing, setComparing] = useState(false);
  useEffect(() => {
    if (!autoIntro || !overlay || !onIntroComplete) return;
    const timer = window.setTimeout(onIntroComplete, 2800);
    return () => window.clearTimeout(timer);
  }, [autoIntro, onIntroComplete, overlay]);
  return (
    <div className="scan-console nifti-preview enter">
      <ScanHeader format="NIfTI" title="T1 brain MRI" />
      <div className="map-comparison" data-intro={autoIntro && overlay && !comparing} style={{ '--split': split + '%' } as CSSProperties}>
        <TissueView file="t1-sagittal-164" alt="Sagittal T1 MRI atlas" overlay={overlay} />
        {overlay && (
          <>
            <span className="compare-handle" aria-hidden="true"><ChevronsLeftRight /></span>
            <input aria-label="Compare source MRI and segmentation" type="range"
              aria-valuetext={split + '% source image'} min={0} max={100} value={split}
              onChange={(e) => { setComparing(true); setSplit(e.target.valueAsNumber); }} />
          </>
        )}
      </div>
      <div className="scan-toolbar">
        <span className="map-status" aria-live="polite">
          {overlay ? 'Overlay on' : 'Source only'}
          {overlay && <span className="map-hint"> · Drag to compare</span>}
        </span>
        <button className="map-switch" role="switch" aria-checked={overlay}
          onClick={() => { setComparing(true); setOverlay(!overlay); if (split === 100) setSplit(42); }}>
          Segmentation <i />
        </button>
      </div>
    </div>
  );
}

const workflowStages = [
  {
    title: 'DICOM intake',
    body: 'A study enters the reading queue with its source series attached.',
    kicker: 'Source image first',
    support: 'The original T1 MRI stays visible from the first click.',
    format: 'DICOM',
    icon: Layers3,
    image: 'dicom-intake',
    alt: 'MRI scanner beside a workstation displaying an incoming study',
  },
  {
    title: 'AI analysis / inference',
    body: 'The model highlights anatomy that needs attention while preserving the source image.',
    kicker: 'Color-coded inference',
    support: 'The segmentation stays aligned to the exact source slice.',
    format: 'NIfTI',
    icon: Brain,
    image: 'ai-inference',
    alt: 'Brain MRI analysis workspace with a color-coded tissue map',
  },
  {
    title: 'Explanation',
    body: 'Every output is paired with a visual rationale that makes the model easier to question.',
    kicker: 'Evidence attached',
    support: 'Saliency and plain-language context stay with the finding.',
    format: 'Evidence',
    icon: Layers3,
    image: 'explanation',
    alt: 'Clinician viewing the visual rationale for an MRI finding',
  },
  {
    title: 'Review / evidence link',
    body: 'Compare the source image and model evidence in one calm review surface.',
    kicker: 'Traceable finding',
    support: 'Every highlighted region links back to the underlying image.',
    format: 'Review',
    icon: FlipHorizontal2,
    image: 'evidence-review',
    alt: 'Radiology workstation showing the source images and linked evidence',
  },
  {
    title: 'Human sign-off / report',
    body: 'The radiologist accepts, edits or dismisses the suggestion before reporting.',
    kicker: 'Clinician in control',
    support: 'A review decision is recorded before the signed report returns to the care team.',
    format: 'Report',
    icon: UserRoundCheck,
    image: 'human-signoff',
    alt: 'Clinician reviewing the report before sign-off',
  },
] as const;

interface WorkflowStackCardProps {
  stage: typeof workflowStages[number];
  index: number;
  progress: MotionValue<number>;
}

function WorkflowStackCard({ stage, index, progress }: WorkflowStackCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);
  const cardsBehindLast = workflowStages.length - 1 - index;
  const scale = useTransform(progress, [index * 0.25, 1], [1, 1 - cardsBehindLast * 0.05]);
  const { title, body, kicker, support, icon: Icon } = stage;

  return (
    <div ref={cardRef} className="workflow-stack-card-shell" style={{ zIndex: index + 1 }}>
      <motion.article
        className="workflow-stack-card"
        style={{ scale: reduceMotion || cardsBehindLast === 0 ? 1 : scale, top: `${index * 25}px` }}
        aria-labelledby={`workflow-stack-title-${index}`}
      >
        <div className="workflow-stack-copy">
          <span className="workflow-stack-kicker"><Icon aria-hidden="true" /> {kicker}</span>
          <span className="workflow-stack-count">0{index + 1} / 05</span>
          <h3 id={`workflow-stack-title-${index}`}>{title}</h3>
          <p>{body}</p>
          <div className="workflow-stack-proof">
            <Check aria-hidden="true" />
            <span><strong>{kicker}</strong>{support}</span>
          </div>
          <span className="workflow-stack-status"><i /> Clinician-ready workflow</span>
        </div>
        <div className="workflow-stack-visual">
          <div className="workflow-stack-image-frame">
            <div className="workflow-stack-image-meta">
              <span><Icon aria-hidden="true" /> {stage.format}</span>
            </div>
            <div className="workflow-stack-image">
              <motion.div className="workflow-stack-image-inner" style={{ scale: reduceMotion ? 1 : imageScale }}>
                <Image
                  className="workflow-stack-stage-art"
                  src={`/studio/home/workflow-art/${stage.image}.png`}
                  alt={stage.alt}
                  width={1672}
                  height={941}
                  sizes="(max-width: 900px) 85vw, (max-width: 1600px) 48vw, 760px"
                  loading="eager"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function WorkflowPreview() {
  const stackRef = useRef<HTMLDivElement>(null);
  const headingSnapped = useRef(false);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });
  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      const stack = stackRef.current;
      const section = stack?.closest('.signal-path');
      const head = section?.querySelector<HTMLElement>('.signal-path-head');
      if (!stack || !head) return;
      const stickyTop = Number.parseFloat(getComputedStyle(stack).top) || 84;
      const headRect = head.getBoundingClientRect();
      const stackRect = stack.getBoundingClientRect();
      if (event.deltaY < 0 && headRect.top > stickyTop + 40) headingSnapped.current = false;
      if (event.deltaY > 0 && !headingSnapped.current && headRect.top < stickyTop && stackRect.top > stickyTop + 24) {
        event.preventDefault();
        headingSnapped.current = true;
        window.scrollTo({ top: Math.max(0, window.scrollY + headRect.top - stickyTop), behavior: 'auto' });
      }
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, []);
  return (
    <div ref={stackRef} className="workflow-stack" aria-label="Stacked five-step imaging workflow">
      {workflowStages.map((stage, index) => (
        <WorkflowStackCard
          key={stage.image}
          stage={stage}
          index={index}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}
