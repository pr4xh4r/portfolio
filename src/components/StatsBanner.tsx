import React from 'react';
import { Plus } from 'lucide-react';
import { Tilt3D } from './Tilt3D';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ProjectLogo } from './ProjectLogos';
import { PixelBorder } from './PixelBorder';
import { sound } from '../utils/audio';
import { assetUrl } from '../utils/assetUrl';

interface ArchCardItem {
  id: string;
  main: string;
  suffix: string;
  label: string;
  sub: string;
  image?: string;
  alt?: string;
  preserveColor?: boolean;
  targetSection?: string;
  projectLogos?: { id: string; title: string }[];
}

export const StatsBanner: React.FC = () => {
  const hardwareLogos = PORTFOLIO_DATA.hardware.slice(0, 4).map((item) => ({
    id: item.id,
    title: item.title,
  }));

  const softwareLogos = PORTFOLIO_DATA.projects.slice(0, 4).map((item) => ({
    id: item.id,
    title: item.title,
  }));

  const scrollToSection = (sectionId: string) => {
    sound.playWarp();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const arches: ArchCardItem[] = [
    {
      id: 'arch-hardware',
      projectLogos: hardwareLogos,
      targetSection: 'hardware',
      main: '50',
      suffix: '+',
      label: 'Hardware Builds',
      sub: 'Hardware, Robots & IoT',
    },
    {
      id: 'arch-software',
      projectLogos: softwareLogos,
      targetSection: 'projects',
      main: '30',
      suffix: '+',
      label: 'Software Builds',
      sub: 'AI, SaaS & Bots',
    },
    {
      id: 'arch-experience',
      image: '/logos/four-years.png',
      alt: '4+ years building hands-on icon',
      preserveColor: true,
      main: '4+',
      suffix: ' Yrs',
      label: 'Building Hands-On',
      sub: '2023 - Present',
    },
    {
      id: 'arch-buildx',
      image: '/logos/buildx.svg',
      alt: 'Build X official logo',
      preserveColor: true,
      main: 'Build',
      suffix: ' X',
      label: 'Founder',
      sub: 'Building x that helps',
    },
  ];

  return (
    <section aria-label="Core pillars" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {arches.map((arch) => (
          <Tilt3D
            key={arch.id}
            maxTilt={6}
            scale={1.02}
            className="rounded-none max-w-[300px] sm:max-w-none w-full mx-auto aspect-square"
          >
            <div
              className="group relative h-full w-full flex flex-col items-center justify-center text-center py-6 px-5 bg-[var(--bg-surface-alpha)] border border-[var(--border-subtle)] hover:border-[var(--accent-border)] rounded-none transition-colors duration-300 shadow-[var(--shadow-card)]"
            >
              {/* Single-pixel series animation fitted evenly between outer & inner border lines */}
              <PixelBorder rings={1} step={5} pixelSize={3} />

              {/* Inner square hairline framing the content */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10px] border border-[var(--border-muted)] rounded-none"
              />

              {/* Single-line overlapping project logos + '+' button, or emblem */}
              <div className="relative z-10 h-20 w-full flex items-center justify-center mb-3 px-1">
                {arch.projectLogos ? (
                  <div className="flex items-center justify-center -space-x-2.5">
                    {arch.projectLogos.map((proj, idx) => (
                      <div
                        key={proj.id}
                        title={proj.title}
                        aria-label={proj.title}
                        style={{ zIndex: idx + 1 }}
                        className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-none overflow-hidden bg-[var(--bg-elevated)] border border-[var(--border-subtle)] ring-2 ring-[var(--bg-surface)] group-hover:border-[var(--accent-border)] hover:-translate-y-1 hover:z-20 transition-all duration-200 flex items-center justify-center shadow-sm"
                      >
                        <ProjectLogo id={proj.id} className="w-full h-full" />
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={() => arch.targetSection && scrollToSection(arch.targetSection)}
                      title={`View ${arch.label.toLowerCase()}`}
                      aria-label={`View ${arch.label.toLowerCase()}`}
                      style={{ zIndex: arch.projectLogos.length + 1 }}
                      className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-none bg-[var(--bg-elevated)] hover:bg-[var(--accent-fill)] border border-[var(--accent-border)] ring-2 ring-[var(--bg-surface)] text-[var(--accent)] hover:text-[var(--accent-contrast)] flex items-center justify-center hover:-translate-y-1 hover:z-20 transition-all duration-200 cursor-pointer shadow-sm"
                    >
                      <Plus className="w-4 h-4" strokeWidth={2.5} />
                    </button>
                  </div>
                ) : (
                  <img
                    src={arch.image ? assetUrl(arch.image) : undefined}
                    alt={arch.alt}
                    loading="lazy"
                    className={`max-h-full max-w-full w-auto object-contain ${
                      arch.preserveColor ? 'h-16 opacity-95' : 'invert dark:invert-0 opacity-75'
                    } group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 select-none`}
                  />
                )}
              </div>

              {/* Crisp, readable headline metric */}
              <div className="relative z-10 text-3xl sm:text-[34px] font-sans font-extrabold tracking-tight tabular-nums text-[var(--text-heading)] leading-none">
                <span>{arch.main}</span>
                {arch.suffix && <span className="text-[var(--accent)]">{arch.suffix}</span>}
              </div>

              <div className="relative z-10 text-xs sm:text-[13px] font-semibold tracking-wide text-[var(--text-heading)]/90 mt-2.5">
                {arch.label}
              </div>

              <div className="relative z-10 text-[11px] text-[var(--text-dim)] mt-1 leading-snug">
                {arch.sub}
              </div>
            </div>
          </Tilt3D>
        ))}
      </div>
    </section>
  );
};
