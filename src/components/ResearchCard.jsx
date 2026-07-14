import React, { useRef } from 'react';
import { ExternalLink, TrendingUp, Cloud } from 'lucide-react';
import './ResearchCard.css';

function StockVisual() {
  return (
    <div className="research-visual research-visual--stock" aria-hidden="true">
      <svg viewBox="0 0 200 80" className="stock-svg" preserveAspectRatio="none">
        <defs>
          <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(168,85,247,0.4)" />
            <stop offset="100%" stopColor="rgba(168,85,247,0)" />
          </linearGradient>
        </defs>
        {/* Area fill */}
        <path
          d="M0,60 L20,50 L40,55 L60,30 L80,40 L100,20 L120,35 L140,15 L160,25 L180,10 L200,18 L200,80 L0,80 Z"
          fill="url(#stockGrad)"
        />
        {/* Line */}
        <path
          d="M0,60 L20,50 L40,55 L60,30 L80,40 L100,20 L120,35 L140,15 L160,25 L180,10 L200,18"
          fill="none"
          stroke="var(--purple-primary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line"
        />
        {/* Candle sticks */}
        {[20,40,60,80,100,120,140,160,180].map((x, i) => {
          const y = [50,55,30,40,20,35,15,25,10][i];
          return (
            <g key={x}>
              <line x1={x} y1={y - 5} x2={x} y2={y + 5} stroke="rgba(168,85,247,0.3)" strokeWidth="1" />
            </g>
          );
        })}
      </svg>
      <div className="research-visual__glow research-visual__glow--purple" />
    </div>
  );
}

function CloudVisual() {
  return (
    <div className="research-visual research-visual--cloud" aria-hidden="true">
      <svg viewBox="0 0 200 80" className="cloud-svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="cloudGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(59,130,246,0.5)" />
            <stop offset="100%" stopColor="rgba(6,182,212,0.5)" />
          </linearGradient>
        </defs>
        {/* Network nodes */}
        {[
          [100, 40], [60, 60], [140, 60], [30, 25], [170, 25],
          [80, 20], [120, 20],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="5" fill="url(#cloudGrad)" opacity="0.9" />
        ))}
        {/* Edges */}
        {[
          [100,40,60,60], [100,40,140,60], [100,40,80,20],
          [100,40,120,20],[60,60,30,25],[140,60,170,25],
          [80,20,30,25],[120,20,170,25],
        ].map(([x1,y1,x2,y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke="url(#cloudGrad)" strokeWidth="1" opacity="0.5" />
        ))}
        {/* Cloud shape */}
        <path
          d="M70,55 Q60,70 80,70 L120,70 Q140,70 130,55 Q145,55 145,42 Q145,30 130,30 Q125,20 110,22 Q100,12 88,20 Q72,18 70,32 Q58,32 58,42 Q58,55 70,55 Z"
          fill="none"
          stroke="rgba(59,130,246,0.25)"
          strokeWidth="1.5"
        />
      </svg>
      <div className="research-visual__glow research-visual__glow--blue" />
    </div>
  );
}

export default function ResearchCard({ research }) {
  const { id, title, status, statusType, description, tags, link, linkLabel, visual } = research;

  return (
    <article className={`research-card research-card--${id}`} tabIndex={0} aria-label={`Research ${id}: ${title}`}>
      {/* Visual */}
      {visual === 'stock' ? <StockVisual /> : <CloudVisual />}

      {/* Content */}
      <div className="research-card__body">
        <div className="research-card__meta">
          <span className="research-card__number" aria-hidden="true">{id}</span>
          <span className={`research-card__status ${statusType === 'ieee' ? 'research-card__status--ieee' : ''}`}>
            {status}
          </span>
        </div>

        <h3 className="research-card__title">{title}</h3>
        <p className="research-card__desc">{description}</p>

        <div className="research-card__tags">
          {tags.map((tag) => (
            <span key={tag} className="tag tag-purple">{tag}</span>
          ))}
        </div>

        <a href={link} target="_blank" rel="noopener noreferrer" className="research-card__link btn btn-purple-outline" aria-label={`${linkLabel} for ${title}`}>
          {linkLabel}
          <ExternalLink size={14} />
        </a>
      </div>
    </article>
  );
}
