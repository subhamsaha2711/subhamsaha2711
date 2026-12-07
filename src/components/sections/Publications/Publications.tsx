import { useMemo, useState } from 'react';
import { publications } from '@/data/publications';
import { ExternalIcon, HashnodeIcon } from '@/components/common/Icons';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import './Publications.css';

export function Publications() {
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const tags = useMemo(() => {
    const set = new Set<string>();
    for (const pub of publications) {
      for (const t of pub.tags) set.add(t);
    }
    return ['All', ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    if (selectedTag === 'All') return publications;
    return publications.filter((pub) => pub.tags.includes(selectedTag));
  }, [selectedTag]);

  return (
    <section
      id="publications"
      className="portfolio-section section--light publications"
    >
      <div className="section-inner">
        <SectionHeader
          eyebrow="06 / Publications"
          title="Technical Writing & Architecture Notes"
          subtitle="Field notes from production systems — covering database tuning, gRPC, FinOps, and messaging."
        />

        <Reveal>
          <div className="publications__filters" role="group" aria-label="Filter publications by topic">
            {tags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-pill ${selectedTag === tag ? 'is-active' : ''}`}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="publications__grid">
          {filtered.map((pub, idx) => (
            <Reveal key={pub.title} delayMs={idx * 75}>
              <a
                href={pub.medium}
                target="_blank"
                rel="noreferrer noopener"
                className="publications__card"
              >
                <div className="publications__meta">
                  <span className="publications__platform">
                    <HashnodeIcon size={14} />
                    <span>{pub.platform}</span>
                  </span>
                  <span className="publications__date">{pub.date}</span>
                </div>

                <h3 className="publications__title">{pub.title}</h3>
                <p className="publications__desc">{pub.description}</p>

                <div className="publications__footer">
                  <div className="publications__tags">
                    {pub.tags.map((tag) => (
                      <span key={tag} className="tag-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="publications__read">
                    <span>Read</span>
                    <ExternalIcon size={13} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
