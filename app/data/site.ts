export const team = [
  { name: 'Rajeev Sachdeva', role: 'CEO', initials: 'RS', accent: 'violet' },
  { name: 'Aditya Sharma', role: 'Designer', initials: 'AS', accent: 'pink' },
  { name: 'Akansha Bhardwaj', role: 'Sr Full Stack Developer', initials: 'AB', accent: 'cyan' },
  { name: 'Ashutosh Nanda', role: 'DevOps', initials: 'AN', accent: 'blue' },
  { name: 'Bhanuraj Badal', role: 'LLM Engineer', initials: 'BB', accent: 'orange' },
  { name: 'Blesson Tom Joseph', role: 'LLM Engineer', initials: 'BT', accent: 'green' },
  { name: 'Daksh Grewal', role: 'Data Science', initials: 'DG', accent: 'pink' },
  { name: 'Daksh Gulati', role: 'Manager', initials: 'DG', accent: 'violet' },
  { name: 'Darshil Gevariya', role: 'LLM Engineer', initials: 'DG', accent: 'cyan' },
  { name: 'Hariom Kurmi', role: 'Data Science', initials: 'HK', accent: 'orange' },
  { name: 'Harsh Jha', role: 'BA', initials: 'HJ', accent: 'blue' },
  { name: 'Mohit Soni', role: 'Sr Full Stack Developer', initials: 'MS', accent: 'green' },
  { name: 'Rishabh Karnwal', role: 'Data Science', initials: 'RK', accent: 'pink' },
  { name: 'Sanjib Dalai', role: 'VP', initials: 'SD', accent: 'violet' },
  { name: 'Seshasai Ganesan', role: 'Data Science', initials: 'SG', accent: 'cyan' },
  { name: 'Shivam Kumar', role: 'Sr Full Stack Developer', initials: 'SK', accent: 'orange' },
  { name: 'Urvika Sachdeva', role: 'HR', initials: 'US', accent: 'blue' },
  { name: 'Yash Jangid', role: 'Sr Full Stack Developer', initials: 'YJ', accent: 'green' },
] as const;

export const solutions = [
  { number: '01', title: 'Imaging Intelligence Suite', description: 'AI-powered analysis and structured insights from medical imaging, packaged with the evidence clinicians need to validate every output.', tag: 'INTELLIGENCE', icon: 'scan' },
  { number: '02', title: 'Clinical Decision Support', description: 'Actionable intelligence at the point of care with faster, more consistent interpretation and follow-up.', tag: 'DECISION SUPPORT', icon: 'spark' },
  { number: '03', title: 'Workflow Triage & Prioritization', description: 'Explainable triage support for worklists that helps teams prioritize without surrendering transparency.', tag: 'TRIAGE', icon: 'pulse' },
  { number: '04', title: 'Quantitative Imaging Analytics', description: 'Structured metrics and longitudinal tracking with clear attribution to imaging evidence.', tag: 'ANALYTICS', icon: 'chart' },
  { number: '05', title: 'Reporting Assistance & Summaries', description: 'Clinically reviewed workflows for structured reporting and summarization with human oversight.', tag: 'REPORTING', icon: 'file' },
  { number: '06', title: 'Enterprise Integration & Interoperability', description: 'Designed around PACS, RIS, and EHR workflows with DICOM and HL7 FHIR in mind.', tag: 'INTEGRATION', icon: 'network' },
] as const;

export const cases = [
  { slug: 'case-radiology-triage', category: 'RADIOLOGY', metric: '−38%', metricLabel: 'critical turnaround', title: 'Explainable Triage Support for Radiology Worklists', description: 'Prioritization with transparency. Clinicians stay in control across 14 facilities.', image: '/assets/photos/case-radiology-triage.jpg', accent: 'pink' },
  { slug: 'case-clinician-loop', category: 'NEUROLOGY', metric: '100%', metricLabel: 'evidence-linked', title: 'Clinician-in-the-Loop Review Workflow', description: 'Trustworthy AI insights with mandatory human sign-off on every finding.', image: '/assets/photos/case-clinician-loop.jpg', accent: 'cyan' },
  { slug: 'case-multi-site', category: 'OPERATIONS', metric: '14', metricLabel: 'facilities', title: 'Scaling Imaging Analytics Across Multi-site Operations', description: 'One standard of support with federated monitoring and per-site reviewers.', image: '/assets/photos/case-multi-site.jpg', accent: 'violet' },
  { slug: 'case-longitudinal', category: 'ONCOLOGY', metric: '+22%', metricLabel: 'earlier signal', title: 'Longitudinal Lesion Tracking with Calibrated Confidence', description: 'A clear longitudinal view of change, designed for clinical review and follow-up.', image: '/assets/photos/case-longitudinal.jpg', accent: 'orange' },
  { slug: 'case-calcium', category: 'CARDIOLOGY', metric: '1.84s', metricLabel: 'median latency', title: 'Real-time CT Coronary Calcium Scoring at Scale', description: 'Structured, auditable quantification that fits the reading room workflow.', image: '/assets/photos/case-calcium.jpg', accent: 'green' },
  { slug: 'case-drift', category: 'PLATFORM', metric: '0.94', metricLabel: 'production F1', title: 'Production Monitoring with Drift Detection', description: 'Find model drift early and give deployment teams a shared operating picture.', image: '/assets/photos/case-drift.jpg', accent: 'blue' },
] as const;

export const insights = [
  { slug: 'insight-explainable-ai', category: 'EXPLAINABLE AI', date: '18 JUL 2025', read: '6 MIN READ', title: 'What Explainable AI Means in Medical Imaging — and Why It Matters', description: 'Three signals every radiology team should demand from an explainable model.', image: '/assets/photos/insight-explainable-ai.jpg' },
  { slug: 'insight-trust-feature', category: 'RESPONSIBLE AI', date: '02 JUN 2025', read: '5 MIN READ', title: 'Trust is a Feature: Building Reliable AI Systems in Healthcare', description: 'Reliability is an operating system, a review loop, and a product decision.', image: '/assets/photos/insight-trust-feature.jpg' },
  { slug: 'insight-human-oversight', category: 'WORKFLOW', date: '14 MAY 2025', read: '6 MIN READ', title: 'Human Oversight in AI Diagnostics: Clinician-in-the-Loop Patterns', description: 'Patterns that keep the clinician in command while the system shows its work.', image: '/assets/photos/insight-human-oversight.jpg' },
  { slug: 'insight-drift-monitoring', category: 'PLATFORM', date: '28 APR 2025', read: '8 MIN READ', title: 'Drift Monitoring for Clinical Models: What We Watch, How Often', description: 'A field guide to keeping production imaging models trustworthy over time.', image: '/assets/photos/insight-drift-monitoring.jpg' },
  { slug: 'insight-dicom-sr', category: 'INTEROPERABILITY', date: '12 APR 2025', read: '7 MIN READ', title: 'DICOM SR Without Tears: Practical Notes from 14 Deployments', description: 'The small implementation details that keep structured reporting moving.', image: '/assets/photos/insight-dicom-sr.jpg' },
  { slug: 'insight-saliency-attention', category: 'EXPLAINABILITY', date: '29 MAR 2025', read: '9 MIN READ', title: 'Saliency vs. Attention: A Practitioner’s Field Guide', description: 'How to explain what a model noticed, where it looked, and what that means.', image: '/assets/photos/insight-saliency-attention.jpg' },
] as const;

export const journey = [
  { number: '01', label: 'ACQUISITION', title: 'A scan arrives from the scanner.', description: 'The moment imaging is done, the study lands in PACS. ImagingIQ subscribes to the DICOM listener and picks it up automatically.', icon: 'target' },
  { number: '02', label: 'INFERENCE', title: 'The model looks closely.', description: 'Detection, segmentation, and classification run in seconds, with structured predictions and the evidence behind each one.', icon: 'image' },
  { number: '03', label: 'EXPLANATION', title: 'Every output, tied to evidence.', description: 'Saliency overlays, attention weights, and natural-language justification arrive in the vocabulary clinicians use every day.', icon: 'layers' },
  { number: '04', label: 'REVIEW', title: 'The clinician signs off.', description: 'A qualified human reviews, accepts, modifies, or rejects each finding. Every correction is logged.', icon: 'user' },
  { number: '05', label: 'REPORT', title: 'A signed report returns home.', description: 'Structured findings and the audit chain return to EHR and PACS through HL7 FHIR and DICOM SR.', icon: 'file' },
] as const;
