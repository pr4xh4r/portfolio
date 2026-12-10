import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { BuildCatalogCard } from './BuildCatalogCard';

interface ProjectsProps {
  onSelectBuild: (id: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectBuild }) => {
  const { projects } = PORTFOLIO_DATA;

  return (
    <section id="projects" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          Software
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Build x Style 2x2 Software Catalog Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project) => (
          <BuildCatalogCard
            key={project.id}
            id={project.id}
            title={project.title}
            cardMeta={project.cardMeta}
            status={project.status}
            tagline={project.tagline}
            description={project.description}
            cardCommand={project.cardCommand}
            externalUrl={project.github}
            actionLabel={project.actionLabel}
            onOpenDetails={onSelectBuild}
          />
        ))}
      </div>
    </section>
  );
};
