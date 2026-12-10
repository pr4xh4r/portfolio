import React from 'react';
import { ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { ProjectLogo } from './ProjectLogos';
import { withBasePath } from '../utils/assetUrl';

export interface BuildCatalogCardProps {
  id: string;
  title: string;
  cardMeta: string;
  status: string;
  tagline: string;
  description: string;
  cardCommand: string;
  externalUrl?: string;
  actionLabel: string;
  onOpenDetails: (id: string) => void;
}

export const BuildCatalogCard: React.FC<BuildCatalogCardProps> = ({
  id,
  title,
  cardMeta,
  status,
  tagline,
  description,
  cardCommand,
  externalUrl,
  actionLabel,
  onOpenDetails,
}) => {
  const detailHref = withBasePath(`/x/${id}`);

  return (
    <article
      onClick={() => onOpenDetails(id)}
      className="group cred-card cred-card-hover rounded-none p-5 sm:p-6 flex flex-col justify-between gap-6 cursor-pointer"
    >
      <div className="space-y-4">
        {/* Header: Icon + Name + Quiet Mono Spec + Plain Status */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-none overflow-hidden bg-white dark:bg-black border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
              <ProjectLogo id={id} className="w-full h-full" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text-heading)] truncate">
                {title}
              </h3>
              <p className="font-mono text-[11px] text-[var(--text-dim)] truncate">
                {cardMeta}
              </p>
            </div>
          </div>

          <span className="font-mono text-[11px] text-[var(--accent)] font-medium shrink-0">
            {status}
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[var(--text-heading)]">
            {tagline}
          </p>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>
      </div>

      {/* Clean Footer Strip */}
      <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 text-xs">
        <code className="font-mono text-[11px] text-[var(--text-muted)] truncate">
          {cardCommand}
        </code>

        <div className="flex items-center gap-3 shrink-0">
          {externalUrl ? (
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-heading)] transition-colors"
            >
              <span>{actionLabel}</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-dim)]">
              <Lock className="w-3 h-3" />
              <span>Private</span>
            </span>
          )}
          <a
            href={detailHref}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onOpenDetails(id);
            }}
            className="inline-flex items-center gap-1 font-semibold text-[var(--text-heading)] group-hover:text-[var(--accent)] transition-colors"
          >
            <span>Specs</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
