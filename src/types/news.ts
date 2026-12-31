import { ContentItem } from './content';

export interface NewsItem extends ContentItem {
  title: string;
  summary: string;
  /** The full story, as Markdown */
  body: string;
  date: string;
  image: string;
  tags: string[];
  category?: string;
  /** File name of a person */
  author?: string;
  /** File names of projects */
  projects?: string[];
}
