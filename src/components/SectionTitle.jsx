import React from 'react';
import './SectionTitle.css';

export default function SectionTitle({ label, title, highlight, description, align = 'center' }) {
  return (
    <div className={`section-header ${align === 'left' ? 'section-header--left' : ''}`}>
      {label && <p className="section-label">{label}</p>}
      <h2 className="section-title">
        {title} {highlight && <span>{highlight}</span>}
      </h2>
      <div className="section-divider" />
      {description && <p className="section-desc">{description}</p>}
    </div>
  );
}
