'use client';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [['Solutions','/solutions'],['Explainable AI','/explainable-ai'],['Case Studies','/case-studies'],['Insights','/insights'],['Company','/about']];
export function Header() { const [open, setOpen] = useState(false); return <header className="site-header"><div className="nav-shell"><Link className="brand" href="/" aria-label="ImagingIQ home"><span className="brand-word">imaging</span><span className="brand-mark">iq</span></Link><nav className="desktop-nav" aria-label="Primary navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><div className="nav-actions"><Link className="button button-small button-primary" href="/contact">Request a demo</Link><button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button></div></div>{open && <div className="mobile-menu"><div className="mobile-links">{links.concat([['Team','/team'],['Careers','/careers'],['Contact','/contact']]).map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div><Link className="button button-primary" href="/contact" onClick={() => setOpen(false)}>Request a demo</Link></div>}</header>; }
