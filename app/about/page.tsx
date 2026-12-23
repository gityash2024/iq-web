import { Artwork } from '../components/Artwork';
import { ButtonLink, Cta, Intro, SectionHeader } from '../components/Elements';
import { Leadership, PortraitNote } from '../components/People';
import { Facts } from '../components/Visuals';
import { ClinicalViewer } from '../components/ClinicalViewer';
import { principles } from '../data/site';
export const metadata = { title: 'About', description: 'The people and principles behind ImagingIQ.' };
export default function About() {
  return (
    <>
      <Intro
        label="About ImagingIQ"
        title="AI that clinicians can question"
        description="We build imaging tools that let radiologists trace a suggestion to the original scan, correct it and document their decision."
        art={<Artwork motif="research" alt="Brain atlas surrounded by a network of model connections" />}
      >
        <ButtonLink href="/team/">Meet the team</ButtonLink>
        <ButtonLink variant="secondary" href="/contact/">
          Get in touch
        </ButtonLink>
      </Intro>
      <Facts company />
      <section className="section wrap pair">
        <div>
          <SectionHeader eyebrow="Principles" title="How we work" />
          {principles.map((p) => (
            <div className="principle" key={p.number}>
              <span>{p.number}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            </div>
          ))}
        </div>
        <ClinicalViewer />
      </section>
      <section className="wrap section no-top pair">
        <Leadership />
        <div>
          <SectionHeader eyebrow="Leadership" title="Based in Gurugram" />
          <p>
            Rajeev Sachdeva leads ImagingIQ with a focus on explainable medical AI, thoughtful deployment
            and the people responsible for care.
          </p>
          <PortraitNote />
          <ButtonLink href="/team/" variant="secondary">
            View the team
          </ButtonLink>
        </div>
      </section>
      <Cta title="Tell us about your reading room" action="Get in touch" />
    </>
  );
}
