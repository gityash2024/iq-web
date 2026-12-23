import { ButtonLink, Intro, Cta } from '../components/Elements';
import { Workspace } from '../components/Workspace';
import { Modules } from '../components/Modules';
import { solutions } from '../data/site';
import { productIcons } from '../components/Visuals';
import { ArrowDownRight } from 'lucide-react';
export const metadata = {
  title: 'Solutions',
  description: 'Imaging intelligence, triage, reporting and integration.',
};
export default function Solutions() {
  return (
    <>
      <Intro
        label="Solutions"
        title="One connected imaging workflow"
        description="Choose the tools your reading room needs, from analyzing a scan to sending the reviewed report back to the patient record."
        art={<Workspace mode="intake" />}
      >
        <ButtonLink href="/contact/">Talk to an architect</ButtonLink>
        <ButtonLink href="/explainable-ai/" variant="secondary">
          Explainable AI
        </ButtonLink>
      </Intro>
      <nav className="wrap shortcuts" aria-label="Solution modules">
        {solutions.map((s, i) => {
          const I = productIcons[i];
          return (
            <a key={s.number} href={'#solution-' + s.number}>
              <I />
              {s.cardTitle}
              <ArrowDownRight />
            </a>
          );
        })}
      </nav>
      <Modules />
      <Cta
        title="Discuss your integration"
        body="Walk through PACS and EHR integration options for your environment."
        action="Talk to an architect"
      />
    </>
  );
}
