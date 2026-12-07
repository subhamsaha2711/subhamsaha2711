import { useMemo, useState } from 'react';
import { skills } from '@/data/skills';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Reveal } from '@/components/common/Reveal';
import { useInView } from '@/hooks/useInView';
import './Skills.css';

type SkillFilter = 'all' | 'core' | 'intermediate' | 'foundational';
type SkillSort = 'default' | 'percentage' | 'alpha';

function getTierLabel(percentage: number): string {
  if (percentage >= 80) return 'Core';
  if (percentage >= 36) return 'Intermediate';
  return 'Foundational';
}

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [sort, setSort] = useState<SkillSort>('default');
  const { ref: gridRef, isInView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const filteredSkills = useMemo(() => {
    const list = skills.filter((skill) => {
      if (filter === 'core') return skill.percentage >= 80;
      if (filter === 'intermediate')
        return skill.percentage >= 36 && skill.percentage < 80;
      if (filter === 'foundational') return skill.percentage < 36;
      return true;
    });

    if (sort === 'percentage') {
      return [...list].sort((a, b) => b.percentage - a.percentage);
    }
    if (sort === 'alpha') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [filter, sort]);

  return (
    <section id="skills" className="portfolio-section section--dark skills">
      <div className="section-inner">
        <SectionHeader
          eyebrow="03 / Skills"
          title="Technical Stack & Proficiency"
          subtitle="Backend-heavy foundation paired with modern frontend tooling, containerization, and observability."
        />

        <Reveal>
          <div className="skills__controls">
            <div className="skills__filters" role="group" aria-label="Filter skills by tier">
              {(
                [
                  { id: 'all', label: `All (${skills.length})` },
                  { id: 'core', label: 'Core (90%)' },
                  { id: 'intermediate', label: 'Intermediate (36–54%)' },
                  { id: 'foundational', label: 'Foundational (18%)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`tag-pill ${filter === item.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="skills__sort" role="group" aria-label="Sort skills">
              {(
                [
                  { id: 'default', label: 'Default' },
                  { id: 'percentage', label: 'Highest' },
                  { id: 'alpha', label: 'A–Z' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`skills__sort-btn ${sort === item.id ? 'is-active' : ''}`}
                  onClick={() => setSort(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div ref={gridRef} className="skills__grid">
          {filteredSkills.map((skill, idx) => (
            <div
              key={skill.name}
              className="skills__card"
              style={{ animationDelay: `${idx * 35}ms` }}
            >
              <div className="skills__card-top">
                <div>
                  <h3 className="skills__name">{skill.name}</h3>
                  <span className="skills__tier">{getTierLabel(skill.percentage)}</span>
                </div>
                <span className="skills__percent">{skill.percentage}%</span>
              </div>

              <div
                className="skills__track"
                role="progressbar"
                aria-valuenow={skill.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${skill.name} proficiency`}
              >
                <div
                  className="skills__fill"
                  style={{
                    width: isInView ? `${skill.percentage}%` : '0%',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
