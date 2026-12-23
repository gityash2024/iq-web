import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  FileCheck2,
  Network,
  ScanLine,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react';
import { ButtonLink, Crumb, Eyebrow } from '../components/Elements';
import './about.css';

export const metadata = {
  title: 'About',
  description: 'The product principles behind ImagingIQ.',
};

const capabilities = [
  { icon: ScanLine, number: '01', title: 'Explainable intelligence', body: 'Every suggestion stays connected to the scan, the signal and the reason it was surfaced.', accent: 'violet' },
  { icon: Network, number: '02', title: 'Workflow that fits', body: 'DICOM, PACS, RIS and reporting workflows come together without another disconnected queue.', accent: 'cyan' },
  { icon: UserRoundCheck, number: '03', title: 'Human oversight', body: 'Clinicians can accept, edit or dismiss a finding, with every decision ready for review later.', accent: 'pink' },
  { icon: ShieldCheck, number: '04', title: 'Responsible deployment', body: 'Security, monitoring and auditability are part of the product from the first production study.', accent: 'blue' },
] as const;

const beliefs = [
  ['Evidence earns trust', 'A model should show its work in the same place a clinician makes a decision.'],
  ['Clinicians stay in command', 'Automation should reduce friction around expertise, never replace accountability.'],
  ['Production is the proving ground', 'We measure value in the reading room, under real volume and real constraints.'],
] as const;

const workflow = [
  ['01', 'Intake', 'A study arrives through the systems your team already uses.'],
  ['02', 'Signal', 'Models prioritize what deserves attention and explain why.'],
  ['03', 'Review', 'The evidence is visible, inspectable and easy to correct.'],
  ['04', 'Report', 'A signed decision moves forward with a clear audit trail.'],
] as const;

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="wrap">
          <Crumb title="About ImagingIQ" />
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <Eyebrow>About ImagingIQ</Eyebrow>
              <h1>Clinical intelligence with a clear point of view.</h1>
              <p>We make medical imaging AI easier to question, easier to deploy and easier to trust in the moments that matter.</p>
              <div className="about-hero-actions">
                <ButtonLink href="/contact/">Talk to our team</ButtonLink>
                <Link className="about-text-link" href="/solutions/">Explore the platform <ArrowUpRight size={17} /></Link>
              </div>
              <div className="about-hero-note"><span><Check size={15} /></span>Built around evidence, oversight and the realities of clinical work.</div>
            </div>
            <div className="about-hero-art" aria-label="A translucent brain with connected intelligence signals">
              <div className="about-hero-art-glow" />
              <Image src="/studio/about/about-hero.png" alt="Translucent brain with cyan and violet intelligence signals" fill priority sizes="(max-width: 740px) 92vw, 54vw" />
              <span className="about-art-tag about-art-tag-top">Evidence layer</span>
              <span className="about-art-tag about-art-tag-bottom">Human sign-off</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-signal-strip" aria-label="ImagingIQ at a glance">
        <div className="wrap about-signal-grid">
          <div><strong>01</strong><span>Evidence first</span></div>
          <div><strong>02</strong><span>Human-led decisions</span></div>
          <div><strong>03</strong><span>Production ready</span></div>
          <div><strong>04</strong><span>Connected by design</span></div>
        </div>
      </section>

      <section className="about-section wrap" aria-labelledby="about-offer-title">
        <div className="about-section-intro"><div><Eyebrow>What we offer</Eyebrow><h2 id="about-offer-title">A better layer between the scan and the decision.</h2></div><p>ImagingIQ brings the model, the evidence and the workflow into one calm place for clinical teams.</p></div>
        <div className="about-capability-grid">
          {capabilities.map(({ icon: Icon, number, title, body, accent }) => (
            <article className={`about-capability about-capability-${accent}`} key={number}>
              <div className="about-card-top"><span>{number}</span><Icon size={23} /></div>
              <h3>{title}</h3><p>{body}</p><span className="about-card-arrow"><ArrowUpRight size={17} /></span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-beliefs" aria-labelledby="about-beliefs-title">
        <div className="wrap">
          <div className="about-section-intro about-section-intro-light"><div><Eyebrow>What we believe</Eyebrow><h2 id="about-beliefs-title">The standard is simple. Make the next decision clearer.</h2></div><p>Our product choices start with the people who carry responsibility for care.</p></div>
          <div className="about-belief-grid">
            {beliefs.map(([title, body], index) => <article className="about-belief" key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className="about-section wrap" aria-labelledby="about-flow-title">
        <div className="about-section-intro"><div><Eyebrow>Designed for the reading room</Eyebrow><h2 id="about-flow-title">From incoming study to signed report.</h2></div><p>One connected path keeps the work moving while preserving the context behind every choice.</p></div>
        <div className="about-workflow">
          {workflow.map(([number, title, body], index) => <article className="about-workflow-step" key={number}><div className="about-workflow-number">{number}</div><div><h3>{title}</h3><p>{body}</p></div>{index < workflow.length - 1 && <ArrowRight className="about-workflow-arrow" size={20} aria-hidden="true" />}</article>)}
        </div>
      </section>

      <section className="about-trust" aria-labelledby="about-trust-title">
        <div className="wrap about-trust-grid">
          <div><Eyebrow>Built for real-world care</Eyebrow><h2 id="about-trust-title">The details that make adoption feel dependable.</h2><p>From interoperability to audit trails, the foundation is ready for the environments clinical teams already trust.</p><Link className="about-text-link about-text-link-dark" href="/privacy/">Review our trust principles <ArrowUpRight size={17} /></Link></div>
          <div className="about-trust-list">
            {[[Database, 'DICOM · HL7 FHIR', 'Fits existing imaging infrastructure'], [FileCheck2, 'Traceable reports', 'Every correction stays visible'], [ShieldCheck, 'Privacy by default', 'On-prem, VPC or hybrid deployment']].map(([Icon, title, body]) => <div key={title as string}><span><Icon size={21} /></span><div><strong>{title as string}</strong><p>{body as string}</p></div></div>)}
          </div>
        </div>
      </section>

      <section className="wrap about-final-cta"><div><Eyebrow>Start a conversation</Eyebrow><h2>See what a clearer workflow could change.</h2></div><ButtonLink href="/contact/">Request a demo</ButtonLink></section>
    </div>
  );
}
