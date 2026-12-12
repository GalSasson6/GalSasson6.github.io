export type ProjectCategory = string;

export type FrameStyle = 'browser' | 'phone' | 'hardware' | 'wide';

export type ProjectStatus = 'live' | 'playable' | 'prototype' | 'hardware' | 'archived';

export type ProjectVisibility = 'public' | 'private' | 'local';

export interface ProjectScreenshot {
  src: string;
  caption?: string;
  frame?: FrameStyle;
  type?: 'image' | 'video';
  poster?: string;
}

export interface ProjectInteractive {
  type: 'iframe' | 'sandbox';
  url: string;
  aspectRatio?: string;
  controlsHint?: string;
  launchLabel?: string;
  defaultExpanded?: boolean;
}

export interface ProjectMention {
  label: string;
  url: string;
}

export interface ProjectLinks {
  repo?: string;
  live?: string;
  video?: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  categories?: ProjectCategory[];
  order?: number;
  hidden?: boolean;
  showInGraph?: boolean;
  featured?: boolean;
  status?: ProjectStatus;
  visibility?: ProjectVisibility;
  year?: string;
  accent?: string;
  tech: string[];
  highlights?: string[];
  thumbnail?: string;
  thumbnailFit?: 'cover' | 'contain';
  previewVideo?: string;
  screenshots?: ProjectScreenshot[];
  interactive?: ProjectInteractive;
  links?: ProjectLinks;
  mentions?: ProjectMention[];
  oledText?: string;
}

export interface CategoryConfig {
  id: 'all' | ProjectCategory;
  label: string;
  shortCode: string;
}

export interface PortfolioProfile {
  handle: string;
  name: string;
  role: string;
  bio: string;
  githubUrl: string;
  linkedinUrl?: string;
  email?: string;
  location?: string;
  statusText?: string;
}

export interface PortfolioData {
  profile: PortfolioProfile;
  categories: CategoryConfig[];
  projects: ProjectItem[];
}
