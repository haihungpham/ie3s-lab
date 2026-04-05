export interface Project {
  id: string;
  title: string;
  lead: string;
  category: string;
  summary: string;
  description: string;
  slug: string;
  status: "Active" | "Completed" | "Industry Pilot" | "Ongoing";
  year: number;
  tags: string[];
  image: string;
  partners: string[];
}
