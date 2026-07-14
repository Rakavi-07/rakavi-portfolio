import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useFadeUp } from '../hooks/useAnimations';
import './Experience.css';

const SKILLS_PILLS = [
  'Front-end Development',
  'UI Implementation',
  'Team Collaboration',
  'Real-world Projects',
];

export default function Experience() {
  const ref = useFadeUp();

  return (
    <section id="experience" className="experience" aria-labelledby="experience-title" ref={ref}>
      <div className="container">
        <SectionTitle
          label="Professional Journey"
          title="Experience"
          align="left"
        />

        <div className="fade-up experience__card">
          {/* Left accent */}
          <div className="experience__accent" aria-hidden="true">
            <div className="experience__logo-wrap">
              <Briefcase size={22} className="experience__logo-icon" />
            </div>
            <div className="experience__line" />
          </div>

          {/* Content */}
          <div className="experience__content">
            <div className="experience__top">
              <div>
                <h3 className="experience__role">Web Development Intern</h3>
                <p className="experience__company">EduExpose</p>
              </div>
              <div className="experience__meta">
                <span className="experience__date">
                  <Calendar size={13} />
                  June 2025
                </span>
              </div>
            </div>

            <p className="experience__desc">
              Worked on building and maintaining responsive web interfaces. Applied
              front-end development skills in a professional setting and collaborated
              on real-world projects.
            </p>

            <div className="experience__pills">
              {SKILLS_PILLS.map((pill) => (
                <span key={pill} className="experience__pill">
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
