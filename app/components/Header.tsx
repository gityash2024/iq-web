'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const primary = [
  ['Solutions', '/solutions'],
  ['Explainable AI', '/explainable-ai'],
  ['Case studies', '/case-studies'],
  ['Insights', '/insights'],
  ['Gallery', '/gallery'],
  ['About', '/about'],
  ['Team', '/team'],
  ['Careers', '/careers'],
  ['Contact', '/contact'],
] as const;
export function Header() {
  const path = usePathname().replace(/\/$/, '') || '/';
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link className="brand" href="/">
          <Image width="132" height="56" src="/studio/logo.webp" alt="ImagingIQ home" loading="eager" />
        </Link>
        <nav aria-label="Main" className="nav">
          {primary.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={path === href || (href === '/case-studies' && path.startsWith('/case-')) || (href === '/insights' && path.startsWith('/insight-')) ? 'page' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="button primary nav-demo" href="/contact/">
          Request a demo <ArrowRight size={17} />
        </Link>
      </div>
    </header>
  );
}
