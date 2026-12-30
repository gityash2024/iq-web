import type { Metadata } from 'next';
import './globals.css';
import './components/shell.css';
import './components/workspace.css';
import './components/explainable.css';
import { Shell } from './components/Shell';

export const metadata: Metadata = {
  metadataBase: new URL('https://imaging-iq-premium-2026.vercel.app'),
  title: {
    default: 'ImagingIQ — Intelligent Imaging. Expert Radiology. Connected Care.',
    template: '%s — ImagingIQ',
  },
  description:
    'ImagingIQ connects illustrative teleradiology, imaging platform and radiology quality workflows for management review.',
  alternates: { canonical: './' },
  openGraph: {
    title: 'ImagingIQ — Intelligent Imaging. Expert Radiology. Connected Care.',
    description: 'Illustrative staging overview of ImagingIQ services, technology and radiology quality intelligence.',
    type: 'website',
    images: ['/studio/brain.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ImagingIQ — Intelligent Imaging. Expert Radiology. Connected Care.',
    description: 'Illustrative staging overview of ImagingIQ services, technology and radiology quality intelligence.',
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
