import {
  ScanLine,
  ClipboardCheck,
  ListOrdered,
  ChartSpline,
  FileCheck2,
  Network,
  ArrowRight,
  ArrowUpRight,
  Fingerprint,
  ClipboardList,
  Route,
  Workflow,
  ShieldCheck,
  Database,
  Brain,
  UserRoundCheck,
  Server,
  Shield,
  FileBadge,
  Cable,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { solutions, team } from '../data/site';
export const productIcons = [ScanLine, ClipboardCheck, ListOrdered, ChartSpline, FileCheck2, Network];
const solutionImages = ['imaging', 'decision', 'triage', 'analytics', 'reporting', 'integration'];

export function SolutionLinks() {
  return (
    <div className="products">
      {solutions.map((s, i) => (
        <Link className="product reveal" data-enter={i % 2 ? 'right' : 'left'}
          href={'/solutions/#solution-' + s.number} key={s.number}>
          <div className="product-art">
            <Image src={'/studio/home/' + solutionImages[i] + '.webp'}
              width={506} height={504} alt="" />
          </div>
          <div className="product-copy">
            <h3>{s.cardTitle}</h3>
            <p>{s.description}</p>
          </div>
          <ArrowRight className="product-open" size={20} aria-hidden="true" />
        </Link>
      ))}
    </div>
  );
}
export function Facts({ company = false }: { company?: boolean }) {
  const items = [
    company
      ? ([team.length + ' people', 'Across four disciplines', UserRoundCheck] as const)
      : (['Human-led', 'Clinician sign-off', UserRoundCheck] as const),
    ['Brain MRI', 'Current clinical focus', Brain],
    ['DICOM', 'PACS, RIS and EHR', Database],
    ['On-prem', 'VPC or hybrid deployment', Server],
  ] as const;
  return (
    <div className="facts">
      <div className="wrap">
        <svg className="facts-route" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
          <path className="facts-route-base" d="M0 18H24C38 18 38 146 58 146H242C262 146 262 18 282 18H318C338 18 338 146 358 146H542C562 146 562 18 582 18H618C638 18 638 146 658 146H842C862 146 862 18 882 18H918C938 18 938 146 958 146H1142C1162 146 1162 18 1182 18H1200" />
          <path className="facts-route-flow" d="M0 18H24C38 18 38 146 58 146H242C262 146 262 18 282 18H318C338 18 338 146 358 146H542C562 146 562 18 582 18H618C638 18 638 146 658 146H842C862 146 862 18 882 18H918C938 18 938 146 958 146H1142C1162 146 1162 18 1182 18H1200" />
        </svg>
        {items.map(([name, body, I]) => (
          <div key={name}>
            <I />
            <div>
              <strong>{name}</strong>
              <span>{body}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export const standards = [
  ['HIPAA', 'PHI handling and audit logs', 'https://www.hhs.gov/hipaa/index.html', ShieldCheck, Fingerprint],
  [
    'SOC 2 Type II',
    'Annual attestation',
    'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2',
    FileBadge,
    ClipboardList,
  ],
  [
    'FDA pathway',
    '510(k) advisory',
    'https://www.fda.gov/medical-devices/digital-health-center-excellence',
    Shield,
    Route,
  ],
  ['DICOM · HL7 FHIR', 'PACS, RIS and EHR', 'https://www.dicomstandard.org/', Cable, Workflow],
] as const;
export function Standards() {
  return (
    <div className="standards">
      {standards.map(([title, description, href, , CardIcon], index) => (
        <a className="reveal" data-enter={index % 2 ? 'right' : 'left'} key={title} href={href} target="_blank" rel="noreferrer">
          <span className="standard-symbol"><CardIcon aria-hidden="true" /></span>
          <span className="standard-arrow"><ArrowUpRight aria-hidden="true" /></span>
          <div className="standard-copy">
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
