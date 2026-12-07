import { useState } from 'react';
import { experiences } from '@/data/experience';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import './Experience.css';

export function Experience() {
  const [selectedId, setSelectedId] = useState<string>(experiences[0]?.id ?? '');

  return (
    <section id="experience" className="portfolio-section section--light experience">
      <div className="section-inner">
        <SectionHeader
          eyebrow="04 / Experience"
          title="Where I've Built & Shipped"
          subtitle="Delivering production-grade web platforms, APIs, and observable deployments."
        />

        <div className="experience__timeline">
          {experiences.map((exp, idx) => {
            const isSelected = selectedId === exp.id;
            return (
              <Reveal key={exp.id} delayMs={idx * 90}>
                <article
                  className={`experience__item ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(exp.id)}
                >
                  <div className="experience__marker" aria-hidden="true">
                    <span className={`experience__dot ${exp.current ? 'is-current' : ''}`} />
                  </div>

                  <div className="experience__card">
                    <div className="experience__top">
                      <div>
                        <div className="experience__company-row">
                          <h3 className="experience__role">{exp.role}</h3>
                          {exp.current && (
                            <span className="experience__badge">Current</span>
                          )}
                        </div>
                        <p className="experience__company">{exp.company}</p>
                      </div>
                      <span className="experience__period">{exp.period}</span>
                    </div>

                    <p className="experience__desc">{exp.description}</p>

                    <div className="experience__tags">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tag-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
