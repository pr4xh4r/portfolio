import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Link2, Mail } from 'lucide-react';
import { PORTFOLIO_DATA, type InstallCommand } from '../data/portfolioData';
import { ProjectLogo } from '../components/ProjectLogos';
import { withBasePath } from '../utils/assetUrl';
import type { PortfolioBuild } from '../utils/portfolioBuilds';

interface BuildDetailPageProps {
  build: PortfolioBuild;
  nextBuild: PortfolioBuild | null;
  onNavigate: (target: string) => void;
}

type DetailViewMode = 'simple' | 'technical';

function detectDefaultOsIndex(commands?: InstallCommand[]): number {
  if (!commands || commands.length === 0 || typeof navigator === 'undefined') return 0;
  const ua = navigator.userAgent.toLowerCase();
  const target = ua.includes('win') ? 'Windows' : ua.includes('mac') ? 'macOS' : 'Linux';
  const idx = commands.findIndex((c) => c.os === target);
  return idx >= 0 ? idx : 0;
}

export const BuildDetailPage: React.FC<BuildDetailPageProps> = ({
  build,
  nextBuild,
  onNavigate,
}) => {
  const [viewMode, setViewMode] = useState<DetailViewMode>('simple');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedUsage, setCopiedUsage] = useState<string | null>(null);
  const [activeOsIdx, setActiveOsIdx] = useState(() =>
    detectDefaultOsIndex(build.installCommands)
  );

  const isSimple = viewMode === 'simple';
  const installOptions = build.installCommands;
  const activeInstall =
    installOptions && installOptions.length > 0
      ? installOptions[Math.min(activeOsIdx, installOptions.length - 1)]
      : null;
  const displayedCommand = activeInstall?.command ?? build.quickCommand;

  const activeSpecs = isSimple ? build.simple.specs : build.specs;
  const activeDescription = isSimple ? build.simple.description : build.description;
  const activeTagline = isSimple ? build.simple.tagline : build.tagline;
  const activeBullets = isSimple ? build.simple.benefits : build.highlights;
  const activeBulletHeading = isSimple ? 'What it does for you' : 'Design & Behavior';
  const activePanelTitle = isSimple ? build.simple.stepsTitle : build.pipelineTitle;
  const activePanelSubtitle = isSimple ? build.simple.stepsSubtitle : build.pipelineSubtitle;
  const activeSteps = isSimple ? build.simple.steps : build.pipelineSteps;

  const handleCopyCommand = () => {
    if (!displayedCommand) return;
    navigator.clipboard.writeText(displayedCommand);
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1800);
  };

  const handleCopyShareUrl = () => {
    const url =
      typeof window !== 'undefined' ? window.location.href : withBasePath(`/x/${build.id}`);
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  };

  const handleCopyUsage = (cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedUsage(cmd);
    window.setTimeout(() => setCopiedUsage(null), 1500);
  };

  const requestMailto = `mailto:${PORTFOLIO_DATA.profile.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry: ${build.title}`
  )}`;

  return (
    <div className="relative max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 space-y-8 sm:space-y-10 text-left">
      {/* Top Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-mono">
          <a
            href={withBasePath(`/#${build.sectionAnchor}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/#${build.sectionAnchor}`);
            }}
            className="inline-flex items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--text-heading)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{build.sectionLabel}</span>
          </a>
          <span aria-hidden="true" className="text-[var(--text-dim)]">
            /
          </span>
          <span className="text-[var(--text-heading)] font-medium">{build.id}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        >
          {copiedUrl ? (
            <Check className="w-3 h-3 text-[var(--accent)]" />
          ) : (
            <Link2 className="w-3 h-3" />
          )}
          <span>{copiedUrl ? 'Link copied' : 'Copy link'}</span>
        </button>
      </nav>

      {/* Editorial Product Header */}
      <header className="pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
            <ProjectLogo id={build.id} className="w-full h-full" />
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-dim)]">
              <span>{build.badge}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--accent)] font-medium">{build.status}</span>
              <span aria-hidden="true">·</span>
              <span>@{PORTFOLIO_DATA.profile.handle}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-heading)]">
              {build.title}
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              {activeTagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {build.externalUrl ? (
            <a
              href={build.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold"
            >
              <span>{build.actionLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          ) : (
            <a
              href={requestMailto}
              className="cred-tactile-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-none text-xs sm:text-sm font-bold"
            >
              <Mail className="w-4 h-4" />
              <span>{build.actionLabel}</span>
            </a>
          )}
        </div>
      </header>

      {/* Simple vs Technical Switch Tab Bar */}
      <div className="border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Explanation level" className="flex items-center gap-6">
          <button
            type="button"
            role="tab"
            aria-selected={isSimple}
            onClick={() => setViewMode('simple')}
            className={`pb-3 -mb-px text-xs sm:text-sm transition-colors cursor-pointer ${
              isSimple
                ? 'border-b-2 border-[var(--accent)] text-[var(--text-heading)] font-semibold'
                : 'text-[var(--text-dim)] hover:text-[var(--text-heading)]'
            }`}
          >
            Simple
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isSimple}
            onClick={() => setViewMode('technical')}
            className={`pb-3 -mb-px text-xs sm:text-sm transition-colors cursor-pointer ${
              !isSimple
                ? 'border-b-2 border-[var(--accent)] text-[var(--text-heading)] font-semibold'
                : 'text-[var(--text-dim)] hover:text-[var(--text-heading)]'
            }`}
          >
            Technical
          </button>
        </div>

        <span className="pb-3 font-mono text-[11px] text-[var(--text-dim)] hidden sm:inline">
          {isSimple
            ? 'Plain-English overview'
            : build.section === 'hardware'
              ? 'Hardware specs & pipeline'
              : 'Architecture specs & commands'}
        </span>
      </div>

      {/* Hairline Key-Value Spec Strip */}
      <section
        aria-label={isSimple ? 'Quick facts' : 'Technical specifications'}
        className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 sm:divide-x divide-[var(--border-subtle)]"
      >
        {activeSpecs.map((spec) => (
          <div key={spec.label} className="p-4 space-y-1">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
              {spec.label}
            </div>
            <div className="text-xs sm:text-sm font-medium text-[var(--text-heading)]">
              {spec.value}
            </div>
          </div>
        ))}
      </section>

      {/* Main 2-Column Editorial Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Summary, Key Points, Install / Hints */}
        <div className="lg:col-span-7 space-y-8">
          <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
            {activeDescription}
          </p>

          <div className="space-y-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
              {activeBulletHeading}
            </h2>
            <ol className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {activeBullets.map((item, idx) => (
                <li key={item} className="py-3 flex items-baseline gap-4 text-xs sm:text-sm">
                  <span className="font-mono text-[11px] text-[var(--text-dim)] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-[var(--text-muted)] leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Install block (shown in Technical always, and in Simple for CLI tools) */}
          {displayedCommand && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                  {isSimple ? 'Quick Setup (Paste in Terminal)' : 'Install'}
                </h2>
                {installOptions && installOptions.length > 0 && (
                  <div
                    role="tablist"
                    aria-label="Operating system"
                    className="flex items-center gap-4 border-b border-[var(--border-subtle)]"
                  >
                    {installOptions.map((item, idx) => {
                      const isActive = idx === Math.min(activeOsIdx, installOptions.length - 1);
                      return (
                        <button
                          key={item.os}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => {
                            setActiveOsIdx(idx);
                            setCopiedCmd(false);
                          }}
                          className={`pb-1.5 -mb-px font-mono text-xs transition-colors cursor-pointer ${
                            isActive
                              ? 'border-b-2 border-[var(--accent)] text-[var(--text-heading)] font-semibold'
                              : 'text-[var(--text-dim)] hover:text-[var(--text-heading)]'
                          }`}
                        >
                          {item.os}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="rounded-none bg-[var(--spotlight-bg)] text-[var(--spotlight-text)] border border-[var(--spotlight-border)] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <code className="font-mono text-xs leading-relaxed text-[var(--spotlight-text)] whitespace-pre-wrap break-words select-all">
                    <span className="text-[var(--spotlight-accent)] select-none mr-2">$</span>
                    {displayedCommand}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyCommand}
                    aria-label="Copy install command"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2 py-1 border border-[var(--spotlight-border)] text-[var(--spotlight-muted)] hover:text-[var(--spotlight-text)] transition-colors cursor-pointer shrink-0"
                  >
                    {copiedCmd ? (
                      <Check className="w-3.5 h-3.5 text-[var(--spotlight-accent)]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                {!isSimple && activeInstall?.note && (
                  <p className="font-mono text-[11px] text-[var(--spotlight-muted)] leading-relaxed border-t border-[var(--spotlight-border)] pt-2.5">
                    {activeInstall.note}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Friendly action hint for non-CLI builds in Simple view */}
          {isSimple && !displayedCommand && build.simple.ctaHint && (
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {build.simple.ctaHint}
              </p>
              {build.externalUrl ? (
                <a
                  href={build.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors shrink-0"
                >
                  <span>Open {build.actionLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href={requestMailto}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors shrink-0"
                >
                  <span>Email pr4xh4r</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Common Commands (Technical view when present) */}
          {!isSimple && build.usageExamples && build.usageExamples.length > 0 && (
            <div className="space-y-3">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                Common Commands
              </h2>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)]">
                {build.usageExamples.map((ex) => (
                  <div
                    key={ex.cmd}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-4 text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                      <code className="font-mono font-semibold text-[var(--text-heading)] shrink-0">
                        {ex.cmd}
                      </code>
                      <span className="text-[var(--text-muted)]">{ex.desc}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyUsage(ex.cmd)}
                      aria-label={`Copy ${ex.cmd}`}
                      className="font-mono text-[10px] text-[var(--text-dim)] hover:text-[var(--text-heading)] cursor-pointer shrink-0"
                    >
                      {copiedUsage === ex.cmd ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: How it works (Simple) vs Technical Pipeline / Stack */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-dim)]">
                {activePanelTitle}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">{activePanelSubtitle}</p>
            </div>

            <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
              {activeSteps.map((s) => (
                <div key={s.step} className="py-3.5 space-y-1">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-[var(--accent)] font-semibold">{s.step}</span>
                    <span className="font-semibold text-[var(--text-heading)]">{s.title}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed pl-6">
                    {s.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {!isSimple && (
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)] shrink-0">
                Stack
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)] text-right">
                {build.tags.join(' · ')}
              </span>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom Sibling Switcher */}
      {nextBuild && (
        <div className="pt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-[var(--text-dim)]">
            Next in {build.sectionLabel}
          </span>
          <a
            href={withBasePath(`/x/${nextBuild.id}`)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/x/${nextBuild.id}`);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-heading)] hover:text-[var(--accent)] transition-colors"
          >
            <span>{nextBuild.title}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </div>
  );
};
