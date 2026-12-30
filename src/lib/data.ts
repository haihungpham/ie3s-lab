import fs from 'fs/promises';
import path from 'path';
import { ContentItem } from '../types/content';
import { Course } from '../types/course';
import { NewsItem } from '../types/news';
import { PageTexts } from '../types/pages';
import { Partner } from '../types/partner';
import { Person } from '../types/person';
import { Position } from '../types/position';
import { Project } from '../types/project';
import { Publication } from '../types/publication';
import { SiteConfig } from '../types/site';

/* Everything on the website that can be edited lies in src/content, one file per item.
   The website admin writes these files; src/server/schema.mjs says what they may hold. */
const CONTENT_PATH = path.join(process.cwd(), 'src/content');

async function readItem<T>(name: string): Promise<T> {
  return JSON.parse(await fs.readFile(path.join(CONTENT_PATH, `${name}.json`), 'utf8'));
}

/** All items of a folder that are shown on the website, in their order. */
async function readFolder<T extends ContentItem>(folder: string): Promise<T[]> {
  let names: string[] = [];
  try {
    names = await fs.readdir(path.join(CONTENT_PATH, folder));
  } catch {
    // The folder goes when its last item is deleted
    return [];
  }
  const files = names.filter((name) => name.endsWith('.json')).map((name) => name.slice(0, -5)).sort();
  const items = await Promise.all(files.map(async (file) => {
    const data = await readItem<T>(`${folder}/${file}`);
    return { ...data, id: data.id ?? file, slug: data.slug ?? file, file };
  }));
  return items.filter((item) => item.show !== false).sort((a, b) => (a.order ?? 1000) - (b.order ?? 1000));
}

export const getSiteConfig = () => readItem<SiteConfig>('website/site');
export const getPageTexts = () => readItem<PageTexts>('website/pages');
export const getPeople = () => readFolder<Person>('people');
export const getProjects = () => readFolder<Project>('projects');
export const getPublications = () => readFolder<Publication>('publications');
export const getPartners = () => readFolder<Partner>('partners');
export const getCourses = () => readFolder<Course>('courses');
export const getPositions = () => readFolder<Position>('positions');

export async function getNews(): Promise<NewsItem[]> {
  const news = await readFolder<NewsItem>('news');
  return news.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getProjectsForPerson(person: Person): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => person.projects?.includes(project.file));
}
