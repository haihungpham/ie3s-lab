import { ContentItem } from './content';

export interface Project extends ContentItem {
  title: string;
  shortTitle: string;
  status: string;
  year: string;
  activeSince: string;
  duration: string;
  trl: number;
  category: string;
  tags: string[];
  summary: string;
  technicalNarrative: string;
  heroImage: string;
  coverImage: string;
  lead: {
    name: string;
    role: string;
  };
  team: {
    name: string;
    role: string;
    avatar: string;
  }[];
  problem: string;
  solution?: string;
  challengeLabels?: { text: string; color: string }[];
  solutionNodes?: string[];
  objectives: string[];
  methodology: string[];
  outputs: {
    label: string;
    status: 'done' | 'ongoing' | 'planned';
  }[];
  partners: string[];
  links: {
    dataset: string;
    publication: string;
    demo: string;
    github: string;
    projectPage?: string;
  };
  gallery: string[];
  featured: boolean;
  funding?: string;
  metadata?: {
    researchAreaIds?: string[];
    techStack?: string[];
  };
}

