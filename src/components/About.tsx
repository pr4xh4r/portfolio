import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-left">
      {/* Section Header */}
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-2xl sm:text-3xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] whitespace-nowrap">
          About
        </h2>
        <div className="h-[1px] bg-[var(--border-subtle)] flex-grow max-w-md"></div>
      </div>

      {/* Single Clean Bio Card */}
      <div className="dev-card rounded-none p-6 sm:p-8 space-y-4">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--text-heading)] leading-snug">
          Physical AI developer and founder of <span className="text-[var(--accent)]">Build X</span>.
        </h3>
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          I&apos;m {profile.name} — based in India, building robots and small-compute systems that run locally without needing the cloud, alongside full-stack web, mobile, and CLI software. My hardware projects combine cameras, offline LLMs, ultrasonic sensors, and motor control on Raspberry Pi and Arduino.
        </p>
        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          Through Build X, I share open-source builds—including a crop-spraying rover, an offline teaching robot, a line-following Pi car, and a camera-plus-ultrasonic parking bench—along with software tools like agyp, Filo, CryptoCompanion, and Wagr.
        </p>

        <div className="pt-4 border-t border-[var(--border-muted)] flex items-center justify-between text-xs text-[var(--text-dim)]">
          <span>{profile.location}</span>
          <span className="font-mono text-[var(--accent)]">@{profile.handle}</span>
        </div>
      </div>
    </section>
  );
};
