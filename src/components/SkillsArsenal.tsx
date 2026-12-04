import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

const TIER_LABELS: Record<string, string> = {
  CORE: 'Core',
  ADVANCED: 'Advanced',
  FAMILIAR: 'Familiar',
};

export const SkillsArsenal: React.FC = () => {
  const { skills: skillCategories } = PORTFOLIO_DATA;
  const [selectedSector, setSelectedSector] = useState<string>('ALL');

  const filteredCategories = selectedSector === 'ALL'
    ? skillCategories
    : skillCategories.filter((cat) => cat.sector === selectedSector);

  const handleSectorChange = (sector: string) => {
    sound.playBlip(550, 0.04);
    setSelectedSector(sector);
  };

  return (
    <section id="skills" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">05</span>
          <span>Skills</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-[var(--border-muted)]">
        <button
          onClick={() => handleSectorChange('ALL')}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-[3px] border transition-colors cursor-pointer ${
            selectedSector === 'ALL'
              ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] border-[var(--accent-border)] font-semibold'
              : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-heading)]'
          }`}
        >
          All Skills
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.sector}
            onClick={() => handleSectorChange(cat.sector)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-[3px] border transition-colors cursor-pointer ${
              selectedSector === cat.sector
                ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] border-[var(--accent-border)] font-semibold'
                : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-heading)]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Categories Grid */}
      <div className="space-y-12">
        {filteredCategories.map((cat) => (
          <div key={cat.sector} className="space-y-4">
            {/* Category Banner */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs px-2 py-0.5 bg-[var(--bg-elevated)] text-[var(--accent)] border border-[var(--accent-border)] rounded-[2px] font-semibold">
                  {cat.sector}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-heading)] tracking-tight">
                  {cat.title}
                </h3>
              </div>
              <span className="text-xs text-[var(--text-dim)] hidden sm:inline">
                {cat.skills.length} tools
              </span>
            </div>

            <p className="text-sm text-[var(--text-muted)] max-w-2xl">
              {cat.description}
            </p>

            {/* Clean Capability Cards (no emoji spam or arbitrary % bars) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  onMouseEnter={() => sound.playBlip(750, 0.02)}
                  className="dev-card p-4 rounded-[3px] text-left group transition-all relative flex flex-col justify-between gap-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-bold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors text-sm sm:text-base">
                      {skill.name}
                    </h4>
                    <span className="font-mono text-[10px] px-2 py-0.5 border rounded-[2px] shrink-0 text-[var(--accent)] border-[var(--accent-border)] bg-[var(--bg-pill)] font-medium">
                      {TIER_LABELS[skill.tier] ?? skill.tier}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
