import Link from 'next/link';
import Image from 'next/image';
import { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react';
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
export function SectionHeader({
  eyebrow,
  title,
  children,
  href,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-header">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
      {href && (
        <Link className="more" href={href}>
          {action}
          <ArrowRight />
        </Link>
      )}
    </div>
  );
}
export function ButtonLink({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <Link href={href} className={'button ' + variant}>
      {children}
      {variant === 'primary' ? <ArrowUpRight size={18} /> : <ArrowRight size={17} />}
    </Link>
  );
}
export function Crumb({ title, group }: { title: string; group?: [string, string] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight />
      {group && (
        <>
          <Link href={group[1]}>{group[0]}</Link>
          <ChevronRight />
        </>
      )}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export function Cta({
  title = 'Explore ImagingIQ with your team',
  body = 'Walk through a study with us and see how the evidence fits your reading workflow.',
  action = 'Request a demo',
  href = '/contact/',
  visual,
  visualAlt = '',
}: {
  title?: string;
  body?: string;
  action?: string;
  href?: string;
  visual?: string;
  visualAlt?: string;
}) {
  return (
    <section className={`wrap call reveal${visual ? ' call-with-visual' : ''}`}>
      <div>
        <h2>{title}</h2>
        <p>{body}</p>
        {visual && <ButtonLink href={href}>{action}</ButtonLink>}
      </div>
      {visual && (
        <figure className="call-visual">
          <Image src={visual} alt={visualAlt} width={1672} height={941} sizes="(max-width: 740px) 92vw, 48vw" />
          <figcaption>ImagingIQ · connected clinical workflow</figcaption>
        </figure>
      )}
      {!visual && <ButtonLink href={href}>{action}</ButtonLink>}
    </section>
  );
}
export function Intro({
  label,
  title,
  description,
  children,
  art,
}: {
  label: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
  art: ReactNode;
}) {
  return (
    <div className="intro">
      <div className="wrap">
        <Crumb title={label} />
        <div className="pair">
          <div>
            <Eyebrow>{label}</Eyebrow>
            <h1>{title}</h1>
            <p>{description}</p>
            {children && <div className="actions">{children}</div>}
          </div>
          {art}
        </div>
      </div>
    </div>
  );
}
