import React from 'react';
import {
  Code2, Monitor, Server, Database, Brain, Wrench, Cpu,
} from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useFadeUp } from '../hooks/useAnimations';
import { skillsData } from '../data/skills';
import './TechStack.css';

const iconMap = { Code2, Monitor, Server, Database, Brain, Wrench, Cpu };

export default function TechStack() {
  const ref = useFadeUp();

  return (
    <section id="skills" className="techstack" aria-labelledby="skills-title" ref={ref}>
      <div className="container">
        <SectionTitle
          label="Technical Arsenal"
          title="Tech"
          highlight="Stack"
          align="center"
        />

        <div className="techstack__grid">
          {skillsData.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <div
                key={cat.category}
                className={`fade-up delay-${(i % 6) + 1} techstack__card`}
                style={{ '--accent': cat.color }}
                role="region"
                aria-label={`${cat.category} skills`}
              >
                <div className="techstack__card-header">
                  {Icon && (
                    <span className="techstack__icon-wrap" aria-hidden="true">
                      <Icon size={16} />
                    </span>
                  )}
                  <span className="techstack__category">{cat.category}</span>
                </div>
                <ul className="techstack__items">
                  {cat.items.map((item) => (
                    <li key={item} className="techstack__item">
                      <span className="techstack__item-dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
