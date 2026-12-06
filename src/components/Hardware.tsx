import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Tilt3D } from './Tilt3D';
import { ProjectLogo } from './ProjectLogos';

export const Hardware: React.FC = () => {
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

      {/* Hardware 2x2 Text-First Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {hardware.map((item) => (
          <Tilt3D
            key={item.id}
            maxTilt={4}
            scale={1.01}
            className="rounded-none h-full"
          >
            <div className="group h-full flex flex-col justify-between dev-card rounded-none overflow-hidden transition-colors">
              <div>
                <div className="px-5 py-2.5 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-dim)]">
                  <span className="text-[var(--accent)] font-medium">{item.category}</span>
                </div>

                {/* Project Writeup & Stack */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-none overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-border)] flex items-center justify-center shrink-0 transition-colors">
                      <ProjectLogo id={item.id} className="w-full h-full" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] px-2 py-0.5 rounded-none bg-[var(--bg-elevated)] text-[var(--text-dim)] border border-[var(--border-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GitHub Repo Link */}
              <div className="px-5 pb-5 pt-3 border-t border-[var(--border-muted)] flex items-center justify-between">
                <a
                  href={item.logUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:text-[var(--text-heading)] transition-colors"
                >
                  <span>GitHub repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <span className="font-mono text-[10px] text-[var(--text-dim)] truncate max-w-[180px]">
                  {item.logUrl.replace('https://github.com/', '')}
                </span>
              </div>
            </div>
          </Tilt3D>
        ))}
      </div>
    </section>
  );
};
