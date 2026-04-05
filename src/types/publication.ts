export interface Publication {
  id: string;
  slug: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  image: string;
  doi?: string;
  code?: string;
  abstract?: string;
  tags: string[];
}
