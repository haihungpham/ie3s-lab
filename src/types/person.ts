export interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  email?: string;
  cover_image: string;
  category: string;
  affiliation?: string;
  join_date: string;
  status: string;
  slug: string;
  scholar_url?: string;
  expertise?: string[];
  education?: string;
  collaborator_type?: string;
  participatedProjects?: string[];
}
