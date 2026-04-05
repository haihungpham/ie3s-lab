import fs from 'fs/promises';
import path from 'path';
import { Person } from '../types/person';
import { Project } from '../types/project';
import { NewsItem } from '../types/news';
import { SiteConfig } from '../types/site';
import { Relationship, ResearchArea } from '../types/ontology';
import { Publication } from '../types/publication';
import { Partner } from '../types/partner';

const CONTENT_PATH = path.join(process.cwd(), 'src/content');

async function readJson<T>(filename: string): Promise<T> {
  const filePath = path.join(CONTENT_PATH, filename);
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return [] as any;
  }
}

export async function getSiteConfig(): Promise<SiteConfig> {
  return readJson<SiteConfig>('site.json');
}

export async function getPeople(): Promise<Person[]> {
  return readJson<Person[]>('people.json');
}

export async function getProjects(): Promise<Project[]> {
  return readJson<Project[]>('projects.json');
}

export async function getNews(): Promise<NewsItem[]> {
  return readJson<NewsItem[]>('news.json');
}

export async function getResearchAreas(): Promise<ResearchArea[]> {
  return readJson<ResearchArea[]>('research-areas.json');
}

export async function getOntology(): Promise<Relationship[]> {
  return readJson<Relationship[]>('ontology.json');
}

export async function getPublications(): Promise<Publication[]> {
  return readJson<Publication[]>('publications.json');
}

export async function getPartners(): Promise<Partner[]> {
  return readJson<Partner[]>('partners.json');
}

// Ontology Resolvers

export async function getRelatedEntities(id: string, predicate?: string) {
  const ontology = await getOntology();
  const related = ontology.filter(rel => 
    (rel.subject === id || rel.object === id) && 
    (!predicate || rel.predicate === predicate)
  );
  
  const relatedIds = related.map(rel => rel.subject === id ? rel.object : rel.subject);
  return Array.from(new Set(relatedIds));
}

export async function getPeopleForProject(projectId: string): Promise<Person[]> {
  const people = await getPeople();
  const relatedIds = await getRelatedEntities(projectId);
  return people.filter(p => relatedIds.includes(p.id));
}

export async function getProjectsForPerson(personId: string): Promise<Project[]> {
  const projects = await getProjects();
  const relatedIds = await getRelatedEntities(personId);
  return projects.filter(p => relatedIds.includes(p.id));
}

export async function getNewsForProject(projectId: string): Promise<NewsItem[]> {
  const news = await getNews();
  const relatedIds = await getRelatedEntities(projectId, 'mentions');
  return news.filter(n => relatedIds.includes(n.id));
}
