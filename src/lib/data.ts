import fs from 'fs/promises';
import fsSync from 'fs';
import path from 'path';
import matter from 'gray-matter';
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
  const newsDir = path.join(CONTENT_PATH, 'news');
  let files: string[] = [];
  try {
    files = await fs.readdir(newsDir);
  } catch (error) {
    // If directory doesn't exist yet
    return [];
  }
  
  const mdxFiles = files.filter(f => f.endsWith('.mdx'));
  const newsItems: NewsItem[] = [];

  for (const file of mdxFiles) {
    const filePath = path.join(newsDir, file);
    const fileContent = await fs.readFile(filePath, 'utf8');
    const { data, content } = matter(fileContent);
    if (data.draft) continue;
    
    newsItems.push({
      id: data.id,
      title: data.title,
      summary: data.summary,
      date: data.date,
      slug: file.replace(/\.mdx$/, ''),
      image: data.image,
      authorId: data.authorId,
      category: data.category,
      tags: data.tags || [],
      approach_image: data.approach_image,
      results_image: data.results_image,
      content: content.trim()
    });
  }

  return newsItems.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getResearchAreas(): Promise<ResearchArea[]> {
  return readJson<ResearchArea[]>('research-areas.json');
}

export async function getOntology(): Promise<Relationship[]> {
  const data = await readJson<{ graph: Relationship[] }>('ontology.json');
  return data.graph || [];
}

export async function getPublications(): Promise<Publication[]> {
  const publications = await readJson<Publication[]>('publications.json');
  return publications.filter(p => !p.draft);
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
