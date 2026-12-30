import { ContentItem } from './content';

export interface Publication extends ContentItem {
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
