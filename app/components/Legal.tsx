import { Crumb } from './Elements';
import { Cookie, FileText, LockKeyhole, ArrowDownRight, Mail } from 'lucide-react';
export function LegalPage({
  label,
  title,
  intro,
  sections,
}: {
  label: string;
  title: string;
  intro: string;
  sections: { title: string; body: string[] }[];
}) {
  const Icon = label.includes('Privacy') ? LockKeyhole : label.includes('Terms') ? FileText : Cookie;
  const id = (s: string) => s.toLowerCase().replaceAll(' ', '-');
  return (
    <>
      <div className="wash">
        <div className="wrap">
          <Crumb title={label} />
          <div className="legal-heading">
            <Icon />
            <div>
              <h1>{title}</h1>
              <p>{intro}</p>
              <small>Updated 01 May 2026 · Version 1.2 · India · Global</small>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap reading">
        <aside>
          <b>On this page</b>
          {sections.map((s) => (
            <a href={'#' + id(s.title)} key={s.title}>
              {s.title}
              <ArrowDownRight />
            </a>
          ))}
          <a href="mailto:privacy@imagingiq.ai">
            <Mail />
            privacy@imagingiq.ai
          </a>
        </aside>
        <article className="article-copy">
          {sections.map((s, i) => (
            <section key={s.title} id={id(s.title)}>
              <h2>
                <small>{String(i + 1).padStart(2, '0')}</small>
                {s.title}
              </h2>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
