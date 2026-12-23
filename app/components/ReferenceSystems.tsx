import Image from 'next/image';
import { ArrowUpRight, CircleDot, FileCheck2, Layers3, ScanLine, ShieldCheck } from 'lucide-react';
import { Eyebrow } from './Elements';

const principles = [
  { number: '01', title: 'Evidence stays attached', body: 'Every finding keeps a direct path back to the source image and the reviewer who signed it.', icon: ScanLine },
  { number: '02', title: 'Context stays in view', body: 'Worklist, model signal and clinical notes share one surface so the next decision has its context.', icon: Layers3 },
  { number: '03', title: 'Systems stay accountable', body: 'The audit trail travels with the report across PACS, RIS and EHR handoffs.', icon: ShieldCheck },
] as const;

export function ReferenceSystems() {
  return (
    <section className="reference-stage wrap" id="signal-systems" aria-labelledby="signal-systems-title">
      <div className="reference-stage-copy">
        <div className="reference-stage-heading">
          <Eyebrow>Clinical evidence</Eyebrow>
          <h2 id="signal-systems-title">Evidence that stays in view.</h2>
          <p>ImagingIQ keeps the image, the model and the clinical decision on one continuous path. The interface gives teams a clear place to look at every handoff.</p>
        </div>
        <div className="reference-principles">
          {principles.map(({ number, title, body, icon: Icon }) => (
            <article className="reference-principle reveal" key={number}>
              <span className="reference-principle-number">{number}</span>
              <div className="reference-principle-icon"><Icon aria-hidden="true" /></div>
              <div><h3>{title}</h3><p>{body}</p></div>
              <ArrowUpRight aria-hidden="true" className="reference-principle-arrow" />
            </article>
          ))}
        </div>
      </div>
      <aside className="reference-stage-visual" aria-label="ImagingIQ signal systems preview">
        <div className="reference-clinical-console">
          <header className="reference-console-header">
            <div className="reference-console-title">
              <ScanLine aria-hidden="true" />
              <div><strong>Brain MRI</strong><span>T1 · Axial · Review workspace</span></div>
            </div>
            <span className="reference-console-status"><CircleDot aria-hidden="true" /> Review ready</span>
          </header>
          <div className="reference-console-body">
            <div className="reference-console-image">
              <Image src="/studio/home/mri/t1-axial-208.webp" alt="Axial T1 brain MRI slice" fill sizes="(max-width: 900px) 100vw, 55vw" />
              <div className="reference-console-marker marker-one" aria-hidden="true" />
              <div className="reference-console-marker marker-two" aria-hidden="true" />
              <div className="reference-console-image-meta"><span>Slice 18 / 36</span><span>R&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;L</span></div>
            </div>
            <div className="reference-console-summary">
              <div className="reference-summary-label"><FileCheck2 aria-hidden="true" /><span>Explainable finding</span></div>
              <h3>White matter review</h3>
              <p>Source image and model evidence are linked for clinician sign-off.</p>
              <div className="reference-confidence"><span>Model confidence</span><strong>0.92</strong><i><b /></i></div>
              <dl>
                <div><dt>Source</dt><dd>T1 axial</dd></div>
                <div><dt>Map</dt><dd>White matter</dd></div>
                <div><dt>Reviewer</dt><dd>Pending sign-off</dd></div>
              </dl>
              <button type="button" className="reference-review-button"><span>Open evidence</span><ArrowUpRight aria-hidden="true" /></button>
            </div>
          </div>
          <footer className="reference-console-footer">
            <span><i className="is-active" /> Source MRI</span><span><i /> Tissue map</span><span><i /> Structured report</span><b>Audit trail attached</b>
          </footer>
        </div>
        <div className="reference-visual-caption"><span><ScanLine aria-hidden="true" /> Source image</span><span><FileCheck2 aria-hidden="true" /> Model evidence</span><span>Human sign-off</span></div>
      </aside>
    </section>
  );
}
