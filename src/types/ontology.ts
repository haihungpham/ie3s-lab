export interface Relationship {
  subject: string;
  predicate: "leads" | "worksOn" | "belongsTo" | "mentions" | "collaboratesWith" | "authors";
  object: string;
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: string;
}
