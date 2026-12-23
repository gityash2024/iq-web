import type { Metadata } from 'next';
import './globals.css';
import './components/shell.css';
import './components/workspace.css';
import './components/explainable.css';
import { Shell } from './components/Shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://imaging-iq-premium-2026.vercel.app'),
  title: {
    default: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust',
    template: '%s — ImagingIQ',
  },
  description:
    'ImagingIQ runs explainable diagnostic AI across every modality and every anatomical region — with evidence visible and clinicians in command.',
  alternates: { canonical: './' },
  openGraph: {
    title: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust',
    description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.',
    type: 'website',
    images: ['/studio/brain.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ImagingIQ — AI-Assisted Medical Diagnostics, Built for Clinical Trust',
    description: 'Clinical AI with evidence, oversight, and a clear path from scan to signed report.',
    images: ['/studio/brain.webp'],
  },
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'ImagingIQ',
  url: 'https://imaging-iq-premium-2026.vercel.app',
  email: 'hello@imagingiq.ai',
  description: 'AI-assisted medical diagnostics built for clinical trust.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '403, 4th Floor, Picasso Center, Sector 61',
    addressLocality: 'Gurugram',
    addressRegion: 'Haryana',
    postalCode: '122011',
    addressCountry: 'IN',
  },
  founder: { '@type': 'Person', name: 'Rajeev Sachdeva', jobTitle: 'CEO' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
