import type { Metadata } from 'next';
import './globals.css';
import { Shell } from './components/Shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://imaging-iq-premium-2026.vercel.app'),
  title: { default: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust', template: '%s — ImagingIQ' },
  description: 'ImagingIQ runs explainable diagnostic AI across every modality and every anatomical region — with evidence visible and clinicians in command.',
  alternates: { canonical: '/' },
  openGraph: { title: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust', description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.', type: 'website', images: ['/assets/master/master-hero.jpg'] },
  twitter: { card: 'summary_large_image', title: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust', description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.', images: ['/assets/master/master-hero.jpg'] },
};

const organization = { '@context': 'https://schema.org', '@type': 'Organization', name: 'ImagingIQ', url: 'https://imaging-iq-premium-2026.vercel.app', email: 'hello@imagingiq.ai', description: 'AI-assisted medical diagnostics built for clinical trust.', address: { '@type': 'PostalAddress', streetAddress: 'Unit 18, Floor 18, Tower B, Emaar Digital Greens, Sector 61', addressLocality: 'Gurugram', addressRegion: 'Haryana', postalCode: '122011', addressCountry: 'IN' }, founder: { '@type': 'Person', name: 'Rajeev Sachdeva', jobTitle: 'CEO' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} /><Shell>{children}</Shell></body></html>; }
