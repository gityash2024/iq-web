import { ButtonLink, Intro, Cta, SectionHeader, Eyebrow } from '../components/Elements';
import { MriWorklistCard } from '../components/Workspace';
import { DraftEvidenceCard, EvidenceInspector, ReviewWorkflow } from '../components/ExplainableInteractions';
export const metadata = {
  title: 'Explainable AI',
  description: 'Explore evidence, calibration and clinician review.',
};
export default function Explainable() {
  return (
    <>
      <Intro
        label="Explainable AI"
        title="Trace a finding to the scan"
        description="Inspect the same finding across Axial, Coronal and Orbit views, with the source image and model evidence kept together for review."
        art={<MriWorklistCard />}
      >
        <ButtonLink href="/contact/">Request a demo</ButtonLink>
        <ButtonLink variant="secondary" href="/solutions/">
          Explore solutions
        </ButtonLink>
      </Intro>
      <section className="wrap section">
        <SectionHeader eyebrow="Evidence" title="Four ways to inspect a suggestion" />
        <EvidenceInspector />
      </section>
      <section className="wash">
        <div className="wrap section pair">
          <DraftEvidenceCard />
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
        <ReviewWorkflow />
      </section>
      <Cta />
    </>
  );
}
