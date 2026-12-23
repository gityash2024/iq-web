'use client';
import Image from 'next/image';
import { TissueView } from './ScanPreview';
import { useState } from 'react';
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

export function Workspace({ mode, reference = false }: { mode: 'intake' | 'review' | 'report'; reference?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [overlay, setOverlay] = useState(true);
  const [reviewed, setReviewed] = useState(false);
  const intake = mode === 'intake',
    report = mode === 'report';
  const views = reference ? referenceSeries : series;
  const Icon = intake ? ListOrdered : report ? FileCheck2 : ScanLine;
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
