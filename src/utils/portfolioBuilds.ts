import type {
  BuildSpec,
  HardwareItem,
  InstallCommand,
  PipelineStep,
  Project,
  SimpleDocsView,
  UsageExample,
} from '../data/portfolioData';

export interface PortfolioBuild {
  id: string;
  section: 'hardware' | 'software';
  sectionLabel: 'Hardware' | 'Software';
  sectionAnchor: 'hardware' | 'projects';
  title: string;
  tagline: string;
  badge: string;
  status: string;
  description: string;
  tags: string[];
  externalUrl?: string;
  actionLabel: string;
  specs: BuildSpec[];
  highlights: string[];
  pipelineTitle: string;
  pipelineSubtitle: string;
  pipelineSteps: PipelineStep[];
  quickCommand?: string;
  installCommands?: InstallCommand[];
  usageExamples?: UsageExample[];
  simple: SimpleDocsView;
}

export function projectToBuild(project: Project): PortfolioBuild {
  return {
    id: project.id,
    section: 'software',
    sectionLabel: 'Software',
    sectionAnchor: 'projects',
    title: project.title,
    tagline: project.tagline,
    badge: project.categoryLabel,
    status: project.status,
    description: project.longDescription || project.description,
    tags: project.tags,
    externalUrl: project.github,
    actionLabel: project.actionLabel,
    specs: project.specs,
    highlights: project.highlights,
    pipelineTitle: project.pipelineTitle,
    pipelineSubtitle: project.pipelineSubtitle,
    pipelineSteps: project.pipelineSteps,
    quickCommand: project.quickCommand,
    installCommands: project.installCommands,
    usageExamples: project.usageExamples,
    simple: project.simple,
  };
}

export function hardwareToBuild(item: HardwareItem): PortfolioBuild {
  return {
    id: item.id,
    section: 'hardware',
    sectionLabel: 'Hardware',
    sectionAnchor: 'hardware',
    title: item.title,
    tagline: item.tagline,
    badge: item.category,
    status: item.status,
    description: item.longDescription || item.description,
    tags: item.tags,
    externalUrl: item.logUrl,
    actionLabel: item.actionLabel,
    specs: item.specs,
    highlights: item.highlights,
    pipelineTitle: item.pipelineTitle,
    pipelineSubtitle: item.pipelineSubtitle,
    pipelineSteps: item.pipelineSteps,
    simple: item.simple,
  };
}
