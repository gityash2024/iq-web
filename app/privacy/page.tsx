import type { Metadata } from 'next';
import { LegalPage } from '../components/Legal';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'Staging draft of the ImagingIQ privacy overview.' };

export default function Page() {
  return <LegalPage label="Privacy Policy" title="Privacy and data handling draft." intro="This is a staging draft for management review. It outlines the topics that will need approved legal, security and operational language before publication." sections={[
    { title: 'Scope', body: ['ImagingIQ provides AI-assisted medical imaging workflows. This draft describes the categories of information, controls and responsibilities that the final policy may cover.'] },
    { title: 'Information categories', body: ['The final policy should distinguish account information, product telemetry and imaging or patient information handled under the applicable customer agreement.'] },
    { title: 'Security controls', body: ['The final policy should describe approved encryption, access control, audit logging, retention, deletion, incident response and vendor-management controls.'] },
    { title: 'Customer agreements', body: ['Business Associate Agreement language, PHI handling, hosting locations and cross-border access arrangements require management and legal approval before publication.'] },
    { title: 'Contact', body: ['The final privacy contact and data-request process will be inserted after management review.'] },
  ]} />;
}
