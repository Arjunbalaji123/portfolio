export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'engineering'
  | 'achievements'
  | 'education'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  shortcut: string;
}

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  previewType: 'dashboard' | 'marketplace' | 'museum';
  image: string;
  shortDescription: string;
  bullets: [string, string];
  technologies: string[];
  year: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  implementedFeatures: string[];
  githubUrl?: string;
  liveUrl?: string;
  repositoryNote: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    context: string;
  }[];
}

export interface EngineeringPillar {
  id: string;
  title: string;
  tag: string;
  summary: string;
  application: string;
  concepts: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  highlight: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  scoreLabel: string;
  period: string;
  summary: string;
}
