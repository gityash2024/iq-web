'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const primary = [
  ['Teleradiology', '/teleradiology'],
  ['Technology & PACS', '/technology-pacs'],
  ['AI & Intelligence', '/ai-intelligence'],
  ['Quality Intelligence', '/quality-intelligence'],
  ['Specialties', '/specialties'],
  ['About', '/about'],
  ['Resources', '/resources'],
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
              aria-current={path === href || (href === '/resources' && (path === '/insights' || path === '/case-studies' || path.startsWith('/insight-') || path.startsWith('/case-'))) ? 'page' : undefined}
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
