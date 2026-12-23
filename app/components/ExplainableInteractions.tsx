'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  FileCheck2,
  Layers3,
  ListChecks,
  ScanLine,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from 'lucide-react';
import { MriSlideCarousel } from './MriSlideCarousel';
import { TissueView } from './ScanPreview';

const evidenceSignals = [
  {
    title: 'Saliency overlays',
    short: 'Locate the evidence',
    body: 'See which regions are associated with the model prediction and trace each highlight back to the source slice.',
    proof: ['Region: right basal ganglia', 'Source: T1 axial · slice 18 / 36', 'Confidence: 0.92'],
    icon: ScanLine,
  },
  {
    title: 'Attention weights',
    short: 'Understand the context',
    body: 'Explore how the model distributes attention across anatomy before deciding whether the suggestion is clinically relevant.',
    proof: ['Primary signal: ventricular contour', 'Context window: 42 mm', 'Model pass: 3 of 3'],
    icon: Layers3,
  },
  {
    title: 'Clinical summaries',
    short: 'Follow the references',
    body: 'Follow the plain-language summary back to the scan, series and exact finding that support the draft.',
    proof: ['Finding: hyperintense focus', 'Linked series: Brain MRI T1', 'Reviewer note: required'],
    icon: ClipboardCheck,
  },
  {
    title: 'Calibrated confidence',
    short: 'Check the probability',
    body: 'Compare the model probability with reviewed labels and see where the confidence sits before sign-off.',
    proof: ['Model probability: 0.92', 'Calibrated range: 0.86–0.95', 'Reference set: 4,812 studies'],
    icon: ShieldCheck,
  },
] as const;

export function EvidenceInspector() {
  const [active, setActive] = useState(0);
  const signal = evidenceSignals[active];
  const Icon = signal.icon;

  return (
    <div className="evidence-inspector">
      <div className="evidence-inspector-nav" role="tablist" aria-label="Evidence signals">
        {evidenceSignals.map((item, index) => {
          const SignalIcon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
            >
              <span className="evidence-signal-icon"><SignalIcon aria-hidden="true" /></span>
              <span>
                <b>0{index + 1}</b>
                <strong>{item.title}</strong>
                <small>{item.short}</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <div className="evidence-inspector-panel" role="tabpanel">
        <div className="evidence-inspector-copy">
          <span className="evidence-live"><i /> Evidence linked to the scan</span>
          <div className="evidence-panel-title"><Icon aria-hidden="true" /><span>{signal.title}</span></div>
          <p>{signal.body}</p>
          <ul>
            {signal.proof.map((line) => <li key={line}><Check aria-hidden="true" />{line}</li>)}
          </ul>
        </div>
        <div className={`evidence-inspector-visual evidence-visual-${active}`} aria-label={`${signal.title} preview`}>
          {active < 2 ? (
            <>
              <TissueView file="t1-axial-193" alt="T1 axial brain MRI with evidence overlay" overlay />
              <span className="evidence-target" aria-hidden="true" />
              <span className="evidence-visual-label">Source MRI · Axial · 18 / 36</span>
            </>
          ) : active === 2 ? (
            <div className="evidence-summary-card">
              <span><FileCheck2 aria-hidden="true" /> Evidence summary</span>
              <strong>Right basal ganglia focus</strong>
              <p>Small hyperintense focus on T1 axial series. Linked to the highlighted region for review.</p>
              <div><b>0.92</b><span>confidence</span><i /></div>
            </div>
          ) : (
            <div className="evidence-confidence-card">
              <span>Calibrated model probability</span>
              <strong>0.92</strong>
              <div className="confidence-meter"><i /></div>
              <small>Reviewed labels · 4,812 studies</small>
              <div className="confidence-pills"><b>High signal</b><b>Within range</b></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DraftEvidenceCard() {
  return (
    <div className="draft-evidence-card">
      <div className="draft-evidence-head">
        <span><ScanLine aria-hidden="true" /> T1 brain MRI</span>
        <b><i /> Evidence linked</b>
      </div>
      <div className="draft-evidence-image">
        <TissueView file="t1-axial-193" alt="T1 axial brain MRI evidence image" overlay />
        <span className="draft-evidence-target" aria-hidden="true" />
        <span className="draft-evidence-callout">Finding 01 · right basal ganglia</span>
      </div>
      <div className="draft-evidence-foot">
        <span>AI suggestion</span>
        <strong>Hyperintense focus</strong>
        <b>0.92 confidence</b>
      </div>
    </div>
  );
}

const reviewStages = [
  {
    label: 'DICOM intake',
    title: 'A study enters the worklist.',
    body: 'The DICOM listener picks up the study and keeps its series, metadata and source image together.',
    icon: ScanLine,
  },
  {
    label: 'Inference',
    title: 'The model identifies a signal.',
    body: 'The model reviews the series and marks the anatomy that needs a closer look.',
    icon: Sparkles,
  },
  {
    label: 'Explanation',
    title: 'Evidence stays attached.',
    body: 'The suggestion arrives with its source slice, saliency map and calibrated confidence.',
    icon: Layers3,
  },
  {
    label: 'Review',
    title: 'A radiologist makes the call.',
    body: 'Accept, modify or dismiss the draft while keeping the source image one click away.',
    icon: UserRoundCheck,
  },
  {
    label: 'Report',
    title: 'The signed report returns.',
    body: 'The final decision and its evidence link travel back to the patient record.',
    icon: FileCheck2,
  },
] as const;

export function ReviewWorkflow() {
  const [active, setActive] = useState(0);
  const [decision, setDecision] = useState('');
  const stage = reviewStages[active];
  const Icon = stage.icon;

  return (
    <div className="review-workflow">
      <div className="review-workflow-tabs" role="tablist" aria-label="Study review workflow">
        {reviewStages.map((item, index) => {
          const StageIcon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={active === index}
              onClick={() => setActive(index)}
            >
              <span><StageIcon aria-hidden="true" /></span>
              <b>0{index + 1}</b>
              <strong>{item.label}</strong>
            </button>
          );
        })}
      </div>
      <div className="review-workflow-panel">
        <div className="review-workflow-copy">
          <span className="review-workflow-kicker"><Icon aria-hidden="true" /> {stage.label}</span>
          <small>0{active + 1} / 05</small>
          <h3>{stage.title}</h3>
          <p>{stage.body}</p>
          <span className="review-workflow-proof"><Check aria-hidden="true" /> Source image and audit trail stay connected</span>
        </div>
        <div className="review-workflow-visual">
          {active === 0 ? (
            <div className="review-worklist-shell">
              <div className="review-worklist-head"><ListChecks aria-hidden="true" /><strong>Study worklist</strong><span>Interactive example</span></div>
              <MriSlideCarousel />
            </div>
          ) : active === 1 ? (
            <div className="review-stage-image"><TissueView file="t1-axial-193" alt="AI inference on a T1 axial brain MRI" overlay /><span>AI inference · right basal ganglia</span></div>
          ) : active === 2 ? (
            <div className="review-explanation-card">
              <div><Sparkles aria-hidden="true" /><strong>Explainable finding</strong><b>0.92</b></div>
              <p>Hyperintense focus linked to the source slice and saliency overlay.</p>
              <div className="review-evidence-row"><span>Source slice</span><b>T1 axial · 18 / 36</b></div>
              <div className="review-evidence-row"><span>Evidence region</span><b>Right basal ganglia</b></div>
              <div className="review-evidence-row"><span>Calibration</span><b>Within reviewed range</b></div>
            </div>
          ) : active === 3 ? (
            <div className="review-decision-card">
              <div className="review-decision-head"><UserRoundCheck aria-hidden="true" /><span>Human review</span><b>Required</b></div>
              <strong>Hyperintense focus</strong>
              <p>Right basal ganglia · 2.1 × 1.8 cm</p>
              <div className="review-decision-actions">
                {['Accept', 'Modify', 'Dismiss'].map((action) => <button key={action} type="button" aria-pressed={decision === action} onClick={() => setDecision(action)}>{action}</button>)}
              </div>
              <small>{decision ? `${decision} recorded for this example.` : 'Choose how to handle the draft suggestion.'}</small>
            </div>
          ) : (
            <div className="review-report-card">
              <div><FileCheck2 aria-hidden="true" /><strong>Signed report</strong><span>Ready to send</span></div>
              <p><b>Findings</b><br />Non-contrast MRI demonstrates a hyperintense focus in the right basal ganglia.</p>
              <p><b>Evidence</b><br />Source slice and reviewer decision attached.</p>
              <div><ShieldCheck aria-hidden="true" /> Human sign-off complete</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
