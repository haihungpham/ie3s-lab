export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  slug: string;
  image: string;
  tags: string[];
  category?: string;
  authorId?: string;
  approach_image?: string;
  results_image?: string;
}
