import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  const technologies = [
    'TypeScript / JavaScript',
    'Python',
    'Go (Golang)',
    'React & Next.js',
    'Rust & Systems',
    'Gemini API & AI Agents',
    'PostgreSQL & Redis',
    'Docker & Linux',
  ];

  return (
    <section id="about" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] flex items-baseline gap-3 whitespace-nowrap">
          <span className="text-[var(--accent)] font-mono text-sm sm:text-base font-semibold">01</span>
          <span>About</span>
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Two-Column About Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Column: Concise Bio */}
        <div className="md:col-span-7 dev-card rounded-[3px] p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] leading-snug">
              Engineer, builder, and founder of <span className="text-[var(--accent)]">Build x</span>.
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              I&apos;m {profile.name} — a full-stack &amp; systems developer based in India building fast web software, AI-native workflows, and connected hardware. I care about clean architecture, low-latency tooling, and shipping things that work reliably in the real world.
            </p>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              Through Build x, I collaborate with engineers and hardware builders turning ambitious software and robotics ideas into working systems.
            </p>
          </div>

          <div className="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-dim)]">
            <span>{profile.location}</span>
            <span className="font-mono text-[var(--accent)]">@{profile.handle}</span>
          </div>
        </div>

        {/* Right Column: Core Stack */}
        <div className="md:col-span-5 dev-card rounded-[3px] p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between text-xs text-[var(--accent)] uppercase tracking-wider font-semibold">
            <span>Core Stack</span>
            <span className="text-[var(--text-dim)] text-[11px] font-normal">Daily Tools</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 text-xs sm:text-sm">
            {technologies.map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2.5 px-3 py-2 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-muted)] text-[var(--text-body)] hover:border-[var(--accent)] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span className="truncate">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
