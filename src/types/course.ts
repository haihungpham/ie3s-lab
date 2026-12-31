import { ContentItem } from './content';

export interface Course extends ContentItem {
  title: string;
  level: string;
  instructor: string;
  description: string;
  semester: string;
  image?: string;
  outcomes: string[];
  syllabusUrl?: string;
}
