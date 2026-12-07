import { useMemo, useState } from 'react';
import { projects } from '@/data/projects';
import { Project } from '@/types';
import {
  CloseIcon,
  ExternalIcon,
  GitHubIcon,
} from '@/components/common/Icons';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import './Projects.css';

export function Projects() {
  const [activeTag, setActiveTag] = useState<string>('All');
  const [inspected, setInspected] = useState<Project | null>(null);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    for (const p of projects) {
      for (const t of p.tags) set.add(t);
    }
    return ['All', ...Array.from(set)];
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeTag === 'All') return projects;
    return projects.filter((p) => p.tags.includes(activeTag));
  }, [activeTag]);

  return (
    <section id="projects" className="portfolio-section section--dark projects">
      <div className="section-inner">
        <SectionHeader
          eyebrow="05 / Projects"
          title="Selected Engineering Work"
          subtitle="Event-driven platforms built with Spring, React, Redis, PostgreSQL, Docker, and AWS."
        />

        <Reveal>
          <div className="projects__filters" role="group" aria-label="Filter projects by technology">
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                className={`tag-pill ${activeTag === tag ? 'is-active' : ''}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="projects__grid">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.title} delayMs={idx * 90}>
              <article className="projects__card">
                <div className="projects__card-header">
                  <span className="projects__index">0{idx + 1}</span>
                  <div className="projects__links">
                    <button
                      type="button"
                      className="projects__inspect-btn"
                      onClick={() => setInspected(project)}
                    >
                      Details
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="projects__github-link"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <GitHubIcon size={17} />
                      <ExternalIcon size={12} />
                    </a>
                  </div>
                </div>

                <h3 className="projects__title">{project.title}</h3>
                <p className="projects__desc">{project.description}</p>

                <div className="projects__tags">
                  {project.tags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`tag-pill ${activeTag === tag ? 'is-active' : ''}`}
                      onClick={() => setActiveTag(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {inspected && (
        <div
          className="projects__modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setInspected(null)}
        >
          <div
            className="projects__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="projects__modal-top">
              <h3 id="project-modal-title" className="projects__modal-title">
                {inspected.title}
              </h3>
              <button
                type="button"
                className="projects__modal-close"
                onClick={() => setInspected(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <p className="projects__modal-desc">{inspected.description}</p>

            <div className="projects__modal-tags">
              {inspected.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>

            <div className="projects__modal-actions">
              <a
                href={inspected.github}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn--primary"
              >
                <GitHubIcon size={16} />
                <span>View on GitHub</span>
                <ExternalIcon size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
