import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Tilt3D } from './Tilt3D';

export const Hardware: React.FC = () => {
  const { hardware } = PORTFOLIO_DATA;

  return (
    <section id="hardware" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">04</span>
          <span>Hardware</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Hardware 3-Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {hardware.map((item, idx) => (
          <Tilt3D
            key={item.id}
            maxTilt={5}
            scale={1.015}
            className="rounded-[3px] h-full"
          >
            <div className="group h-full flex flex-col justify-between dev-card rounded-[3px] overflow-hidden transition-colors">
              <div>
                <div className="px-3.5 py-2 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-dim)]">
                  <span className="font-mono text-[var(--accent)] font-semibold">0{idx + 1}</span>
                  <span>{item.category}</span>
                </div>

                {/* Image banner on top */}
                <div className="w-full aspect-[4/3] overflow-hidden bg-black border-b border-[var(--border-muted)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Text content */}
                <div className="p-5 space-y-2.5">
                  <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom link */}
              <div className="px-5 pb-5 pt-3 border-t border-[var(--border-muted)]">
                <a
                  href={item.logUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:text-[var(--text-heading)] transition-colors"
                >
                  <span>View project notes</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </Tilt3D>
        ))}
      </div>
    </section>
  );
};
