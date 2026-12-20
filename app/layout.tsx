import type { Metadata } from 'next';
import './globals.css';
import { Shell } from './components/Shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://imaging-iq-premium-2026.olive-estate-5403.chatgpt.site'),
  title: { default: 'ImagingIQ — Explainable AI for every scan, every region', template: '%s — ImagingIQ' },
  description: 'ImagingIQ builds explainable, clinician-led diagnostic AI for every scan, every region.',
  alternates: { canonical: '/' },
  openGraph: { title: 'ImagingIQ — Explainable AI for every scan, every region', description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.', type: 'website', images: ['/assets/clinical-reading-room.png'] },
  twitter: { card: 'summary_large_image', title: 'ImagingIQ — Explainable AI for every scan, every region', description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.', images: ['/assets/clinical-reading-room.png'] },
};

const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: 'ImagingIQ', url: 'https://imaging-iq-premium-2026.olive-estate-5403.chatgpt.site', email: 'hello@imagingiq.ai', description: 'AI-assisted medical diagnostics built for clinical trust.', address: { '@type': 'PostalAddress', addressLocality: 'Gurugram', addressRegion: 'Haryana', addressCountry: 'IN' }, founder: { '@type': 'Person', name: 'Rajeev Sachdeva', jobTitle: 'CEO' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /><Shell>{children}</Shell></body></html>; }
