import { ContentItem } from './content';

export interface Person extends ContentItem {
  name: string;
  role: string;
  bio: string;
  email?: string;
  cover_image: string;
  category: string;
  affiliation?: string;
  join_date: string;
  status: string;
  scholar_url?: string;
  expertise?: string[];
  education?: string;
  collaborator_type?: string;
  /** File names of projects */
  projects?: string[];
  department?: string;
  office?: string;
  phone?: string;
  experience?: { period: string; role: string; place: string }[];
  participatedProjects?: string[];
}
