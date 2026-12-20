import { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Assistant } from './Assistant';
import { Motion } from './Motion';
export function Shell({ children }: { children: ReactNode }) { return <><Header /><main>{children}</main><Footer /><Assistant /><Motion /></>; }
export function Eyebrow({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'pink' }) { return <div className={`eyebrow ${tone === 'pink' ? 'eyebrow-pink' : ''}`}><span className="eyebrow-dot" />{children}</div>; }
export function SectionHeader({ eyebrow, title, children, align = 'left' }: { eyebrow: string; title: ReactNode; children?: ReactNode; align?: 'left' | 'center' }) { return <div className={`section-header ${align === 'center' ? 'align-center' : ''}`}><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{children && <p>{children}</p>}</div>; }
export function ButtonLink({ href, children, variant = 'primary' }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost' | 'light' }) { return <a className={`button button-${variant}`} href={href}>{children}</a>; }
