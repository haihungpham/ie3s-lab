import { ContentItem } from './content';

export interface Position extends ContentItem {
  title: string;
  type: string;
  deadline: string;
  summary: string;
  requirements: string[];
  image?: string;
}
