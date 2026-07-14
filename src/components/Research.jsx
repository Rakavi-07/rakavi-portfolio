import React from 'react';
import SectionTitle from './SectionTitle';
import ResearchCard from './ResearchCard';
import { useFadeUp } from '../hooks/useAnimations';
import { researchData } from '../data/research';
import './Research.css';

export default function Research() {
  const ref = useFadeUp();

  return (
    <section id="research" className="research" aria-labelledby="research-title" ref={ref}>
      <div className="container">
        <div className="research__header">
          <SectionTitle
            label="Academic Work"
            title="Research &"
            highlight="Publications"
            align="left"
          />

        </div>

        <div className="research__grid">
          {researchData.map((r, i) => (
            <div key={r.id} className={`fade-up delay-${(i + 1) * 2}`}>
              <ResearchCard research={r} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
