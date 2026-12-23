import Image from 'next/image';
import { ButtonLink, Intro, SectionHeader, Cta, Eyebrow } from '../components/Elements';
import { Openings } from '../components/Openings';
import { CareerForm } from '../components/Forms';
import { benefits, jobs, team } from '../data/site';
import { HeartPulse, Clock, BookOpen, ChartLine, TreePalm, Stethoscope } from 'lucide-react';
export const metadata = {
  title: 'Careers',
  description: 'Join ImagingIQ in building AI for the reading room.',
};
const icons = [HeartPulse, Clock, BookOpen, ChartLine, TreePalm, Stethoscope];
const process = [
  ['Intro call', '30 minutes to talk through your interests and the role.'],
  ['Paid take-home', 'A small problem from our backlog that we can discuss together.'],
  ['Deep dive', 'Two hour-long sessions on your craft and collaboration.'],
  ['Offer', 'We share a decision, compensation and feedback within five days.'],
];
export default function Careers() {
  return (
    <>
      <Intro
        label="Careers"
        title="Build tools for the reading room"
        description="Work with clinicians to make AI findings easier to check. Our team works remotely and meets in Gurugram each quarter."
        art={<div className="careers-hero-art"><Image src="/studio/careers/careers-hero.png" alt="Translucent staircase with clinical AI data tiles and a glowing pathway" fill priority sizes="(max-width: 740px) 92vw, 54vw" /></div>}
      >
        <ButtonLink href="#open-roles">View {jobs.length} openings</ButtonLink>
        <ButtonLink variant="secondary" href="/team/">
          Meet the team
        </ButtonLink>
      </Intro>
      <div className="facts">
        <div className="wrap">
          {[
            [String(team.length), 'Team members'],
            ['70%', 'Remote friendly'],
            ['2 weeks', 'Release cadence'],
            ['Series A', 'Funding'],
          ].map(([n, l]) => (
            <div key={l}>
              <div>
                <strong>{n}</strong>
                <span>{l}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section id="open-roles" className="section wrap">
        <SectionHeader eyebrow="Join us" title="Open roles" />
        <Openings />
      </section>
      <section className="wash">
        <div className="wrap section">
          <SectionHeader eyebrow="Benefits" title="Working at ImagingIQ">
            We release every two weeks. Clinician shadowing gives everyone a chance to understand how
            those updates affect the people reading scans.
          </SectionHeader>
          <div className="benefits">
            {benefits.map(([title, p], i) => {
              const I = icons[i];
              return (
                <article className="benefit" key={title}>
                  <I />
                  <h3>{title}</h3>
                  <p>{p}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="wrap section">
        <SectionHeader eyebrow="Interviews" title="What to expect">
          The interview process typically takes two to three weeks.
        </SectionHeader>
        <div className="steps">
          {process.map(([h, p], i) => (
            <article className="reveal" key={h}>
              <strong>0{i + 1}</strong>
              <h3>{h}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap pair form-section no-top">
        <div>
          <Eyebrow>Apply or say hello</Eyebrow>
          <h2>Send us a note</h2>
          <p>
            Tell us about the kind of work you want to do. We welcome open applications and reply to
            every applicant.
          </p>
          <figure className="contact-visual careers-contact-visual"><Image src="/studio/contact/contact-hero.png" alt="Soft translucent speech bubbles and an envelope representing a conversation with ImagingIQ" width={1774} height={887} /></figure>
          <div className="careers-visual-cta">
            <p>Not seeing the right opening? Tell us what you want to build.</p>
            <ButtonLink href="/contact/" variant="secondary">Talk to the team</ButtonLink>
          </div>
        </div>
        <CareerForm />
      </section>
      <Cta
        title="Stay in the loop"
        body="Explore the latest research notes from our team."
        href="/insights/"
        action="Read insights"
      />
    </>
  );
}
