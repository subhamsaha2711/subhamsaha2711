import { useEffect, useState } from 'react';
import { testimonals } from '@/data/testimonals';
import { ArrowRight, QuoteIcon } from '@/components/common/Icons';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import './Testimonials.css';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonals.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonals.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = testimonals[activeIndex];
  if (!current) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonals.length) % testimonals.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonals.length);
  };

  return (
    <section
      id="testimonials"
      className="portfolio-section section--dark testimonials"
    >
      <div className="section-inner">
        <SectionHeader
          eyebrow="07 / Testimonials"
          title="Words from Collaborators"
          subtitle="Feedback from team leads, designers, and stakeholders I've shipped products with."
        />

        <Reveal>
          <div
            className="testimonials__stage"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="testimonials__featured">
              <QuoteIcon size={28} className="testimonials__quote-icon" />

              <blockquote key={current.name} className="testimonials__quote">
                “{current.comment}”
              </blockquote>

              <div className="testimonials__footer">
                <div>
                  <div className="testimonials__author">{current.name}</div>
                  <div className="testimonials__role">{current.designation}</div>
                </div>

                <div className="testimonials__controls">
                  <button
                    type="button"
                    className="testimonials__nav-btn"
                    onClick={goPrev}
                    aria-label="Previous testimonial"
                  >
                    <ArrowRight size={15} className="testimonials__prev-icon" />
                  </button>
                  <button
                    type="button"
                    className="testimonials__nav-btn"
                    onClick={goNext}
                    aria-label="Next testimonial"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>

            <div className="testimonials__selector" role="tablist" aria-label="Select testimonial">
              {testimonals.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`testimonials__mini-card ${
                    idx === activeIndex ? 'is-active' : ''
                  }`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="testimonials__mini-name">{item.name}</span>
                  <span className="testimonials__mini-role">{item.designation}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
