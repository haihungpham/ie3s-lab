export interface Project {
  id: string;
  slug: string;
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
  outputs: (string | {
    label: string;
    status: 'done' | 'ongoing' | 'planned';
  })[];
  partners: string[];
  links: {
    dataset: string;
    publication: string;
    demo: string;
    github: string;
  };
  gallery: string[];
  featured: boolean;
  order: number;
  metadata?: {
    funding?: string;
    researchAreaIds?: string[];
    techStack?: string[];
  };
}

