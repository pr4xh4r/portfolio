import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

export const Experience: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState(0);

  const activeExp = experience[activeTab] || experience[0];

  return (
    <section id="experience" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">02</span>
          <span>Experience</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Directory Tabs + Detail Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left Column: Organization Tabs */}
        <div className="md:col-span-4 dev-card rounded-[3px] p-2 flex md:flex-col gap-1 overflow-x-auto">
          {experience.map((exp, idx) => (
            <button
              key={exp.id}
              onClick={() => {
                sound.playBlip(680, 0.03);
                setActiveTab(idx);
              }}
              className={`px-3 py-2.5 text-left text-xs whitespace-nowrap rounded-[3px] transition-colors flex items-center justify-between gap-2 cursor-pointer border-l-2 ${
                activeTab === idx
                  ? 'border-[var(--accent)] bg-[var(--accent-fill)] text-[var(--accent-contrast)] font-semibold'
                  : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-hover)]'
              }`}
            >
              <span className="flex items-center gap-2 min-w-0">
                {exp.logo && (
                  <img
                    src={exp.logo}
                    alt=""
                    className="w-3.5 h-3.5 object-contain shrink-0"
                  />
                )}
                <span className="truncate">{exp.organization}</span>
              </span>
              {exp.isFounder && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-[2px] font-medium shrink-0 ${
                    activeTab === idx
                      ? 'bg-black/20 text-[var(--accent-contrast)]'
                      : 'bg-[var(--bg-pill)] text-[var(--accent)] border border-[var(--accent-border)]'
                  }`}
                >
                  Founder
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Right Column: Role Detail */}
        <div className="md:col-span-8 dev-card rounded-[3px] p-6 space-y-5">
          <div className="flex items-start gap-4 pb-4 border-b border-[var(--border-muted)]">
            {activeExp.logo && (
              <div className="w-11 h-11 rounded-[3px] bg-black border border-[var(--accent-border)] p-2 flex items-center justify-center shrink-0 mt-0.5">
                <img src={activeExp.logo} alt={activeExp.organization} className="w-full h-full object-contain" />
              </div>
            )}
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] flex items-center gap-2 flex-wrap">
                <span>{activeExp.role}</span>
                <span className="text-[var(--accent)]">@ {activeExp.organization}</span>
              </h3>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-dim)]">
                <span className="font-mono">{activeExp.period}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" />
                  {activeExp.location}
                </span>
                {activeExp.isFounder && (
                  <span className="text-[11px] px-2 py-0.5 rounded-[2px] border border-[var(--accent-border)] bg-[var(--bg-pill)] text-[var(--accent)] font-medium">
                    Flagship Venture
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-3">
            {activeExp.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-[var(--text-body)] leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border-muted)]">
            {activeExp.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-0.5 bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)] rounded-[2px]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
