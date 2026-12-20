'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [['Solutions','/solutions'],['Explainable AI','/explainable-ai'],['Case Studies','/case-studies'],['Insights','/insights'],['Team','/team'],['Careers','/careers'],['About','/about'],['Contact','/contact']] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 24); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []);
  return <>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="ImagingIQ home"><Image src="/assets/master/logo.png" alt="ImagingIQ" width={122} height={34} priority /></Link>
        <nav className="desktop-nav" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <div className="nav-actions"><Link className="button button-small button-primary nav-cta" href="/contact">Request a demo <ArrowUpRight size={14} /></Link><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button></div>
      </div>
    </header>
    <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}><div className="mobile-links">{links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div><Link className="button button-primary" href="/contact" onClick={() => setOpen(false)}>Request a demo <ArrowUpRight size={15} /></Link></div>
  </>;
}
