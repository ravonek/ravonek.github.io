export type ProjectCategory =
  | 'Robotics'
  | 'AI / Machine Learning'
  | 'Computer Vision'
  | 'Embedded Systems'
  | 'Automation';

export type StatusTone = 'emerald' | 'amber' | 'sky' | 'slate';

export interface ProjectMediaImage {
  src: string;
  alt: string;
  caption: string;
  tag: 'Simulation' | 'Hardware' | 'Evaluation' | 'Architecture' | 'CAD' | 'RViz / Nav2';
}

export interface ProjectVideoAsset {
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  badge: string;
  sizeNote: string;
  evidenceNote: string;
}

export interface ExternalDemoLink {
  label: string;
  url: string;
  note: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  scope: string;
  tone?: StatusTone;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'sensor' | 'compute' | 'control' | 'actuator' | 'safety';
}

export interface ArchitectureFlow {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface ImplementationStage {
  title: string;
  status: string;
  tone: StatusTone;
  details: string[];
}

export interface KeyRepositoryFile {
  path: string;
  purpose: string;
}

export interface ProjectComparisonRow {
  metric: string;
  baseline: string;
  experiment: string;
  note?: string;
}

export interface Project {
  slug: string;
  priority: number;
  featuredHero?: boolean;
  title: string;
  subtitle: string;
  shortDescription: string;
  categories: ProjectCategory[];
  statusLabel: string;
  statusTone: StatusTone;
  ownershipBadge: string;
  repoName: string;
  repoUrl: string;
  defaultBranch: string;
  primaryLanguage: string;
  academicContext?: string;

  // Card preview
  cardImage?: string;
  cardImageAlt: string;
  cardImageTag: string;
  cardAnimatedPreview?: string;
  useDiagramCardCover?: boolean;

  // Main tags & quick specs
  technologies: string[];
  quickSpecs: Array<{ label: string; value: string }>;

  // 10 Detailed Case Study Sections
  overview: string[];
  engineeringProblem: string[];
  techGroups: Array<{ group: string; items: string[] }>;

  architectureSummary: string;
  architectureDiagramId:
    | 'lexium-agro'
    | 'ugv-rover'
    | 'quadruped-spider'
    | 'traffic-sign-detection'
    | 'bmo-voice-assistant'
    | 'ultrasonic-servo';
  architectureInterfaces?: Array<{ name: string; type: string; role: string }>;

  implementationStages: ImplementationStage[];

  gallery: ProjectMediaImage[];
  videos?: ProjectVideoAsset[];
  externalDemos?: ExternalDemoLink[];

  resultsSummary: string;
  metrics: ProjectMetric[];
  comparisonTable?: {
    title: string;
    headers: [string, string, string, string];
    rows: ProjectComparisonRow[];
  };
  evidenceBoundaryNote: string;

  contributionType: 'Individual Project' | 'Collaborative Team Project';
  teamMembers?: string[];
  supervisor?: string;
  myContribution: string[];

  limitations: string[];
  quickStartCommands: string[];
  keyFiles: KeyRepositoryFile[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: 'code' | 'bot' | 'box' | 'brain' | 'cpu';
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  kind: 'Education' | 'Experience';
  organization: string;
  role: string;
  meta: string;
  summary: string;
  highlights: string[];
}

export interface AdditionalRepo {
  name: string;
  url: string;
  language: string;
  tag: string;
  description: string;
}

export interface ShowcaseMediaItem {
  id: string;
  projectSlug: string;
  projectTitle: string;
  group: 'Lexium Agro' | 'UGV Rover' | 'Quadruped Spider';
  kind: 'image' | 'video';
  title: string;
  caption: string;
  tag: string;
  src: string;
  poster?: string;
  sizeNote?: string;
  evidenceNote?: string;
}
