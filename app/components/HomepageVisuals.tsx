import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, CircleDot, FileCheck2, Layers3, ScanLine } from 'lucide-react';
import { Eyebrow, ButtonLink } from './Elements';
import { WorkflowPreview } from './ScanPreview';

const surfaces = [
  {
    title: 'A reading room that shows its work',
    body: 'Move from the source scan to the evidence behind a finding without leaving the clinical workflow.',
    image: '/studio/home/evidence-review-realistic.webp',
    alt: 'Reading station displaying a brain MRI beside its evidence overlay',
    label: 'Evidence review · synthetic interface',
    className: 'surface-evidence',
    href: '/explainable-ai/',
    enter: 'left',
  },
  {
    title: 'A worklist built for the next decision',
    body: 'Keep the queue, study context and model signals in one calm workspace so teams can act with confidence.',
    image: '/studio/home/worklist-realistic.webp',
    alt: 'Chest CT with the study worklist open on the same monitor',
    label: 'Study worklist · synthetic interface',
    className: 'surface-worklist',
    href: '/solutions/#solution-03',
    enter: 'right',
  },
] as const;

export function SignalPath() {
  return (
    <section className="signal-path wrap study-atlas" id="signal-path" aria-labelledby="signal-path-title">
      <div className="signal-path-head reveal">
        <div>
          <Eyebrow>Reference atlas</Eyebrow>
          <h2 id="signal-path-title">Review a brain MRI.</h2>
        </div>
        <p>
          Scroll through five stages, from DICOM intake to the signed report.
          <br />
          <a href="#finding-evidence">Compare a source slice with its tissue map</a>.
        </p>
      </div>
      <WorkflowPreview />
    </section>
  );
}

export function ReadingRoomSurfaces() {
  return (
    <section className="reading-room" id="reading-station" aria-labelledby="reading-room-title">
      <div className="wrap">
        <div className="reading-room-head">
          <div>
            <Eyebrow>Built for the reading room</Eyebrow>
            <h2 id="reading-room-title">At the reading station.</h2>
          </div>
          <p>
            Open a study from the queue, inspect its supporting evidence and follow the report back to the systems your team already uses.
          </p>
        </div>
        <div className="surface-grid">
          {surfaces.map((surface) => (
            <Link className={`surface-card reveal ${surface.className}`} data-enter={surface.enter} href={surface.href} key={surface.title}>
              <figure className="surface-image">
                <Image src={surface.image} alt={surface.alt} width={1672} height={941} sizes="(max-width: 740px) 94vw, 46vw" />
                <figcaption>{surface.label}</figcaption>
              </figure>
              <div className="surface-copy">
                <h3>{surface.title}</h3>
                <p>{surface.body}</p>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </Link>
          ))}
          <article className="surface-card surface-trust reveal" data-enter="right">
            <div className="surface-art">
              <Image src="/studio/home/report-handoff.webp" width={1440} height={960}
                alt="Illustration of a clinician reviewing brain scans and a structured report on adjacent monitors"
                sizes="(max-width: 740px) 94vw, 46vw" />
            </div>
            <div className="surface-copy">
              <h3>From the reading room to the care team.</h3>
              <p>Once the radiologist signs off, the report and its supporting images can return to the systems the care team already uses.</p>
              <dl className="surface-systems">
                <div><dt>PACS</dt><dd>Image archive</dd></div>
                <div><dt>RIS</dt><dd>Study workflow</dd></div>
                <div><dt>EHR</dt><dd>Patient record</dd></div>
              </dl>
              <ButtonLink href="/solutions/#solution-06" variant="secondary">Explore integration</ButtonLink>
            </div>
          </article>
        </div>
        <div className="surface-ribbon" role="list" aria-label="Workflow principles">
          <span role="listitem"><ScanLine /> Source image first</span>
          <span role="listitem"><Layers3 /> Evidence attached</span>
          <span role="listitem"><FileCheck2 /> Human sign-off</span>
          <span role="listitem"><CircleDot /> Audit-ready history</span>
        </div>
      </div>
    </section>
  );
}

export function HomepageBanner() {
  return (
    <section className="wrap home-banner" id="clinical-judgment" aria-labelledby="clinical-judgment-title">
      <div className="home-banner-copy reveal" data-enter="left">
        <Eyebrow>Designed around clinical judgment</Eyebrow>
        <h2 id="clinical-judgment-title">Less hunting. <span>More seeing.</span></h2>
        <p>Give your team a clearer path from the first slice to the final report, with the radiologist always in control.</p>
        <div className="home-banner-actions">
          <ButtonLink href="/contact/">Request a demo</ButtonLink>
          <span><Check aria-hidden="true" /> No PHI in a walkthrough</span>
        </div>
      </div>
      <figure className="home-banner-figure reveal" data-enter="right">
        <Image src="/studio/home/clinical-consult.webp" width={1440} height={960}
          alt="Two clinicians examining brain MRI films together at a lightbox"
          sizes="(max-width: 740px) 90vw, 48vw" />
      </figure>
    </section>
  );
}
