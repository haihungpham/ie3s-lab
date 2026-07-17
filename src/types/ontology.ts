export interface Relationship {
  subject: string;
  subjectType?: string;
  predicate: string;
  object: string;
  objectType?: string;
  context?: string;
}

export interface ResearchArea {
  id: string;
  title: string;
  description: string;
  icon: string;
}
