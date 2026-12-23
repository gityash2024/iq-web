import { Crumb, SectionHeader, ButtonLink } from './Elements';
import { Story, StoryArt, StoryGrid, StoryMeta } from './Cards';
import { cases, insights } from '../data/site';
import { notes } from '../data/notes';
import { Check, Quote, ArrowDownRight } from 'lucide-react';
import { Share } from './Share';
function Cover({ item }: { item: Story }) {
  const clinical = 'metric' in item;
  return (
    <div className="wrap">
      <Crumb
        group={clinical ? ['Case studies', '/case-studies/'] : ['Insights', '/insights/']}
        title={item.category}
      />
      <div className="pair cover">
        <div>
          <StoryMeta item={item} />
          <h1>{clinical ? item.hero : item.title}</h1>
          <p>{clinical ? item.intro : item.description}</p>
          <div className="byline">
            {clinical ? item.title : item.by}
            <Share title={item.title} />
          </div>
        </div>
        <StoryArt item={item} />
      </div>
    </div>
  );
}
export function CaseDetail({ slug }: { slug: string }) {
  const item = cases.find((c) => c.slug === slug)!;
  return (
    <>
      <Cover item={item} />
      <div className="wrap summary-strip">
        <div>
          <strong>{item.metric}</strong>
          <span>{item.metricLabel}</span>
        </div>
        {item.atGlance.map(([k, v]) => (
          <div key={k}>
            <strong>{v}</strong>
            <span>{k}</span>
          </div>
        ))}
      </div>
      <div className="wrap reading">
        <aside>
          <b>In this study</b>
          {['Challenge', 'Approach', 'Outcome'].map((l, i) => (
            <a key={l} href={'#part-' + i}>
              {l}
              <ArrowDownRight />
            </a>
          ))}
          <ButtonLink href="/contact/">Request a demo</ButtonLink>
        </aside>
        <article className="article-copy">
          <section id="part-0">
            <h2>The challenge</h2>
            <p>{item.challenge}</p>
          </section>
          <section id="part-1">
            <h2>The approach</h2>
            <p>{item.approach}</p>
            <ul className="checks">
              {item.highlights.map((h) => (
                <li key={h}>
                  <Check />
                  {h}
                </li>
              ))}
            </ul>
          </section>
          <blockquote className="quote">
            <Quote />
            <div>
              “{item.quote}”<cite>{item.quoteBy}</cite>
            </div>
          </blockquote>
          <section id="part-2">
            <h2>The outcome</h2>
            <p>{item.outcome}</p>
          </section>
        </article>
      </div>
      <section className="wash">
        <div className="section wrap">
          <SectionHeader
            eyebrow="Related work"
            title="More case studies"
            href="/case-studies/"
            action="View all"
          />
          <StoryGrid items={cases.filter((c) => c !== item).slice(0, 3)} />
        </div>
      </section>
    </>
  );
}
export function InsightDetail({ slug }: { slug: string }) {
  const item = insights.find((c) => c.slug === slug)!;
  return (
    <>
      <Cover item={item} />
      <div className="wrap reading">
        <aside>
          <b>In this article</b>
          {notes[slug].map(([h], i) => (
            <a key={h} href={'#part-' + i}>
              {h}
              <ArrowDownRight />
            </a>
          ))}
          <ButtonLink href="/contact/" variant="secondary">
            Talk to an expert
          </ButtonLink>
        </aside>
        <article className="article-copy">
          {notes[slug].map(([h, p], i) => (
            <section key={h} id={'part-' + i}>
              <h2>{h}</h2>
              <p>{p}</p>
            </section>
          ))}
        </article>
      </div>
      <section className="wash">
        <div className="section wrap">
          <SectionHeader
            eyebrow="Insights"
            title="Continue reading"
            href="/insights/"
            action="View all"
          />
          <StoryGrid items={insights.filter((c) => c !== item).slice(0, 3)} />
        </div>
      </section>
    </>
  );
}
