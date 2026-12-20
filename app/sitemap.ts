export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
const routes = ['', 'solutions', 'explainable-ai', 'case-studies', 'case-radiology-triage', 'case-clinician-loop', 'case-multi-site', 'case-longitudinal', 'case-calcium', 'case-drift', 'insights', 'insight-explainable-ai', 'insight-trust-feature', 'insight-human-oversight', 'insight-drift-monitoring', 'insight-dicom-sr', 'insight-saliency-attention', 'team', 'careers', 'about', 'contact', 'privacy', 'terms', 'cookies'];
export default function sitemap(): MetadataRoute.Sitemap { return routes.map((route) => ({ url: `https://imaging-iq-premium-2026.olive-estate-5403.chatgpt.site/${route}`, lastModified: new Date('2026-12-20'), changeFrequency: 'monthly', priority: route === '' ? 1 : 0.7 })); }
