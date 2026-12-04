import React, { useState } from 'react';
import { Folder, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';
import { GithubIcon } from './Icons';
import { Tilt3D } from './Tilt3D';

export const Projects: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [spotlightTab, setSpotlightTab] = useState<'overview' | 'architecture' | 'metrics'>('overview');

  const spotlightProject = projects[spotlightIndex] || projects[0];
  const spotlightName = spotlightProject.title.split(/[—/]/)[0].trim();

  return (
    <section id="projects" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">03</span>
          <span>Software</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Project Spotlight Card */}
      <div className="mb-10 relative rounded-[3px] overflow-hidden dev-card">
        <div className="px-4 py-2.5 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-dim)]">
          <span className="text-[var(--accent)] font-semibold">
            Spotlight · <span className="font-mono">{spotlightProject.year}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {(['overview', 'architecture', 'metrics'] as const).map((tab) => {
              const active = spotlightTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    sound.playBlip();
                    setSpotlightTab(tab);
                  }}
                  className={`px-2.5 py-1 rounded-[2px] border text-[11px] capitalize transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--accent)] font-semibold'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:border-[var(--border-muted)]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
            <span className="ml-2 hidden sm:inline font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[2px] border border-[var(--border-subtle)] text-[var(--text-muted)]">
              {spotlightProject.status}
            </span>
          </div>
        </div>

        {/* Subtle etched orbital Earth horizon banner */}
        <div className="relative py-10 sm:py-12 w-full overflow-hidden flex items-center justify-center border-b border-[var(--border-muted)]">
          <img
            src="/colosseum_04_earth.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-bottom invert dark:invert-0 opacity-[0.14] dark:opacity-[0.18] select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--bg-surface)_100%)] opacity-85"
          />

          {/* Centered Spotlight Title & Active Tab Content */}
          <div className="text-center z-10 px-6 max-w-2xl mx-auto space-y-3">
            <h3 className="text-2xl sm:text-4xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)]">
              {spotlightName}
            </h3>
            {spotlightTab === 'overview' && (
              <>
                <p className="text-sm text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
                  {spotlightProject.description}
                </p>
                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                  {spotlightProject.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2 py-0.5 rounded-[2px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </>
            )}
            {spotlightTab === 'architecture' && (
              <div className="text-left bg-[var(--bg-surface-alpha)] border border-[var(--border-subtle)] rounded-[3px] p-4 space-y-2.5">
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  {spotlightProject.longDescription}
                </p>
                {spotlightProject.highlights && spotlightProject.highlights.length > 0 && (
                  <ul className="space-y-1.5 pt-2 border-t border-[var(--border-muted)]">
                    {spotlightProject.highlights.map((item, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-[var(--text-muted)] flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            {spotlightTab === 'metrics' && (
              <div className="bg-[var(--bg-surface-alpha)] border border-[var(--border-subtle)] rounded-[3px] p-4 space-y-3">
                <div className="text-sm text-[var(--text-heading)] font-semibold">
                  Key metrics: <span className="text-[var(--accent)]">{spotlightProject.metrics}</span>
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {spotlightProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] rounded-[2px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div className="pt-2 flex justify-center items-center gap-2.5">
              <a
                href={spotlightProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] text-[var(--text-body)] inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                title="GitHub Repository"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Source</span>
              </a>
              {spotlightProject.demo && (
                <a
                  href={spotlightProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] hover:text-[var(--accent-contrast)] text-[var(--text-body)] inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                  title="Live Demo"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center items-center gap-2 py-3 bg-[var(--bg-elevated)]">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                sound.playBlip(750, 0.03);
                setSpotlightIndex(idx);
              }}
              aria-label={`Switch to ${p.title}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === spotlightIndex
                  ? 'w-6 bg-[var(--accent-fill)]'
                  : 'w-2 bg-[var(--border-subtle)] hover:bg-[var(--accent)]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* 3-Column Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <Tilt3D
            key={project.id}
            maxTilt={5}
            scale={1.015}
            className="rounded-[3px] h-full"
          >
            <div className="group h-full flex flex-col justify-between dev-card rounded-[3px] p-5 transition-colors">
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-muted)]">
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <Folder className="w-4 h-4 stroke-[1.75]" />
                    <span className="font-mono text-xs font-semibold">0{idx + 1}</span>
                  </div>

                  <div className="flex items-center gap-2 text-[var(--text-muted)]">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:text-[var(--accent)] transition-colors"
                        title="GitHub"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 hover:text-[var(--accent)] transition-colors"
                        title="External Link"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors mb-2 leading-snug">
                  {project.title.split(/[—/]/)[0].trim()}
                </h3>

                {/* Description */}
                <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-4">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack Footer */}
              <div className="pt-4 mt-4 border-t border-[var(--border-muted)] flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2 py-0.5 rounded-[2px] bg-[var(--bg-elevated)] text-[var(--text-dim)] border border-[var(--border-muted)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Tilt3D>
        ))}
      </div>
    </section>
  );
};
