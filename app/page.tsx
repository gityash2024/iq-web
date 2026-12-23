import { AtlasComparison } from './components/ScanPreview';
import { ButtonLink, Cta, Eyebrow, SectionHeader } from './components/Elements';
import { Facts, SolutionLinks, Standards } from './components/Visuals';
import { Showcase } from './components/Showcase';
import { StoryGrid } from './components/Cards';
import { Check, Quote, ArrowUpRight } from 'lucide-react';
import { cases, insights } from './data/site';
import './components/opening.css';
import './components/home.css';
import { HomepageBanner, ReadingRoomSurfaces, SignalPath } from './components/HomepageVisuals';
import { CookieBanner, WelcomeBanner } from './components/HomeNotices';

function DemoBand() {
  return (
    <section className="wrap demo-band reveal">
      <div className="demo-band-copy">
        <Eyebrow>See it in context</Eyebrow>
        <h2>Bring one study. Leave with a clearer workflow.</h2>
        <p>
          Walk through your PACS handoff, review one model output and see exactly where a clinician keeps
          control.
        </p>
        <div className="actions">
          <ButtonLink href="/contact/">Book a clinical walkthrough</ButtonLink>
          <ButtonLink href="/case-studies/" variant="secondary">
            Browse deployments
          </ButtonLink>
        </div>
      </div>
      <div className="demo-band-notes">
        {['15 min · workflow mapping', 'One sample study · no PHI', 'A real person follows up'].map(
          (text) => (
            <div key={text}>
              <ArrowUpRight size={17} />
              {text}
            </div>
          ),
        )}
      </div>
    </section>
  );
}
export const metadata = {
  title: 'Explainable AI for medical imaging',
  description: 'Trace each finding back to the scan, review the evidence and sign the report.',
};
export default function Home() {
  return (
    <>
      <WelcomeBanner />
      <div className="home-opening">
        <Showcase />
        <Facts />
      </div>
      <SignalPath />
      <ReadingRoomSurfaces />
      <HomepageBanner />
      <section className="wash" id="platform">
        <div className="section wrap">
          <SectionHeader
            eyebrow="Solutions"
            title="The imaging platform"
            href="/solutions/"
            action="Explore all solutions"
          />
          <SolutionLinks />
        </div>
      </section>
      <section className="section wrap pair finding-evidence" id="finding-evidence" aria-labelledby="finding-evidence-title">
        <AtlasComparison />
        <div className="finding-copy reveal" data-enter="right">
          <Eyebrow>Explainable AI</Eyebrow>
          <h2 id="finding-evidence-title">See what informed a finding</h2>
          <p>
            ImagingIQ links each suggestion to its source image for review. Try adjusting the atlas
            overlay to see how a white matter map lines up with the original MRI.
          </p>
          <ul className="checks">
            {[
              'Saliency and attention overlays',
              'Plain-language summaries tied to the scan',
              'Clinician edits and a traceable review history',
            ].map((s) => (
              <li key={s}>
                <Check />
                {s}
              </li>
            ))}
          </ul>
          <ButtonLink variant="secondary" href="/explainable-ai/">
            Explore explainable AI
          </ButtonLink>
        </div>
      </section>
      <section className="wrap section no-top" id="connected-systems">
        <SectionHeader eyebrow="Security and interoperability" title="How ImagingIQ fits your systems" />
        <Standards />
      </section>
      <DemoBand />
      <section className="wash" id="inside-reading-room" aria-label="Inside the reading room">
        <div className="section wrap">
          <SectionHeader
            eyebrow="Case studies"
            title="Inside the reading room"
            action="All case studies"
            href="/case-studies/"
          />
          <StoryGrid illustrated items={cases.slice(0, 3)} />
          <figure className="reading-quote reveal">
            <Quote aria-hidden="true" />
            <blockquote>
              “It’s the first AI I’ve actually trusted in a reading room. The model points at exactly
              what it noticed — and shows me what it didn’t. That changes the conversation entirely.”
            </blockquote>
            <figcaption><strong>Dr. Madhuri</strong><span>Krsnaa Diagnostics</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="section wrap" id="latest-insights">
        <SectionHeader
          eyebrow="Insights"
          title="Latest research notes"
          action="All insights"
          href="/insights/"
        />
        <StoryGrid illustrated items={insights.slice(0, 3)} />
      </section>
      <Cta
        visual="/studio/home/workflow-visual.webp"
        visualAlt="Connected medical imaging workflow from scan analysis to clinician sign-off"
      />
      <CookieBanner />
    </>
  );
}
