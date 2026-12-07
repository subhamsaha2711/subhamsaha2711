import { useState } from 'react';
import { about, socials } from '@/data/personals';
import { Logo } from '@/components/common/Logo';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SocialIcon } from '@/components/common/SocialIcon';
import './About.css';

interface Pillar {
  id: string;
  title: string;
  summary: string;
  focus: string;
}

const PILLARS: Pillar[] = [
  {
    id: 'systems',
    title: 'Resilient Systems',
    summary:
      'Event-driven architectures, clean APIs, and observable deployments engineered for reliability under real-world load.',
    focus: 'Java · Spring · PostgreSQL · Redis · RabbitMQ',
  },
  {
    id: 'ownership',
    title: 'End-to-End Ownership',
    summary:
      'From intuitive React interfaces to containerized cloud infrastructure, taking full accountability from concept to production.',
    focus: 'React · TypeScript · Docker · AWS · CI/CD',
  },
  {
    id: 'community',
    title: 'Open Source & Writing',
    summary:
      'Sharing lessons from production engineering on HashNode and contributing back to open-source tooling.',
    focus: '25+ Publications · Technical Writing · OSS',
  },
];

export function About() {
  const [selectedPillar, setSelectedPillar] = useState<string>(PILLARS[0].id);

  return (
    <section id="about" className="portfolio-section section--light about">
      <div className="section-inner">
        <SectionHeader
          eyebrow="02 / About"
          title="Engineering with Clarity & Ownership"
          subtitle="Bridging rigorous backend architecture and thoughtful user experiences from Kolkata, India."
        />

        <div className="about__grid">
          <Reveal className="about__story">
            <p className="about__paragraph">{about.p1}</p>
            <p className="about__paragraph">{about.p2}</p>

            <div className="about__socials" aria-label="Social profiles">
              {socials.slice(0, 6).map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="about__social-chip"
                  aria-label={item.name}
                  title={`${item.name}: ${item.handle}`}
                >
                  <SocialIcon name={item.name} size={15} />
                  <span>{item.name}</span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={100} className="about__pillars">
            <div className="about__pillars-header">
              <Logo size={34} invert />
              <span>Core Focus Areas</span>
            </div>

            <div className="about__pillar-list" role="tablist" aria-label="Core Focus Areas">
              {PILLARS.map((pillar) => {
                const active = selectedPillar === pillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`about__pillar-card ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedPillar(pillar.id)}
                  >
                    <div className="about__pillar-top">
                      <span className="about__pillar-title">{pillar.title}</span>
                      <span className="about__pillar-indicator">
                        {active ? 'Active' : 'View'}
                      </span>
                    </div>
                    {active && (
                      <div className="about__pillar-body">
                        <p>{pillar.summary}</p>
                        <span className="about__pillar-focus">{pillar.focus}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
