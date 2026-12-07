import { useEffect, useState } from 'react';
import { personals, phrases } from '@/data/personals';
import { ArrowDown, ArrowRight, MapPinIcon } from '@/components/common/Icons';
import { Logo } from '@/components/common/Logo';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';
import './Hero.css';

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  active: boolean;
}

function StatCard({ label, value, suffix = '', active }: StatCardProps) {
  const count = useCountUp(value, active);
  return (
    <div className="hero__stat">
      <div className="hero__stat-value">
        {count}
        <span>{suffix}</span>
      </div>
      <div className="hero__stat-label">{label}</div>
    </div>
  );
}

export function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const { ref: statsRef, isInView: statsVisible } = useInView<HTMLDivElement>({
    threshold: 0.2,
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="portfolio-section section--dark hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="section-inner hero__container">
        <div className="hero__main">
          <div className="hero__meta">
            <span className="hero__location">
              <MapPinIcon size={13} />
              <span>Kolkata, India</span>
            </span>
            <button
              type="button"
              className="hero__phrase-btn"
              onClick={() => setPhraseIndex((prev) => (prev + 1) % phrases.length)}
              title="Click to cycle role"
            >
              <span className="hero__phrase-dot" aria-hidden="true" />
              <span key={phraseIndex} className="hero__phrase-text">
                {phrases[phraseIndex]}
              </span>

            </button>
          </div>

          <h1 className="hero__title">
            Subham Saha
          </h1>

          <p className="hero__lead">
            Building resilient, scalable full-stack systems — from clean,
            observable backends to responsive user experiences.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore Projects</span>
              <ArrowDown size={15} />
            </a>
            <a href="#contact" className="btn btn--outline">
              <span>Get in Touch</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>

        <div className="hero__emblem-wrap" aria-hidden="true">
          <div className="hero__emblem-ring hero__emblem-ring--outer" />
          <div className="hero__emblem-ring hero__emblem-ring--inner" />
          <div className="hero__emblem-core">
            <Logo size={140} />
          </div>
        </div>
      </div>

      <div className="section-inner">
        <div ref={statsRef} className="hero__stats">
          {personals.map((item) => (
            <StatCard
              key={item.label}
              label={item.label}
              value={item.value}
              suffix={item.suffix}
              active={statsVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
