export interface Person {
  id: string;
  name: string;
  role: string;
  bio: string;
  email: string;
  cover_image: string;
  category: "Leadership" | "Researchers" | "Students" | "Alumni" | "Collaborators";
  affiliation?: string;
  join_date: string;
  status: "Active" | "Alumni" | "On Leave";
  slug: string;
}
