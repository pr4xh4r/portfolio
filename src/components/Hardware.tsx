import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { BuildCatalogCard } from './BuildCatalogCard';

interface HardwareProps {
  onSelectBuild: (id: string) => void;
}

export const Hardware: React.FC<HardwareProps> = ({ onSelectBuild }) => {
  const { hardware } = PORTFOLIO_DATA;

  return (
    <section id="hardware" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          Hardware
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Build x Style 2x2 Hardware Catalog Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {hardware.map((item) => (
          <BuildCatalogCard
            key={item.id}
            id={item.id}
            title={item.title}
            cardMeta={item.cardMeta}
            status={item.status}
            tagline={item.tagline}
            description={item.description}
            cardCommand={item.cardCommand}
            externalUrl={item.logUrl || undefined}
            actionLabel={item.actionLabel}
            onOpenDetails={onSelectBuild}
          />
        ))}
      </div>
    </section>
  );
};
