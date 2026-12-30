import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  FileCheck2,
  Network,
  ShieldCheck,
  Stethoscope,
  Workflow,
} from 'lucide-react';
import { previewIntegrations, previewQualityModules, previewServices, previewSpecialties } from '../data/preview';
import './corporate.css';

function PreviewLabel() {
  return <span className="preview-label">Illustrative staging content</span>;
}

function Hero() {
  return (
    <section className="corporate-hero">
      <div className="wrap corporate-hero-grid">
        <div className="corporate-hero-copy">
          <PreviewLabel />
          <p className="corporate-kicker">Imaging IQ</p>
          <h1>Intelligent Imaging. Expert Radiology. Connected Care.</h1>
          <p className="corporate-hero-lede">
            Empowering hospitals, imaging networks and diagnostic providers with expert radiology services,
            intelligent imaging workflows and technology-enabled quality management.
          </p>
          <div className="corporate-actions">
            <Link className="button primary" href="/contact/">Discuss your workflow <ArrowUpRight size={18} /></Link>
            <Link className="button secondary" href="#services">Explore the portfolio <ArrowRight size={17} /></Link>
          </div>
          <div className="corporate-hero-notes">
            <span><Check size={15} /> Human-led review</span>
            <span><Check size={15} /> Connected workflows</span>
            <span><Check size={15} /> Illustrative preview</span>
          </div>
        </div>
        <figure className="corporate-hero-visual">
          <Image
            src="/studio/home/hero-corporate-reading-room.png"
            alt="Radiologist reviewing complete CT and MRI workstations in a modern reading room"
            width={1672}
            height={941}
            priority
            sizes="(max-width: 820px) 94vw, 60vw"
          />
          <figcaption><span>01</span> Reading room workflow <b>Reviewable by design</b></figcaption>
        </figure>
      </div>
    </section>
  );
}

function Portfolio() {
  return (
    <section className="corporate-section corporate-portfolio" id="services">
      <div className="wrap">
        <div className="corporate-section-head">
          <div><p className="corporate-overline">01 / Service portfolio</p><h2>Three connected offers. One clearer operating model.</h2></div>
          <p>Use this staging view to review the proposed service architecture before replacing the illustrative details with approved business data.</p>
        </div>
        <div className="corporate-service-grid">
          {previewServices.slice(0, 3).map((service) => (
            <Link className="corporate-service-card" href={`/${service.slug}/`} key={service.slug}>
              <div className="corporate-service-index">{service.number}</div>
              <p className="corporate-overline">{service.label}</p>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="corporate-link">View service <ArrowUpRight size={16} /></span>
            </Link>
          ))}
        </div>
        <div className="corporate-quality-strip">
          <div><span className="corporate-icon"><ClipboardCheck size={20} /></span><div><p className="corporate-overline">Distinctive proposition</p><h3>IQ Quality Intelligence</h3></div></div>
          <p>Peer review, discrepancy management, scorecards and turnaround intelligence in one quality operating layer.</p>
          <Link className="corporate-link" href="/quality-intelligence/">Explore the quality layer <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  );
}

function ReportingWorkflow() {
  const steps = [
    ['01', 'Study received', 'A study enters through the connected imaging workflow.'],
    ['02', 'AI processes', 'An approved and validated model processes the study where available.'],
    ['03', 'Findings presented', 'AI findings are shown with evidence for clinician review.'],
    ['04', 'Radiologist reviews', 'The radiologist reviews the original images and the AI output.'],
    ['05', 'Report validated', 'The radiologist prepares and validates the final report.'],
    ['06', 'Report transmitted', 'The signed report moves back to the hospital workflow.'],
  ];
  return (
    <section className="corporate-section corporate-workflow">
      <div className="wrap">
        <div className="corporate-section-head"><div><p className="corporate-overline">02 / AI-assisted reporting</p><h2>Transparent by default.</h2></div><p>AI supports the workflow. The radiologist remains responsible for reviewing, validating and signing the final report.</p></div>
        <div className="corporate-step-grid">
          {steps.map(([number, title, body]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
        <div className="corporate-disclaimer"><ShieldCheck size={20} /><p>Illustrative workflow only. AI does not independently diagnose patients or replace qualified radiologist judgment.</p></div>
      </div>
    </section>
  );
}

function QualityPreview() {
  return (
    <section className="corporate-section corporate-quality" id="quality-preview">
      <div className="wrap corporate-quality-grid">
        <div><p className="corporate-overline">03 / Quality intelligence</p><h2>Make quality visible between cases.</h2><p>Review the proposed IQ Quality Intelligence surface with mock modules that can be mapped to approved workflows later.</p><Link className="button secondary" href="/quality-intelligence/">View all modules <ArrowRight size={17} /></Link></div>
        <div className="corporate-module-grid">{previewQualityModules.slice(0, 6).map(([title, body]) => <article key={title}><span><FileCheck2 size={18} /></span><h3>{title}</h3><p>{body}</p></article>)}</div>
      </div>
    </section>
  );
}

function Integration() {
  return (
    <section className="corporate-section corporate-integration">
      <div className="wrap">
        <div className="corporate-section-head"><div><p className="corporate-overline">04 / Enterprise imaging integration</p><h2>Work with the systems teams already trust.</h2></div><p>Illustrative integration language for review. Final protocols, hosting options and security claims will be replaced with approved technical details.</p></div>
        <div className="corporate-integration-panel"><div className="corporate-integration-visual"><Network size={32} /><span className="integration-node node-a">PACS</span><span className="integration-node node-b">RIS</span><span className="integration-node node-c">EHR</span><span className="integration-node node-d">IQ</span></div><div className="corporate-integration-copy"><p className="corporate-overline">Illustrative stack</p><h3>Connected by design</h3><div className="corporate-chip-row">{previewIntegrations.map((item) => <span key={item}>{item}</span>)}</div><p>Secure report delivery, authentication, audit logging and deployment choices can be documented here after management review.</p></div></div>
      </div>
    </section>
  );
}

function Specialties() {
  return (
    <section className="corporate-section corporate-specialties">
      <div className="wrap">
        <div className="corporate-section-head"><div><p className="corporate-overline">05 / Specialties</p><h2>Subspecialty expertise, clearly scoped.</h2></div><p>These are proposed specialty categories. Publish only the specialties supported by available radiologist credentials and capacity.</p></div>
        <div className="corporate-specialty-grid">{previewSpecialties.map((item, index) => <Link href="/specialties/" key={item}><Stethoscope size={18} /><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight size={16} /></Link>)}</div>
      </div>
    </section>
  );
}

export function CorporateHomepage() {
  return <><Hero /><Portfolio /><ReportingWorkflow /><QualityPreview /><Integration /><Specialties /><section className="corporate-final"><div className="wrap"><Workflow size={24} /><h2>Build the next version with your approved data.</h2><p>This staging build provides the proposed identity, structure and visual language for management review.</p><Link className="button primary" href="/contact/">Start a review conversation <ArrowUpRight size={18} /></Link></div></section></>;
}
