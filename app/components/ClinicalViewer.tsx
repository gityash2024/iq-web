'use client';

import Image from 'next/image';
import { useState } from 'react';

export function ClinicalViewer() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <div
      className="clinical-viewer"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
        setTilt({ x, y });
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      aria-label="Interactive clinical evidence preview"
    >
      <div className="clinical-viewer-stage" style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}>
        <div className="clinical-viewer-photo">
          <Image src="/assets/master/master-radiology.jpg" alt="Radiologist reviewing medical imaging" fill priority sizes="(max-width: 900px) 92vw, 48vw" />
          <div className="viewer-scanline" />
          <span className="viewer-corner viewer-corner-tl" />
          <span className="viewer-corner viewer-corner-tr" />
          <span className="viewer-corner viewer-corner-bl" />
          <span className="viewer-corner viewer-corner-br" />
          <span className="viewer-label viewer-label-study">STUDY 2407-A · BRAIN MRI</span>
          <span className="viewer-label viewer-label-review">CLINICIAN REVIEW</span>
        </div>
        <div className="clinical-viewer-card clinical-viewer-card-top">
          <span className="viewer-card-kicker">EVIDENCE LINKED</span>
          <strong>Right frontal lesion</strong>
          <span className="viewer-card-meta">Segmentation · T1 + FLAIR</span>
        </div>
        <div className="clinical-viewer-card clinical-viewer-card-bottom">
          <span className="viewer-card-kicker">REVIEW STATUS</span>
          <strong><i /> Awaiting sign-off</strong>
          <span className="viewer-card-meta">Accept · edit · override</span>
        </div>
      </div>
      <div className="viewer-rail" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
      <p className="viewer-hint"><span>↔</span> Move across the evidence view</p>
    </div>
  );
}
