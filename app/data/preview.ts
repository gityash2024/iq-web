export const previewServices = [
  {
    slug: 'teleradiology',
    number: '01',
    label: 'Global Teleradiology',
    title: 'A connected reading service for hospitals and imaging networks.',
    description:
      'Illustrative service model for round-the-clock coverage, subspecialty routing, critical findings communication and turnaround governance.',
    image: '/studio/home/hero-corporate-reading-room.png',
    bullets: [
      'Routine and STAT reporting pathways',
      'Credentialing and onboarding workflows',
      'Critical finding communication and escalation',
      'Turnaround monitoring with service-level review',
    ],
  },
  {
    slug: 'technology-pacs',
    number: '02',
    label: 'Technology & PACS',
    title: 'Imaging infrastructure that fits the systems already in place.',
    description:
      'Illustrative platform capability map covering image intake, worklists, reporting, auditability and enterprise integration.',
    image: '/studio/home/worklist-realistic.webp',
    bullets: [
      'DICOM image ingestion and viewing',
      'RIS and PACS connectivity',
      'Worklist assignment and prioritization',
      'Structured reporting and addendum workflows',
      'Role-based access and audit trails',
    ],
  },
  {
    slug: 'ai-intelligence',
    number: '03',
    label: 'AI & Intelligence',
    title: 'AI assistance that keeps the radiologist in the loop.',
    description:
      'Illustrative AI workflow for approved and validated models, with findings presented as reviewable evidence rather than autonomous diagnoses.',
    image: '/studio/home/evidence-review-realistic.webp',
    bullets: [
      'Study-level triage and prioritization',
      'Evidence-linked findings and overlays',
      'Structured report assistance',
      'Model versioning and review history',
      'Human acceptance, edit and dismissal controls',
    ],
  },
  {
    slug: 'quality-intelligence',
    number: '04',
    label: 'Quality Intelligence',
    title: 'A clearer operating picture for radiology quality.',
    description:
      'Illustrative IQ Quality Intelligence modules for peer review, discrepancy management, scorecards, turnaround and continuous improvement.',
    image: '/assets/master/master-operations.jpg',
    bullets: [
      'Peer review and report quality workflows',
      'Major and minor discrepancy tracking',
      'Radiologist scorecards and feedback loops',
      'Turnaround intelligence and critical findings follow-up',
      'Modality and learning analytics',
    ],
  },
] as const;

export const previewSpecialties = [
  'Neuroradiology',
  'Musculoskeletal radiology',
  'Body imaging',
  'Cardiac imaging',
  'Breast imaging',
  'Emergency radiology',
  'Pediatric radiology',
  'Chest imaging',
] as const;

export const previewQualityModules = [
  ['Peer review', 'Radiologist-to-radiologist case review'],
  ['Report quality', 'Completeness and reporting consistency'],
  ['Discrepancy management', 'Major and minor discrepancy tracking'],
  ['Radiologist scorecard', 'Individual performance monitoring'],
  ['TAT intelligence', 'Reporting turnaround analysis'],
  ['Critical findings', 'Communication and escalation compliance'],
  ['Modality analytics', 'CT, MRI and X-ray performance views'],
  ['Learning and improvement', 'Feedback and corrective action tracking'],
] as const;

export const previewIntegrations = ['DICOM', 'HL7', 'FHIR', 'REST API', 'PACS / RIS', 'SSO', 'Audit logging'] as const;
