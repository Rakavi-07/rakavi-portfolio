import React from 'react';
import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import { useFadeUp } from '../hooks/useAnimations';
import { projectsData } from '../data/projects';
import './Projects.css';

export default function Projects() {
  const ref = useFadeUp();

  return (
    <section id="projects" className="projects" aria-labelledby="projects-title" ref={ref}>
      <div className="container">
        <div className="projects__header">
          <SectionTitle
            label="What I've Built"
            title="Featured"
            highlight="Projects"
            align="left"
          />
          <a href="https://github.com/Rakavi-07" target="_blank" rel="noopener noreferrer" className="btn btn-purple-outline projects__view-all" aria-label="Explore GitHub">
            Explore GitHub
          </a>
        </div>

        <div className="projects__grid">
          {projectsData.map((project, i) => (
            <div key={project.id} className={`fade-up delay-${i + 1}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
