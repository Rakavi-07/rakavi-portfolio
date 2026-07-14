import React from 'react';
import { Mail, GitBranch, Link, Download, Send, ArrowUpRight } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useFadeUp } from '../hooks/useAnimations';
import './Contact.css';

const CONTACTS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'rrakavi25@gmail.com',
    href: 'mailto:rrakavi25@gmail.com',
    color: '#A855F7',
  },
  {
    icon: Link,
    label: 'LinkedIn',
    value: 'linkedin.com/in/rakavir07',
    href: 'https://www.linkedin.com/in/rakavir07',
    color: '#3B82F6',
  },
  {
    icon: GitBranch,
    label: 'GitHub',
    value: 'github.com/Rakavi-07',
    href: 'https://github.com/Rakavi-07',
    color: '#06B6D4',
  },
];

export default function Contact() {
  const ref = useFadeUp();

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" ref={ref}>
      {/* Decorative top gradient */}
      <div className="contact__glow" aria-hidden="true" />

      <div className="container contact__inner">
        {/* Left */}
        <div className="fade-up contact__left">
          <SectionTitle
            label="Get In Touch"
            title="Let's"
            highlight="Connect"
            align="left"
          />
          <p className="contact__tagline">
            Have an idea, research problem, or interesting project?<br />
            I'd love to hear from you.
          </p>

          <div className="contact__items">
            {CONTACTS.map(({ icon: Icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__item"
                style={{ '--contact-color': color }}
                aria-label={`${label}: ${value}`}
              >
                <span className="contact__item-icon">
                  <Icon size={18} />
                </span>
                <div className="contact__item-text">
                  <span className="contact__item-label">{label}</span>
                  <span className="contact__item-value">{value}</span>
                </div>
                <ArrowUpRight size={14} className="contact__item-arrow" />
              </a>
            ))}
          </div>

          <a
            href="/Rakavi_Resume.pdf"
            className="btn btn-primary contact__resume"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume"
          >
            <Download size={15} />
            View Resume
          </a>
        </div>

        {/* Right — decorative */}
        <div className="fade-up delay-3 contact__right" aria-hidden="true">
          <div className="contact__illustration">
            {/* Paper plane decoration */}
            <div className="contact__plane float-y">
              <Send size={60} strokeWidth={1} className="contact__plane-icon" />
            </div>
            {/* Connecting dots */}
            <div className="contact__dot-grid">
              {Array.from({ length: 25 }, (_, i) => (
                <div key={i} className="contact__grid-dot" style={{ opacity: Math.random() * 0.5 + 0.1 }} />
              ))}
            </div>
            {/* Envelope hint */}
            <div className="contact__envelope">
              <Mail size={40} strokeWidth={1} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="contact__footer">
        <div className="container">
          <p className="contact__copy">© 2026 R Rakavi. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}
