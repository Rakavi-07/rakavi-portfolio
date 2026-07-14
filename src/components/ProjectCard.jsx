import React from 'react';
import { ExternalLink } from 'lucide-react';
import './ProjectCard.css';

function InsurancePreview() {
  return (
    <div className="project-preview project-preview--insurance" aria-hidden="true">
      <div className="preview-topbar">
        <div className="preview-dot" /><div className="preview-dot" /><div className="preview-dot" />
      </div>
      <div className="preview-content">
        <div className="preview-sidebar">
          {['Dashboard','Claims','Analytics','Settings'].map(l => (
            <div key={l} className="preview-sidebar-item">{l}</div>
          ))}
        </div>
        <div className="preview-main">
          <div className="preview-stat-row">
            {['Active Policies','Pending Claims','Payout Rate'].map((s, i) => (
              <div key={s} className="preview-stat">
                <span className="preview-stat-val" style={{color: ['#A855F7','#06B6D4','#3B82F6'][i]}}>
                  {['1,284','42','94.2%'][i]}
                </span>
                <span className="preview-stat-label">{s}</span>
              </div>
            ))}
          </div>
          <div className="preview-chart-area">
            <svg viewBox="0 0 120 50" className="preview-svg">
              <polyline points="0,40 20,30 40,35 60,15 80,22 100,10 120,18"
                fill="none" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
              <polyline points="0,45 20,38 40,42 60,28 80,35 100,20 120,30"
                fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function EcommercePreview() {
  return (
    <div className="project-preview project-preview--ecommerce" aria-hidden="true">
      <div className="preview-topbar">
        <div className="preview-dot" /><div className="preview-dot" /><div className="preview-dot" />
        <div className="preview-searchbar" />
      </div>
      <div className="preview-content preview-content--ecom">
        <div className="preview-banner">
          <span className="preview-banner-text">Fresh Deals Today</span>
          <div className="preview-banner-btn" />
        </div>
        <div className="preview-product-grid">
          {[
            {c:'#A855F7',n:'Tomatoes'},{c:'#06B6D4',n:'Spinach'},
            {c:'#3B82F6',n:'Avocado'},{c:'#7C3AED',n:'Berries'},
          ].map(p => (
            <div key={p.n} className="preview-product">
              <div className="preview-product-img" style={{background:`${p.c}22`, borderColor:`${p.c}44`}}>
                <div style={{width:20,height:20,borderRadius:'50%',background:p.c,opacity:0.7}} />
              </div>
              <span className="preview-product-name">{p.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FinancePreview() {
  return (
    <div className="project-preview project-preview--finance" aria-hidden="true">
      <div className="preview-topbar">
        <div className="preview-dot" /><div className="preview-dot" /><div className="preview-dot" />
      </div>
      <div className="preview-content preview-content--finance">
        <div className="preview-pie-area">
          <svg viewBox="0 0 80 80" className="preview-pie-svg">
            <circle cx="40" cy="40" r="30" fill="none" stroke="#A855F7" strokeWidth="10"
              strokeDasharray="75 125" strokeDashoffset="0" />
            <circle cx="40" cy="40" r="30" fill="none" stroke="#3B82F6" strokeWidth="10"
              strokeDasharray="45 155" strokeDashoffset="-75" />
            <circle cx="40" cy="40" r="30" fill="none" stroke="#06B6D4" strokeWidth="10"
              strokeDasharray="30 170" strokeDashoffset="-120" />
            <circle cx="40" cy="40" r="18" fill="var(--bg-card)" />
          </svg>
        </div>
        <div className="preview-finance-bars">
          {[
            {l:'Food',v:65,c:'#A855F7'},{l:'Travel',v:45,c:'#3B82F6'},
            {l:'Bills',v:80,c:'#06B6D4'},{l:'Other',v:30,c:'#7C3AED'},
          ].map(b => (
            <div key={b.l} className="preview-bar-row">
              <span className="preview-bar-label">{b.l}</span>
              <div className="preview-bar-track">
                <div className="preview-bar-fill" style={{width:`${b.v}%`, background:b.c}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PreviewMap = {
  insurance: InsurancePreview,
  ecommerce: EcommercePreview,
  finance: FinancePreview,
};

export default function ProjectCard({ project }) {
  const { title, description, tech, link, visual } = project;
  const Preview = PreviewMap[visual] || (() => <div className="project-preview" />);

  return (
    <article className="project-card" tabIndex={0} aria-label={`Project: ${title}`}>
      <div className="project-card__preview-wrap">
        <Preview />
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__desc">{description}</p>
        <div className="project-card__tech">
          {tech.map((t) => (
            <span key={t} className="tag tag-blue">{t}</span>
          ))}
        </div>

      </div>
    </article>
  );
}
