import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Tilt3D } from './Tilt3D';

export const StatsBanner: React.FC = () => {
  const { telemetry } = PORTFOLIO_DATA;

  const arches = [
    {
      id: 'arch-ai-robot',
      image: '/colosseum_02_crypto_ai_robot.png',
      alt: 'AI, robotics, and cryptographic systems etching',
      main: '25',
      suffix: '+',
      label: 'FRONTIER SYSTEMS',
      sub: telemetry.codeUnitsCrafted,
    },
    {
      id: 'arch-iss',
      image: '/colosseum_05_iss_satellite.png',
      alt: 'International Space Station and telemetry satellite etching',
      main: '99.9',
      suffix: '%',
      label: 'ORBITAL UPTIME',
      sub: telemetry.latency,
    },
    {
      id: 'arch-earth',
      image: '/colosseum_04_earth.png',
      alt: 'Planet Earth from orbit etching',
      main: '100',
      suffix: 'K+',
      label: 'AI & PROTOCOL CODE',
      sub: 'On-Chain & Agents',
    },
    {
      id: 'arch-rocket',
      image: '/colosseum_03_rocket.png',
      alt: 'Orbital rocket ascent etching',
      main: '4',
      suffix: '+',
      label: 'YEARS LAUNCHING',
      sub: 'AI, Systems & Stack',
    },
  ];

  return (
    <section aria-label="Key milestones" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {arches.map((arch) => (
          <Tilt3D
            key={arch.id}
            maxTilt={6}
            scale={1.02}
            className="rounded-t-[160px] rounded-b-[2px]"
          >
            <div
              className="group relative h-full flex flex-col items-center justify-end text-center pt-12 pb-8 px-5 bg-[var(--bg-surface-alpha)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] rounded-t-[160px] rounded-b-[2px] transition-colors duration-300 shadow-[var(--shadow-card)]"
            >
              {/* Inner concentric arch hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2.5 border border-[var(--border-muted)] rounded-t-[150px] rounded-b-[1px]"
              />

              {/* Architectural keystone square at top apex */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] group-hover:border-[var(--accent)] transition-colors"
              />

              {/* Clean floating Colosseum-style etched emblem */}
              <div className="relative z-10 h-28 w-full flex items-center justify-center mb-4 px-2">
                <img
                  src={arch.image}
                  alt={arch.alt}
                  loading="lazy"
                  className="max-h-full max-w-full w-auto object-contain invert dark:invert-0 opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 select-none"
                />
              </div>

              {/* Big metric with Build X Green suffix */}
              <div className="relative z-10 text-3xl sm:text-4xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] leading-none">
                <span>{arch.main}</span>
                <span className="text-[var(--accent)]">{arch.suffix}</span>
              </div>

              <div className="relative z-10 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] mt-3 font-semibold">
                {arch.label}
              </div>

              <div className="relative z-10 text-xs text-[var(--text-dim)] mt-1">
                {arch.sub}
              </div>
            </div>
          </Tilt3D>
        ))}
      </div>
    </section>
  );
};
