import Image from 'next/image';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { standards } from './Visuals';
import Link from 'next/link';
import { NewsletterForm } from './Forms';

const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/imaging-iq',
  },
  { label: 'X', href: 'https://x.com/search?q=ImagingIQ&src=typed_query' },
  {
    label: 'GitHub',
    href: 'https://github.com/search?q=ImagingIQ&type=repositories',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/results?search_query=ImagingIQ',
  },
];

function SocialMark({ label }: { label: string }) {
  if (label === 'LinkedIn')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M5.2 8.1A1.8 1.8 0 1 0 5.2 4.5a1.8 1.8 0 0 0 0 3.6ZM3.7 19.5h3V9.4h-3v10.1Zm4.9 0h3v-5.6c0-1.5.3-3 2.2-3 1.8 0 1.8 1.8 1.8 3.1v5.5h3v-6.1c0-3-.7-5.3-4.3-5.3-1.7 0-2.8.9-3.3 1.8h-.1V9.4H8.6v10.1Z"
        />
      </svg>
    );
  if (label === 'GitHub')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2.5a9.5 9.5 0 0 0-3 18.51c.48.09.65-.2.65-.46v-1.8c-2.65.58-3.2-1.13-3.2-1.13-.44-1.1-1.06-1.4-1.06-1.4-.87-.6.07-.59.07-.59.96.07 1.47.99 1.47.99.86 1.47 2.25 1.05 2.8.8.09-.63.34-1.05.61-1.29-2.12-.24-4.35-1.06-4.35-4.72 0-1.04.37-1.89.98-2.56-.1-.24-.43-1.21.09-2.52 0 0 .8-.26 2.62.98A9.2 9.2 0 0 1 12 6.97c.81 0 1.63.11 2.4.34 1.82-1.24 2.62-.98 2.62-.98.52 1.31.19 2.28.09 2.52.61.67.98 1.52.98 2.56 0 3.67-2.24 4.48-4.37 4.71.34.29.65.86.65 1.74v2.58c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5Z"
        />
      </svg>
    );
  if (label === 'YouTube')
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21.3 7.1a2.6 2.6 0 0 0-1.8-1.8C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.5.5a2.6 2.6 0 0 0-1.8 1.8C2.2 8.7 2.2 12 2.2 12s0 3.3.5 4.9a2.6 2.6 0 0 0 1.8 1.8c1.6.5 7.5.5 7.5.5s5.9 0 7.5-.5a2.6 2.6 0 0 0 1.8-1.8c.5-1.6.5-4.9.5-4.9s0-3.3-.5-4.9ZM9.9 15.1V8.9l5.4 3.1-5.4 3.1Z"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="m5.1 4.2 5.4 6.7-5.7 8.9h2.4l4.4-6.8 5.4 6.8h4.2l-5.7-7.2 5.2-8.4h-2.4l-3.9 6.3-5-6.3H5.1Zm3.3 1.8h1.1l7.8 11.8h-1.1L8.4 6Z"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="wrap footer-wrap">
        <div className="footer-lead">
          <div className="footer-identity">
            <Link href="/" className="brand footer-brand">
              <Image
                src="/studio/logo.webp"
                width="132"
                height="56"
                alt="ImagingIQ home"
                loading="eager"
              />
            </Link>
            <p>
              Intelligent imaging, expert radiology and connected care. This staging build uses
              illustrative content for management review.
            </p>
          </div>
          <div className="footer-subscribe">
            <span className="footer-kicker">Stay current</span>
            <h2>Get our monthly research notes in your inbox.</h2>
            <NewsletterForm compact />
            <small>No spam. Unsubscribe in one click.</small>
          </div>
        </div>
        <div className="footer-rule" />
        <div className="footer-columns">
          <div className="foot-links">
            <strong>Product</strong>
            <Link href="/teleradiology/">Teleradiology</Link>
            <Link href="/technology-pacs/">Technology & PACS</Link>
            <Link href="/ai-intelligence/">AI & Intelligence</Link>
            <Link href="/quality-intelligence/">Quality Intelligence</Link>
            <Link href="/contact/">Live demo</Link>
          </div>
          <div className="foot-links">
            <strong>Company</strong>
            <Link href="/about/">About</Link>
            <Link href="/team/">Team</Link>
            <Link href="/careers/">Careers</Link>
            <Link href="/specialties/">Specialties</Link>
            <Link href="/resources/">Resources</Link>
            <Link href="/contact/">Contact</Link>
          </div>
          <div className="foot-links">
            <strong>Trust</strong>
            {standards.slice(0, 4).map(([title, , href, I]) => (
              <a key={title} href={href} target="_blank" rel="noreferrer">
                <I />
                {title}
                <ArrowUpRight />
              </a>
            ))}
            <Link href="/privacy/">Security overview</Link>
          </div>
          <div className="foot-links footer-talk">
            <strong>Talk to us</strong>
            <Link href="/contact/">Request a demo</Link>
            <a href="mailto:sales@imagingiq.ai">Partner with us</a>
            <a href="mailto:hello@imagingiq.ai">hello@imagingiq.ai</a>
            <address>
              403, 4th Floor, Picasso Center,
              <br />
              Sector 61,
              <br />
              Gurugram, Haryana 122011
            </address>
          </div>
        </div>
        <svg className="footer-wordmark" viewBox="0 0 1200 278" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="mark-ink" x2="0" y2="1">
              <stop stopColor="#ffffff" stopOpacity=".15" />
              <stop offset="1" stopColor="#ffffff" stopOpacity=".018" />
            </linearGradient>
            <linearGradient id="mark-color" x2="1" y2="1">
              <stop stopColor="#dc368d" />
              <stop offset=".36" stopColor="#a845cb" />
              <stop offset=".67" stopColor="#7050c5" />
              <stop offset="1" stopColor="#309bc9" />
            </linearGradient>
          </defs>
          <text x="7" y="208" textLength="924" lengthAdjust="spacingAndGlyphs" fill="url(#mark-ink)">
            Imaging
          </text>
          <text x="936" y="208" textLength="239" lengthAdjust="spacingAndGlyphs" fill="url(#mark-color)">
            iQ
          </text>
        </svg>
        <div className="footer-bottom">
          <span>© 2026 ImagingIQ. All rights reserved.</span>
          <div className="footer-legal">
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
            <Link href="/cookies/">Cookies</Link>
          </div>
          <div className="socials footer-socials">
            {socialLinks.map(({ label, href }) => (
              <a
                className="round"
                key={label}
                href={href}
                title={
                  label === 'LinkedIn' ? 'Imaging IQ on LinkedIn' : 'Search ' + label + ' for ImagingIQ'
                }
                aria-label={
                  label === 'LinkedIn' ? 'Imaging IQ on LinkedIn' : 'Search ' + label + ' for ImagingIQ'
                }
                target="_blank"
                rel="noreferrer"
              >
                <SocialMark label={label} />
              </a>
            ))}
          </div>
        </div>
        <a href="#top" className="return-top" aria-label="Back to top">
          <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
