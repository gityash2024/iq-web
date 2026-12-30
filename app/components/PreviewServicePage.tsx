import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { previewIntegrations, previewQualityModules, previewServices, previewSpecialties } from '../data/preview';
import './corporate.css';

type PageKind = (typeof previewServices)[number]['slug'] | 'specialties' | 'resources';

const pageDetails: Record<PageKind, { eyebrow: string; title: string; body: string; image: string; sections: [string, string][] }> = {
  teleradiology: {
    eyebrow: 'Global Teleradiology',
    title: 'Expert radiology services, designed around the way hospitals work.',
    body: 'An illustrative service page for management review. Replace the service scope, coverage model and credentials with approved operating details before launch.',
    image: previewServices[0].image,
    sections: previewServices[0].bullets.map((item) => [item, 'Illustrative capability · pending operational confirmation']),
  },
  'technology-pacs': {
    eyebrow: 'Technology & PACS',
    title: 'The imaging platform layer between study intake and signed report.',
    body: 'An illustrative platform page covering the proposed DICOM, RIS/PACS, worklist and reporting experience.',
    image: previewServices[1].image,
    sections: previewServices[1].bullets.map((item) => [item, 'Illustrative platform capability · pending technical validation']),
  },
  'ai-intelligence': {
    eyebrow: 'AI & Intelligence',
    title: 'AI assistance that shows its work and keeps clinicians accountable.',
    body: 'An illustrative AI page that explains the review flow without implying autonomous diagnosis or replacement of clinical judgment.',
    image: previewServices[2].image,
    sections: previewServices[2].bullets.map((item) => [item, 'Illustrative AI workflow · model availability to be confirmed']),
  },
  'quality-intelligence': {
    eyebrow: 'Quality Intelligence',
    title: 'A shared quality layer for peer review, discrepancy and turnaround intelligence.',
    body: 'An illustrative IQ Quality Intelligence page. These modules describe the proposed product identity and remain mock content for management review.',
    image: previewServices[3].image,
    sections: previewQualityModules.map(([title, body]) => [title, body]),
  },
  specialties: {
    eyebrow: 'Specialties',
    title: 'Subspecialty radiology, presented with clear scope and accountability.',
    body: 'A proposed specialty directory. Publish each specialty only after qualified radiologist availability and service coverage are confirmed.',
    image: '/assets/master/master-radiology.jpg',
    sections: previewSpecialties.map((item) => [item, 'Illustrative specialty category · credentials and availability pending']),
  },
  resources: {
    eyebrow: 'Resources',
    title: 'Practical guidance for connected imaging and responsible AI.',
    body: 'A proposed resource hub that combines insights, case studies, integration notes and management-approved proof points.',
    image: '/studio/home/evidence-review-realistic.webp',
    sections: [
      ['Insights', 'Explainable AI, human oversight and clinical workflow notes.'],
      ['Case studies', 'Approved deployment stories with verified outcomes.'],
      ['Integration notes', 'DICOM, HL7, FHIR and REST API guidance where supported.'],
      ['Trust and security', 'Reviewed controls, policies and approved compliance language.'],
    ],
  },
};

export function PreviewServicePage({ kind }: { kind: PageKind }) {
  const detail = pageDetails[kind];
  return (
    <div className="preview-page">
      <section className="preview-page-hero">
        <div className="wrap preview-page-hero-grid">
          <div><span className="preview-label">Illustrative staging content</span><p className="corporate-overline">{detail.eyebrow}</p><h1>{detail.title}</h1><p className="preview-page-lede">{detail.body}</p><div className="corporate-actions"><Link className="button primary" href="/contact/">Discuss this capability <ArrowUpRight size={18} /></Link><Link className="button secondary" href="/">Back to the overview <ArrowRight size={17} /></Link></div></div>
          <figure className="preview-page-visual"><Image src={detail.image} alt="Illustrative ImagingIQ clinical workflow visual" width={1500} height={900} sizes="(max-width: 820px) 94vw, 52vw" /><figcaption>Management review surface <span>Mock data</span></figcaption></figure>
        </div>
      </section>
      <section className="corporate-section"><div className="wrap"><div className="corporate-section-head"><div><p className="corporate-overline">Proposed capability map</p><h2>Structured for a clear conversation.</h2></div><p>Each item can be replaced with approved scope, evidence and operational ownership after management feedback.</p></div><div className="preview-feature-grid">{detail.sections.map(([title, body]) => <article key={title}><span><Check size={17} /></span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
      {kind === 'technology-pacs' && <section className="corporate-section corporate-workflow"><div className="wrap"><div className="corporate-section-head"><div><p className="corporate-overline">Illustrative interoperability</p><h2>Designed to connect around the existing stack.</h2></div><p>The exact protocols, deployment options and security controls will be populated from the approved technical brief.</p></div><div className="corporate-chip-row preview-page-chips">{previewIntegrations.map((item) => <span key={item}>{item}</span>)}</div></div></section>}
      {kind === 'quality-intelligence' && <section className="corporate-section corporate-quality"><div className="wrap preview-trust-grid"><div><ShieldCheck size={28} /><p className="corporate-overline">Review-safe language</p><h2>Quality workflows can be specific without over-claiming.</h2></div><p>Use this page to validate module names, ownership, reporting cadence and data sources. It is intentionally framed as an illustrative product direction for the staging review.</p></div></section>}
      {kind === 'specialties' && <section className="corporate-section corporate-specialties"><div className="wrap"><div className="corporate-section-head"><div><p className="corporate-overline">Scope before publication</p><h2>Every specialty needs an approved owner.</h2></div><p>Confirm qualified radiologists, coverage hours, modalities and escalation pathways before these cards become public service claims.</p></div></div></section>}
      <section className="corporate-final"><div className="wrap"><h2>Ready for management review.</h2><p>Send the approved scope and this staging page can be converted into final public copy.</p><Link className="button primary" href="/contact/">Share feedback <ArrowUpRight size={18} /></Link></div></section>
    </div>
  );
}
