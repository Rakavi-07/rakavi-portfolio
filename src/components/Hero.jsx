import React from 'react';
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import './Hero.css';

const Particle = ({ style }) => <div className="particle" style={style} />;

const particles = Array.from({ length: 18 }, (_, i) => ({
  width: `${Math.random() * 4 + 2}px`,
  height: `${Math.random() * 4 + 2}px`,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDuration: `${Math.random() * 6 + 4}s`,
  animationDelay: `${Math.random() * 4}s`,
  opacity: Math.random() * 0.5 + 0.2,
  background: i % 3 === 0
    ? 'var(--cyan-accent)'
    : i % 3 === 1
    ? 'var(--blue-electric)'
    : 'var(--purple-primary)',
}));

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero" aria-label="Hero section">
      {/* Particles */}
      <div className="hero__particles" aria-hidden="true">
        {particles.map((style, i) => (
          <Particle key={i} style={style} />
        ))}
      </div>

      <div className="container hero__container">
        {/* LEFT */}
        <div className="hero__left">
          <p className="hero__greeting hero-animate-1">Hi, I'm</p>

          <h1 className="hero__name hero-animate-2">
            <span className="gradient-text">Rakavi</span>
          </h1>

          <p className="hero__roles hero-animate-3">
            <span>CSE Student</span>
            <span className="hero__dot" aria-hidden="true">•</span>
            <span>AI/ML Enthusiast</span>
            <span className="hero__dot" aria-hidden="true">•</span>
            <span>Full-Stack Developer</span>
          </p>

          <p className="hero__desc hero-animate-4">
            I research intelligent systems and build technology solutions for
            real-world problems across AI, financial technology, cloud
            analytics, and software development.
          </p>

          <div className="hero__buttons hero-animate-5">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              View My Work
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="btn btn-outline"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            >
              Let's Connect
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        {/* RIGHT — Developer illustration */}
        <div className="hero__right hero-animate-img" aria-label="Developer illustration">
          <div className="hero__circle-wrap">
            {/* Outer decorative orbit */}
            <div className="hero__orbit orbit-rotate" aria-hidden="true" />
            {/* Rotating ring */}
            <div className="hero__ring-outer rotate-ring" aria-hidden="true" />
            <div className="hero__ring-inner rotate-ring-reverse" aria-hidden="true" />
            {/* Image circle */}
            <div className="hero__circle pulse-glow">
              <img
                src="/developer.png"
                alt="Developer illustration — female developer working with futuristic computer"
                className="hero__img"
              />
            </div>
            {/* Tiny dots decoration */}
            <div className="hero__dot-accent hero__dot-accent--1" aria-hidden="true" />
            <div className="hero__dot-accent hero__dot-accent--2" aria-hidden="true" />
            <div className="hero__dot-accent hero__dot-accent--3" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        className="hero__scroll-btn scroll-bounce"
        onClick={scrollToAbout}
        aria-label="Scroll to About section"
      >
        <ChevronDown size={20} />
      </button>
    </section>
  );
}
