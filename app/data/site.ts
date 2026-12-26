export type Accent =
  "pink" | "magenta" | "violet" | "cyan" | "orange" | "green" | "blue";

export const team = [
  {
    name: "Rajeev Sachdeva",
    role: "Founder & Director",
    initials: "RS",
    accent: "violet" as Accent,
    image: "/studio/people/rajeev-sachdeva-4k.webp",
    bio: "Rajeev Sachdeva is an accomplished business leader, entrepreneur and investor with over two decades of experience across financial services, technology, strategic investments and business transformation. An alumnus of IIM Calcutta, he brings extensive expertise in corporate strategy, financial management, business expansion and building scalable enterprises. Throughout his professional journey, he has held senior leadership positions at Philips Capital, Hewlett Packard Enterprise, Indiabulls Financial Services and GE Commercial Finance, gaining valuable experience across diverse industries and global business environments. An active entrepreneur and strategic investor, Rajeev serves on the boards of several companies across diverse sectors, contributing to their strategic direction, corporate governance, business development and long-term growth. As Founder and Director of ImagingIQ, he plays a pivotal role in shaping the company's strategic vision, fostering industry partnerships and driving business growth. His vision is to bridge the gap between healthcare and technological innovation by leveraging artificial intelligence to advance medical imaging and diagnostic capabilities. With his multidisciplinary business experience and commitment to innovation, Rajeev is focused on building ImagingIQ into a future-ready healthcare technology company that delivers meaningful and sustainable value to the global healthcare ecosystem.",
  },
  {
    name: "Aditya Sharma",
    role: "Designer",
    initials: "AS",
    accent: "pink" as Accent,
    image: "/studio/people/aditya-sharma.png",
  },
  {
    name: "Akansha Bhardwaj",
    role: "Sr Full Stack Developer",
    initials: "AB",
    accent: "cyan" as Accent,
    image: "/studio/people/akansha-bhardwaj-reframed.webp",
  },
  {
    name: "Ashutosh Nanda",
    role: "DevOps",
    initials: "AN",
    accent: "blue" as Accent,
    image: "/studio/people/ashutosh-nanda.png",
  },
  {
    name: "Bhanuraj Badal",
    role: "LLM Engineer",
    initials: "BB",
    accent: "orange" as Accent,
    image: "/studio/people/bhanuraj-badal.png",
  },
  {
    name: "Blesson Tom Joseph",
    role: "LLM Engineer",
    initials: "BT",
    accent: "green" as Accent,
    image: "/studio/people/blesson-tom-joseph.png",
  },
  {
    name: "Daksh Grewal",
    role: "Data Science",
    initials: "DG",
    accent: "pink" as Accent,
    image: "/studio/people/daksh-grewal-4k.webp",
  },
  {
    name: "Daksh Gulati",
    role: "Manager",
    initials: "DG",
    accent: "violet" as Accent,
  },
  {
    name: "Darshil Gevariya",
    role: "LLM Engineer",
    initials: "DG",
    accent: "cyan" as Accent,
    image: "/studio/people/darshil-gevariya.jpg",
  },
  {
    name: "Hariom Kurmi",
    role: "Data Science",
    initials: "HK",
    accent: "orange" as Accent,
    image: "/studio/people/hariom-kurmi-4k.webp",
  },
  {
    name: "Harsh Jha",
    role: "BA",
    initials: "HJ",
    accent: "blue" as Accent,
    image: "/studio/people/harsh-jha-4k.webp",
  },
  {
    name: "Mohit Soni",
    role: "Sr Full Stack Developer",
    initials: "MS",
    accent: "green" as Accent,
    image: "/studio/people/mohit-soni.png",
  },
  {
    name: "Rishabh Karnwal",
    role: "Data Science",
    initials: "RK",
    accent: "pink" as Accent,
    image: "/studio/people/rishabh-karnwal.jpg",
  },
  {
    name: "Sanjib Kumar Dalai",
    role: "VP, Management & Operations",
    initials: "SD",
    accent: "violet" as Accent,
    image: "/studio/people/sanjeeb-dalai-4k.webp",
    bio: "Sanjib is a distinguished US Healthcare Operations and Transformation Leader with extensive experience across the healthcare ecosystem, spanning payer and provider operations, end-to-end revenue cycle management, provider credentialing, payer enrollment, medical billing, claims management, accounts receivable, denial management and global teleradiology. He brings deep expertise in building, leading, scaling and transforming complex healthcare operations, with a strong understanding of the US healthcare landscape, global delivery models, commercial operations and enterprise business strategy. Sanjib has demonstrated leadership across IBM, TCS, Wipro, MDIndia Healthcare, GeBBS Healthcare Solutions, Sutherland Global Services and Assured Health Technologies, bringing cross-industry perspectives, operational excellence and strategic business insight to healthcare transformation initiatives. He is recognized for driving enterprise-wide operational transformation, optimizing business performance, strengthening financial and operational governance and establishing scalable, client-centric delivery models. He has led multicultural global teams, managed strategic client relationships, driven business growth and transformed traditional healthcare operations through AI, RPA, intelligent automation, analytics and digital innovation. His domain expertise spans US healthcare payer and provider operations, global teleradiology, medical imaging operations, PACS/RIS ecosystems, radiologist workforce management and technology-enabled diagnostic service delivery. Sanjib is passionate about building future-ready healthcare organizations through strategic vision, innovation, operational discipline, process excellence and collaborative leadership. He is committed to creating sustainable business value, enhancing client experience, improving financial performance, strengthening compliance and governance and delivering measurable transformation across the global healthcare ecosystem.",
  },
  {
    name: "Seshasai Ganesan",
    role: "Data Science",
    initials: "SG",
    accent: "cyan" as Accent,
    image: "/studio/people/seshasai-ganesan.png",
  },
  {
    name: "Shivam Kumar",
    role: "Sr Full Stack Developer",
    initials: "SK",
    accent: "orange" as Accent,
    image: "/studio/people/shivam-kumar.png",
  },
  {
    name: "Urvika Sachdeva",
    role: "HR",
    initials: "US",
    accent: "blue" as Accent,
    image: "/studio/people/urvika-sachdeva-restored.webp",
  },
  {
    name: "Yash Jangid",
    role: "Sr Full Stack Developer",
    initials: "YJ",
    accent: "green" as Accent,
    image: "/studio/people/yash-jangid.png",
  },
  {
    name: "Garv",
    role: "Data Science & AI",
    initials: "G",
    accent: "violet" as Accent,
    image: "/studio/people/garv-restored.webp",
  },
  {
    name: "Juhii Panchaal Sharma",
    role: "Assistant Manager | Executive Assistant",
    initials: "J",
    accent: "pink" as Accent,
    image: "/studio/people/juhee.png",
  },
] as const;

export const principles = [
  {
    number: "01",
    title: "Explainability first",
    body: "Every prediction is tied to imaging evidence. No black boxes.",
  },
  {
    number: "02",
    title: "Clinician-in-the-loop",
    body: "Human sign-off on every finding. Always.",
  },
  {
    number: "03",
    title: "Production over papers",
    body: "We ship what runs reliably under real load.",
  },
  {
    number: "04",
    title: "Privacy by default",
    body: "PHI handling, audit logs, access controls — non-negotiable.",
  },
] as const;

export const solutions = [
  {
    number: "01",
    eyebrow: "Imaging",
    title: "Intelligence Suite",
    cardTitle: "Imaging Intelligence Suite",
    description:
      "AI-powered analysis and structured insights from medical imaging, with explainable outputs validated against clinician judgment.",
    tag: "INTELLIGENCE",
    icon: "scan",
    bullets: [
      "Detection & segmentation across CT, MR, X-ray, US",
      "Structured JSON output, mapped to RadLex & SNOMED CT",
      "Saliency & attention bundled with every prediction",
      "Model versioning & rollback at the org level",
    ],
  },
  {
    number: "02",
    eyebrow: "Clinical",
    title: "Decision Support",
    cardTitle: "Clinical Decision Support",
    description:
      "Actionable intelligence at the point of care — faster, more consistent interpretation and follow-up.",
    tag: "DECISION SUPPORT",
    icon: "spark",
    bullets: [
      "In-PACS reading aids — non-intrusive overlays",
      "Recommendation cards with evidence citations",
      "Risk stratification with confidence intervals",
      "Configurable thresholds per care pathway",
    ],
  },
  {
    number: "03",
    eyebrow: "Workflow",
    title: "Triage & Prioritization",
    cardTitle: "Workflow Triage & Prioritization",
    description:
      "Explainable triage support for worklists. Help teams prioritize without sacrificing transparency or auditability.",
    tag: "TRIAGE",
    icon: "pulse",
    bullets: [
      "Priority scoring tied to imaging evidence — never opaque",
      "Per-clinician feedback loops to tune behavior",
      "SLA dashboards for turnaround time",
      "Pages on critical findings — configurable channels",
    ],
  },
  {
    number: "04",
    eyebrow: "Quantitative",
    title: "Imaging Analytics",
    cardTitle: "Quantitative Imaging Analytics",
    description:
      "Structured metrics and longitudinal tracking with clear attribution to imaging evidence — for outcomes research and ongoing patient monitoring.",
    tag: "ANALYTICS",
    icon: "chart",
    bullets: [
      "Volumetric & densitometric measurements",
      "Same-patient comparisons across time",
      "Population-level dashboards",
      "Export to research-grade datasets",
    ],
  },
  {
    number: "05",
    eyebrow: "Reporting",
    title: "Assistance & Summaries",
    cardTitle: "Reporting Assistance & Summaries",
    description:
      "Clinically reviewed workflows for structured reporting and summarization — with mandatory human sign-off on every output.",
    tag: "REPORTING",
    icon: "file",
    bullets: [
      "Structured templates with imaging-evidence binding",
      "Patient-friendly summary mode",
      "Diff view between AI draft and final report",
      "Voice-first reporting integrations",
    ],
  },
  {
    number: "06",
    eyebrow: "Enterprise",
    title: "Integration & Interoperability",
    cardTitle: "Enterprise Integration & Interoperability",
    description:
      "Designed to integrate with PACS, RIS, and EHR systems in line with interoperability best practices — without forcing rip-and-replace.",
    tag: "INTEGRATION",
    icon: "network",
    bullets: [
      "DICOM SR & HL7 FHIR-native",
      "On-prem, in-VPC, and hybrid deployments",
      "SSO & SAML for enterprise identity",
      "Audit logs to your SIEM",
    ],
  },
] as const;

export const journey = [
  {
    number: "01",
    label: "DICOM INTAKE",
    title: "A study enters the worklist.",
    description:
      "As soon as a study lands in PACS, iQ picks it up through the DICOM listener — no manual upload and no extra handoff for the imaging team.",
    icon: "target",
    image: "/assets/master/master-operations.jpg",
  },
  {
    number: "02",
    label: "INFERENCE",
    title: "The model looks closely.",
    description:
      "Within seconds, iQ runs detection, segmentation, and classification. It produces structured predictions and — critically — the evidence behind each one: saliency, attention, and bounding regions.",
    icon: "image",
    image: "/assets/master/master-radiology.jpg",
  },
  {
    number: "03",
    label: "EXPLANATION",
    title: "Every output, tied to evidence.",
    description:
      "Findings are bundled with pixel-level saliency overlays, attention weights, and a natural-language justification — in the vocabulary the radiologist already uses every day.",
    icon: "layers",
    image: "/assets/master/master-insight-ai.jpg",
  },
  {
    number: "04",
    label: "REVIEW",
    title: "The clinician signs off.",
    description:
      "A qualified human reviews, accepts, modifies, or rejects each finding. Every correction is logged. The radiologist holds the pen — the AI just shows its work.",
    icon: "user",
    image: "/assets/master/master-portrait.jpg",
  },
  {
    number: "05",
    label: "REPORT",
    title: "A signed report returns home.",
    description:
      "The final report — with structured findings, citations, and audit chain — is written back to the EHR via HL7 FHIR and to PACS via DICOM SR. Closed loop, end-to-end.",
    icon: "file",
    image: "/assets/master/master-hero.jpg",
  },
] as const;

export const cases = [
  {
    slug: "case-radiology-triage",
    category: "RADIOLOGY",
    modality: "CT · MR · CR",
    metric: "−38%",
    metricLabel: "Critical TAT",
    title: "Explainable Triage Support for Radiology Worklists",
    description:
      "Prioritization with transparency — clinicians stay in control across 14 facilities.",
    image: "/assets/master/master-radiology.jpg",
    accent: "pink" as Accent,
    read: "6 MIN READ",
    hero: "Triage with transparency.",
    intro:
      "A multi-site radiology group cut critical turnaround time by 38% while keeping clinicians in command of every decision.",
    challenge:
      "A regional radiology group operating across 14 facilities was struggling with consistent prioritization of incoming studies. Critical findings were getting flagged late in the queue, and the existing tooling did not give radiologists visibility into why a case had been escalated.",
    approach:
      "We deployed ImagingIQ's triage layer in shadow mode for four weeks, then activated it across all 14 sites with a clinician-in-the-loop sign-off requirement on every prediction.",
    outcome:
      "Median critical-case turnaround dropped from 38 minutes to 24 minutes across the network. Clinician acceptance climbed from 84% at week 2 to 91% by week 12 — a signal that the explainability layer was meaningfully reducing skepticism.",
    highlights: [
      "Saliency overlays for every prioritization signal",
      "Per-site reviewer dashboards with full audit trail",
      "Drift monitoring with weekly clinical-quality reports",
    ],
    quote:
      "It's the first triage tool I've actually trusted in production. We can see what the model saw — and just as importantly, what it dismissed.",
    quoteBy: "Lead Radiologist · Anonymized network",
    atGlance: [
      ["Sector", "Radiology"],
      ["Modality", "CT · MR · CR"],
      ["Region", "India"],
      ["Pilot length", "12 weeks"],
    ],
  },
  {
    slug: "case-clinician-loop",
    category: "NEUROLOGY",
    modality: "MRI",
    metric: "100%",
    metricLabel: "Evidence linked",
    title: "Clinician-in-the-Loop Review Workflow",
    description:
      "Trustworthy AI insights with mandatory human sign-off on every finding.",
    image: "/assets/master/master-neurology.jpg",
    accent: "cyan" as Accent,
    read: "5 MIN READ",
    hero: "Every finding, signed.",
    intro:
      "A neurology service deployed ImagingIQ with mandatory human sign-off on every AI prediction — and shipped 100% evidence-linked findings to the EHR.",
    challenge:
      "The service needed a dependable way to use AI without turning a prediction into a verdict. Governance required every recommendation to be reviewable, attributable, and connected to the original study.",
    approach:
      "We built an evidence-first review surface with Accept, Modify, and Dismiss controls on every finding, required justification for dismissed flags, and a named reviewer attached to every decision.",
    outcome:
      "Every prediction shipped with saliency and attention evidence. All findings required clinician sign-off, and the team moved from pilot kickoff to full clinical use in 12 weeks.",
    highlights: [
      "Accept / Modify / Dismiss controls on every finding",
      "Required justification when a clinician dismisses an AI flag",
      "Full audit trail attributing every decision to a named reviewer",
    ],
    quote:
      "The fact that every output is tied back to imaging evidence is what made it pass our internal governance review.",
    quoteBy: "Head of Clinical Operations",
    atGlance: [
      ["Sector", "Neurology"],
      ["Modality", "MRI"],
      ["Region", "South Asia"],
      ["Pilot length", "8 weeks"],
    ],
  },
  {
    slug: "case-multi-site",
    category: "OPERATIONS",
    modality: "CT · MR · US · CR",
    metric: "14",
    metricLabel: "Facilities live",
    title: "Scaling Imaging Analytics Across Multi-site Operations",
    description:
      "One standard of support — federated monitoring with per-site reviewers.",
    image: "/assets/master/master-operations.jpg",
    accent: "violet" as Accent,
    read: "6 MIN READ",
    hero: "One standard, fourteen sites.",
    intro:
      "Deploying explainable diagnostic AI across a federated network without forcing a single, central reading room.",
    challenge:
      "Each facility needed local clinician sign-off and operational ownership while leadership still needed one view of uptime, quality, and adoption across the network.",
    approach:
      "Each facility runs its own deployment with local clinician sign-off. A federated monitoring layer surfaces drift, performance gaps, and adoption metrics without consolidating PHI.",
    outcome:
      "Fourteen facilities reached production with one standard SLA, optional in-VPC operation, and aggregated cross-site signals.",
    highlights: [
      "On-prem inference at each site, with optional in-VPC mode",
      "Per-site dashboards with role-scoped access",
      "Cross-site drift signals — aggregated anonymously",
    ],
    quote: "A shared operating picture without a shared patient-data lake.",
    quoteBy: "Deployment lead · Anonymized network",
    atGlance: [
      ["Sector", "Multi-site network"],
      ["Modality", "CT · MR · US · CR"],
      ["Region", "Pan-India"],
      ["Rollout", "8 months"],
    ],
  },
  {
    slug: "case-longitudinal",
    category: "ONCOLOGY",
    modality: "CT · MR",
    metric: "+22%",
    metricLabel: "Earlier flags",
    title: "Longitudinal Lesion Tracking with Calibrated Confidence",
    description:
      "Cohort-level analytics across 11,000 follow-up studies — with full audit trail.",
    image: "/assets/master/master-operations.jpg",
    accent: "orange" as Accent,
    read: "6 MIN READ",
    hero: "Change you can follow.",
    intro:
      "Cohort-level longitudinal analytics that give clinical teams a clearer view of change over time.",
    challenge:
      "Follow-up studies were hard to compare consistently across time and across reviewers.",
    approach:
      "ImagingIQ pairs calibrated measurements with same-patient comparisons and evidence-linked review.",
    outcome:
      "Earlier flags became a visible operating signal across the follow-up cohort.",
    highlights: [
      "Same-patient comparisons across time",
      "Cohort-level analytics across 11,000 follow-up studies",
      "Full audit trail for every reviewed finding",
    ],
    quote:
      "Longitudinal context is where a single scan becomes a useful clinical story.",
    quoteBy: "Clinical analytics team",
    atGlance: [
      ["Sector", "Oncology"],
      ["Modality", "CT · MR"],
      ["Region", "India"],
      ["Cohort", "11,000 studies"],
    ],
  },
  {
    slug: "case-calcium",
    category: "CARDIOLOGY",
    modality: "CT",
    metric: "1.84s",
    metricLabel: "Median latency",
    title: "Real-time CT-Coronary Calcium Scoring at Scale",
    description:
      "Sub-2-second inference on 96-slice studies with reproducible explanations.",
    image: "/assets/master/master-radiology.jpg",
    accent: "green" as Accent,
    read: "5 MIN READ",
    hero: "Quantification at reading-room speed.",
    intro:
      "Structured, auditable quantification that fits the reading-room workflow.",
    challenge:
      "Teams needed reliable, reproducible measurement without adding latency or another opaque step.",
    approach:
      "A focused inference path produces structured scoring with evidence panels and a clinician review handoff.",
    outcome: "Median latency stayed under two seconds on 96-slice studies.",
    highlights: [
      "Sub-2-second inference on 96-slice studies",
      "Reproducible explanations with each score",
      "Structured output for downstream systems",
    ],
    quote: "Fast enough for the room, clear enough for the record.",
    quoteBy: "Cardiac imaging team",
    atGlance: [
      ["Sector", "Cardiology"],
      ["Modality", "CT"],
      ["Region", "India"],
      ["Study size", "96 slices"],
    ],
  },
  {
    slug: "case-drift",
    category: "MLOPS",
    modality: "Production models",
    metric: "0.94",
    metricLabel: "F1 in prod",
    title: "Production Monitoring with Drift Detection",
    description:
      "Catch model regressions before they reach a clinician's worklist.",
    image: "/assets/master/master-insight-trust.jpg",
    accent: "blue" as Accent,
    read: "7 MIN READ",
    hero: "See drift before the worklist does.",
    intro:
      "Production monitoring that gives deployment and clinical teams a shared operating picture.",
    challenge:
      "Model regressions can appear as subtle workflow changes before they show up in an incident review.",
    approach:
      "Drift signals, adoption metrics, and review outcomes are surfaced in one role-scoped monitoring layer.",
    outcome:
      "Teams can investigate regression signals before they affect a clinician's worklist.",
    highlights: [
      "Drift signals tied to deployment cohorts",
      "Role-scoped review dashboards",
      "Shared clinical-quality operating picture",
    ],
    quote: "The earlier the signal, the smaller the clinical surprise.",
    quoteBy: "MLOps team",
    atGlance: [
      ["Sector", "MLOps"],
      ["Scope", "Production models"],
      ["Region", "Global"],
      ["Monitoring", "By cohort"],
    ],
  },
] as const;

export const insights = [
  {
    slug: "insight-explainable-ai",
    category: "EXPLAINABLE AI",
    date: "18 JUL 2025",
    read: "6 MIN READ",
    by: "ImagingIQ Research",
    title: "What Explainable AI Means in Medical Imaging — and Why It Matters",
    description:
      "Three things every radiology team should demand from an “explainable” model — and how to tell when the answer is theater.",
    image: "/assets/master/master-insight-ai.jpg",
  },
  {
    slug: "insight-trust-feature",
    category: "RESPONSIBLE AI",
    date: "02 JUN 2025",
    read: "5 MIN READ",
    by: "ImagingIQ Research",
    title: "Trust is a Feature: Building Reliable AI Systems in Healthcare",
    description:
      "Evaluation regimes, drift monitoring, and the reviewer dashboards that keep clinical deployments honest.",
    image: "/assets/master/master-insight-trust.jpg",
  },
  {
    slug: "insight-human-oversight",
    category: "WORKFLOW",
    date: "14 MAY 2025",
    read: "6 MIN READ",
    by: "ImagingIQ Research",
    title: "Human Oversight in AI Diagnostics: Clinician-in-the-Loop Patterns",
    description:
      "Four production patterns we use to keep humans firmly in command — without dragging throughput.",
    image: "/assets/master/master-insight-human.jpg",
  },
  {
    slug: "insight-drift-monitoring",
    category: "MLOPS",
    date: "28 APR 2025",
    read: "8 MIN READ",
    by: "ImagingIQ Research",
    title: "Drift Monitoring for Clinical Models: What We Watch, How Often",
    description:
      "A short tour of the signals we trust — and the ones we have learned to mistrust — when models are running in production.",
    image: "/assets/master/master-insight-trust.jpg",
  },
  {
    slug: "insight-dicom-sr",
    category: "INTEROPERABILITY",
    date: "12 APR 2025",
    read: "7 MIN READ",
    by: "ImagingIQ Research",
    title: "DICOM SR Without Tears: Practical Notes from 14 Deployments",
    description:
      "Mapping AI outputs to Structured Reporting templates that actually round-trip through your PACS.",
    image: "/assets/master/master-operations.jpg",
  },
  {
    slug: "insight-saliency-attention",
    category: "EXPLAINABLE AI",
    date: "29 MAR 2025",
    read: "9 MIN READ",
    by: "ImagingIQ Research",
    title: "Saliency vs. Attention: A Practitioner’s Field Guide",
    description:
      "When each method fails, what each one actually tells you, and how to pick — illustrated with three real cases.",
    image: "/assets/master/master-insight-ai.jpg",
  },
] as const;

export const jobs = [
  {
    team: "ML / Research · Engineering",
    title: "Senior ML Engineer — Medical Vision",
    body: "Lead detection & segmentation work across CT/MR. 5+ years in production CV; prior healthcare is a plus, not required.",
    location: "REMOTE · IN/EU",
    type: "FULL-TIME",
    pay: "₹45L – ₹75L",
    category: "Engineering",
  },
  {
    team: "ML / Research",
    title: "Research Scientist — Explainability",
    body: "Build the next generation of saliency & attention methods. PhD + publications in interpretability strongly preferred.",
    location: "REMOTE",
    type: "FULL-TIME",
    pay: "₹50L – ₹85L",
    category: "ML / Research",
  },
  {
    team: "Engineering",
    title: "Staff Platform Engineer — Inference & MLOps",
    body: "Own the inference platform. Real-time latency, on-prem deployments, drift monitoring. Strong K8s + GPU scheduling background.",
    location: "REMOTE · IN",
    type: "FULL-TIME",
    pay: "₹55L – ₹90L",
    category: "Engineering",
  },
  {
    team: "Clinical",
    title: "Clinical Lead — Neuro & Body Imaging",
    body: "Board-certified radiologist (MD/DNB). Shape clinical workflows, advise on model evaluation, work directly with deployment partners.",
    location: "HYBRID · GGN",
    type: "PART/FULL",
    pay: "Competitive",
    category: "Clinical",
  },
  {
    team: "Design",
    title: "Senior Product Designer — Clinical Workflows",
    body: "Design the reading-room surface clinicians actually want. Strong systems thinking; portfolio with dense, professional tools required.",
    location: "REMOTE",
    type: "FULL-TIME",
    pay: "₹40L – ₹70L",
    category: "Design",
  },
  {
    team: "Operations",
    title: "Deployment Engineer — PACS & Interoperability",
    body: "DICOM, HL7 FHIR, PACS/RIS — you have done it before, you know the gotchas. Onsite-friendly across India.",
    location: "HYBRID · IN",
    type: "FULL-TIME",
    pay: "₹30L – ₹55L",
    category: "Operations",
  },
] as const;

export const benefits = [
  [
    "Health cover",
    "Comprehensive medical, dental, and vision for you and your family — including mental health support.",
  ],
  [
    "Flexible hours",
    "Async-first culture. Outcomes over hours. Most of the team picks their own schedule.",
  ],
  [
    "Learning budget",
    "₹1.5L per year for books, courses, conferences, and any tool that helps you build better.",
  ],
  [
    "Equity for senior hires",
    "Real equity grants with quarterly refreshes for senior individual contributors and above.",
  ],
  [
    "Time off",
    "Unlimited PTO with a 4-week minimum. We track to ensure people actually take it.",
  ],
  [
    "Clinician shadowing",
    "Engineers and designers sit in reading rooms with clinical partners — at our expense.",
  ],
] as const;

export const faq = {
  explain:
    "Our explainability stack is built around three signals: saliency overlays, attention weights, and natural-language summaries. Every output is tied back to imaging evidence — no black boxes.",
  modality:
    "We support 9 modalities across 23 anatomical regions, including chest CT, brain MRI, cardiac MRI, spine MRI, knee MRI, abdomen CT, breast mammography, thyroid ultrasound, and pelvis MRI.",
  demo: "Happy to set up a demo. Visit the contact page and we will respond within two business days with a walkthrough of the platform and your specific imaging workflow.",
  hipaa:
    "We are built for clinical-grade compliance with HIPAA, SOC 2 Type II, an FDA pathway, and DICOM · HL7 FHIR readiness. Deployment options include on-prem, in-VPC, or hybrid.",
  deploy:
    "Typical deployment is within 48 hours. The first 24 hours cover PACS/EHR integration and DICOM listener setup. The next 24 hours cover validation and clinician sign-off.",
  clinician:
    "Clinician-in-the-loop is core to the product. Every AI finding requires human review and sign-off. Radiologists can Accept, Modify, or Dismiss each prediction, and every interaction is logged.",
} as const;
