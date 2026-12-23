import { Artwork } from '../components/Artwork';
import { ButtonLink, Intro, Cta, SectionHeader, Eyebrow } from '../components/Elements';
import { ClinicalViewer } from '../components/ClinicalViewer';
import { JourneyStory } from '../components/Showcase';
import { ScanSearch, Focus, NotebookText, ChartNoAxesCombined } from 'lucide-react';
export const metadata = {
  title: 'Explainable AI',
  description: 'Explore evidence, calibration and clinician review.',
};
const signals = [
  ['Saliency overlays', 'See which regions are associated with a model prediction.', ScanSearch],
  ['Attention weights', 'Explore how the model distributes attention across the image.', Focus],
  ['Clinical summaries', 'Follow the references from the draft back to the scan.', NotebookText],
  ['Calibrated confidence', 'Compare model probabilities against reviewed labels.', ChartNoAxesCombined],
] as const;
export default function Explainable() {
  return (
    <>
      <Intro
        label="Explainable AI"
        title="Trace a finding to the scan"
        description="Explore the MRI atlas by dragging across a slice. Switch planes to see how a different view changes the context for review."
        art={<ClinicalViewer />}
      >
        <ButtonLink href="/contact/">Request a demo</ButtonLink>
        <ButtonLink variant="secondary" href="/solutions/">
          Explore solutions
        </ButtonLink>
      </Intro>
      <section className="wrap section">
        <SectionHeader eyebrow="Evidence" title="Four ways to inspect a suggestion" />
        <div className="steps">
          {signals.map(([h, p, I]) => (
            <article className="reveal" key={h}>
              <I />
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wash">
        <div className="wrap section pair">
          <Artwork motif="sign" alt="Illustration of a reviewed MRI" />
          <div>
            <Eyebrow>Human oversight</Eyebrow>
            <h2>Every finding starts as a draft</h2>
            <p>
              Radiologists accept, modify or dismiss suggestions. Every correction is logged and each
              signed report records who reviewed it.
            </p>
            <ButtonLink href="/case-clinician-loop/" variant="secondary">
              View the case study
            </ButtonLink>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <SectionHeader eyebrow="Workflow" title="How a study moves through review" />
        <JourneyStory />
      </section>
      <Cta />
    </>
  );
}
