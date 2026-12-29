export interface Publication {
  id: string;
  /** Drafts stay in the content files but are not shown on the site. */
  draft?: boolean;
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
