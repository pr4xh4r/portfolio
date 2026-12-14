import React from 'react';

const FOCUS_PILLARS = [
  {
    step: '01',
    title: 'Solve real problems',
    detail:
      'Most projects start from something annoying I ran into myself, then turn into open-source tools.',
  },
  {
    step: '02',
    title: 'Robots & Automation',
    detail:
      'Building physical AI hardware, autonomous systems, and fast software automations that work offline.',
  },
  {
    step: '03',
    title: 'Curiosity first',
    detail:
      'Drawn to how things actually run underneath, from microcontroller firmware to rockets, space, and the universe.',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          About
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* 2-Column Editorial About Sheet */}
      <div className="cred-card rounded-none p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Story */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] leading-snug">
              Hi, I&apos;m Prakhar Sharma — curious about how everything works.
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              When I run into a problem, I don&apos;t just copy how someone else patched it. I apply first-principles thinking — breaking things down to the basics until I see what&apos;s actually going on — and then build a solution that works.
            </p>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Outside hardware and code, I spend a lot of time reading and thinking about rockets, spaceflight, and how the universe works. To me, it is all the same curiosity: understand the physics, respect the constraints, and build things that genuinely help people.
            </p>
          </div>

          {/* Right Column: Core Mindset Pillars */}
          <div className="lg:col-span-5 border border-[var(--border-subtle)] bg-[var(--bg-page)]/40 p-5 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
              How I Think
            </div>
            <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {FOCUS_PILLARS.map((item) => (
                <div key={item.step} className="py-3 space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-[var(--accent)] font-semibold">{item.step}</span>
                    <span className="font-semibold text-[var(--text-heading)]">{item.title}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed pl-6">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
