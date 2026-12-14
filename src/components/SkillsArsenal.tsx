import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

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
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          Skills
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Category Filter Tabs (swipeable single-row strip on mobile, wrapped grid on tablet/desktop) */}
      <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-visible gap-2 mb-8 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-[var(--border-muted)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          onClick={() => handleSectorChange('ALL')}
          className={`shrink-0 px-3.5 py-2 sm:py-1.5 text-xs font-medium rounded-none border transition-colors cursor-pointer ${
            selectedSector === 'ALL'
              ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] border-[var(--accent-border)] font-semibold'
              : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-heading)]'
          }`}
        >
          All
        </button>
        {skillCategories.map((cat) => (
          <button
            key={cat.sector}
            onClick={() => handleSectorChange(cat.sector)}
            className={`shrink-0 px-3.5 py-2 sm:py-1.5 text-xs font-medium rounded-none border transition-colors cursor-pointer whitespace-nowrap ${
              selectedSector === cat.sector
                ? 'bg-[var(--accent-fill)] text-[var(--accent-contrast)] border-[var(--accent-border)] font-semibold'
                : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-heading)]'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Clean Skills-Only Groups */}
      <div className="space-y-8">
        {filteredCategories.map((cat) => (
          <div key={cat.sector} className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-[var(--text-heading)] tracking-tight flex items-center gap-2">
              <span className="font-mono text-xs text-[var(--accent)]">{cat.sector}</span>
              <span>{cat.title}</span>
            </h3>

            <div className="flex flex-wrap gap-2 sm:gap-2.5">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="dev-card px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-none flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
