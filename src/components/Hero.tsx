import React from 'react';
import { Mail, ArrowDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { sound } from '../utils/audio';

interface HeroProps {
  onWarpTo: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onWarpTo }) => {
  const { profile } = PORTFOLIO_DATA;

  const handleSayHi = () => {
    sound.playSuccess();
    window.location.href = `mailto:${profile.email}`;
  };

  return (
    <section id="hero" className="relative w-full min-h-[88vh] flex flex-col justify-center overflow-hidden pt-20 pb-10">
      {/* 3-Column Hero: Left Thesis & Identity | Center Big Image | Right Master Plan & CTAs */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-[1520px] w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.76fr_minmax(480px,680px)_0.84fr] gap-6 xl:gap-8 items-center">
          {/* Left Side: Identity & First-Principles Hook */}
          <div className="hero-enter-left flex flex-col items-center lg:items-end text-center lg:text-right space-y-5 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[11px] font-medium tracking-wide text-[var(--text-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--status-green)] animate-pulse" />
              <span>Intelligence × Hardware</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-pixel-head font-bold tracking-tight text-[var(--text-heading)] leading-[1.05]">
              hi, <span className="text-[var(--accent)] inline-block">pr4xh4r</span> here.
              <span className="text-[var(--accent)] ml-1 animate-terminal-blink">█</span>
            </h1>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--accent-border)] text-[var(--accent)] text-xs sm:text-sm font-semibold">
              <img src="/buildx_logo.png" alt="Build X" className="w-4 h-4 object-contain" />
              <span>Founder at Build x</span>
            </div>

            <p className="text-sm text-[var(--text-dim)] max-w-xs leading-relaxed">
              &ldquo;Software shouldn&apos;t stay trapped on screens — it should perceive, reason, and move matter.&rdquo;
            </p>
          </div>

          {/* Center: Big Transparent Hero Portrait */}
          <div className="hero-enter-center flex justify-center items-center order-1 lg:order-2">
            <img
              src="/hero_avatar.png"
              alt={profile.name}
              className="w-[340px] sm:w-[520px] lg:w-full max-w-[680px] h-auto object-contain block select-none drop-shadow-[0_18px_36px_rgba(0,0,0,0.35)]"
            />
          </div>

          {/* Right Side: Master Plan 3-Pillar Stack & CTAs */}
          <div className="hero-enter-right flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 order-3 lg:order-3">
            <div className="dev-card rounded-[3px] p-4 sm:p-5 max-w-md w-full space-y-3.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--accent)] uppercase tracking-wider pb-2 border-b border-[var(--border-muted)]">
                <span>Master Plan</span>
                <span className="font-mono text-[10px] text-[var(--text-dim)]">3 Pillars</span>
              </div>
              <div className="space-y-2.5 text-xs sm:text-sm text-left">
                <div className="flex items-start gap-2.5 text-[var(--text-body)]">
                  <span className="font-mono text-[11px] text-[var(--accent)] font-bold shrink-0 mt-0.5">01</span>
                  <span>AI-Native Cognition — low-latency reasoning &amp; agentic loops</span>
                </div>
                <div className="flex items-start gap-2.5 text-[var(--text-body)]">
                  <span className="font-mono text-[11px] text-[var(--accent)] font-bold shrink-0 mt-0.5">02</span>
                  <span>Autonomous Hardware — robotics, edge telemetry &amp; physical AI</span>
                </div>
                <div className="flex items-start gap-2.5 text-[var(--text-body)]">
                  <span className="font-mono text-[11px] text-[var(--accent)] font-bold shrink-0 mt-0.5">03</span>
                  <span>Build X Collective — uniting builders who ship real systems</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                onClick={() => {
                  sound.playWarp();
                  onWarpTo('about');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[3px] bg-[var(--accent-fill)] hover:bg-[var(--accent-hover)] border border-[var(--accent-border)] text-[var(--accent-contrast)] text-xs sm:text-sm font-bold tracking-wide transition-all active:translate-y-0.5 cursor-pointer"
              >
                <span>About me</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={handleSayHi}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-[3px] border border-[var(--border-subtle)] hover:border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:text-[var(--accent)] text-xs sm:text-sm font-medium tracking-wide transition-all cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Say hello</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
