import React from 'react';
import {
  Brain, TrendingUp, Cloud, Cpu, Activity, Network,
  GraduationCap, Star,
} from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useFadeUp } from '../hooks/useAnimations';
import { interestsData } from '../data/skills';
import './About.css';

const iconMap = {
  Brain, TrendingUp, Cloud, Cpu, Activity, Network,
};

export default function About() {
  const ref = useFadeUp();

  return (
    <section id="about" className="about" aria-labelledby="about-title" ref={ref}>
      <div className="container">
        <SectionTitle
          label="Get to Know Me"
          title="About"
          highlight="Me"
          align="center"
        />

        <div className="about__grid">
          {/* Column 1 — Bio */}
          <div className="fade-up about__bio">
            <p>
              I'm a Computer Science Engineering student at SRM Institute of
              Science and Technology with a strong interest in AI/ML research and
              full-stack development.
            </p>
            <p>
              I enjoy solving real-world problems through intelligent systems,
              data-driven approaches, and practical software solutions.
            </p>
            <p>
              My current focus includes artificial intelligence, financial AI,
              cloud analytics, and intelligent software systems.
            </p>
          </div>

          {/* Column 2 — Education */}
          <div className="fade-up delay-2 about__card about__card--education">
            <div className="about__card-header">
              <GraduationCap size={18} className="about__card-icon" />
              <span className="about__card-label">EDUCATION</span>
            </div>
            <div className="about__edu-content">
              <p className="about__edu-college">
                SRM Institute of Science and Technology, Chennai
              </p>
              <p className="about__edu-degree">
                B.Tech Computer Science and Engineering (Core)
              </p>
              <p className="about__edu-year">2024 – 2028</p>
              <div className="about__cgpa-block">
                <p className="about__cgpa-label">CGPA (Till 4th Semester)</p>
                <p className="about__cgpa-value gradient-text-purple">9.84</p>
              </div>
            </div>
          </div>

          {/* Column 3 — Interests */}
          <div className="fade-up delay-4 about__card about__card--interests">
            <div className="about__card-header">
              <Star size={18} className="about__card-icon" />
              <span className="about__card-label">INTERESTS</span>
            </div>
            <ul className="about__interests-list">
              {interestsData.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <li key={item.label} className="about__interest-item">
                    {Icon && <Icon size={15} className="about__interest-icon" />}
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
