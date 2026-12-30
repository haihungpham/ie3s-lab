import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  getNews, 
  getPeople,
  getProjects
} from "@/lib/data";
import { MDXRemote } from 'next-mdx-remote/rsc';
import { formatDate } from '@/components/news/formatDate';
import { Picture, Text } from '@/components/ui/Editable';
import ProjectCard from '@/components/projects/ProjectCard';

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/* eslint-disable @typescript-eslint/no-explicit-any */
const mdxComponents = {
  h3: ({ children }: any) => (
    <h2 id={typeof children === 'string' ? slugify(children) : undefined} className="mb-4 mt-12 text-h2">{children}</h2>
  ),
  p: ({ children }: any) => <p className="mb-5">{children}</p>,
  ul: ({ children }: any) => <ul className="mb-6 list-disc space-y-3 pl-5 marker:text-accent">{children}</ul>,
  li: ({ children }: any) => <li className="pl-1">{children}</li>,
  strong: ({ children }: any) => <strong className="font-semibold text-brand">{children}</strong>,
  HighlightBox: ({ title, children }: any) => (
    <div className="my-10 rounded-md bg-accent-muted p-6 sm:p-8">
      <p className="mb-4 text-h3 font-semibold text-brand">{title}</p>
      <ul className="list-disc space-y-3 pl-5 marker:text-accent-dark">{children}</ul>
    </div>
  ),
  HighlightItem: ({ children }: any) => <li className="pl-1 [&>p]:mb-0">{children}</li>,
  Figure: ({ src, alt, label }: any) => (
    <figure className="my-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-md border border-border-subtle">
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" />
      </div>
      <figcaption className="mt-3 text-small text-text-muted">{label}</figcaption>
    </figure>
  ),
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export async function generateStaticParams() {
  return (await getNews()).map(({ slug }) => ({ slug }));
}

export default async function NewsDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = await getNews();
  const item = news.find(n => n.slug === slug);

  if (!item) {
    notFound();
  }

  const people = await getPeople();
  const author = people.find(p => p.file === item.author);
  const allProjects = await getProjects();
  const relatedProjects = allProjects.filter(p => item.projects?.includes(p.file));

  const tags = item.tags ?? [];

  // Extract headers for Navigation Menu
  const headers = item.body
    .split('\n')
    .filter(line => line.startsWith('### '))
    .map(line => {
      const text = line.replace('### ', '').trim();
      return { text, id: slugify(text) };
    });

  return (
    <article>
      <header className="bg-surface-subtle">
        <div className="container-page py-10 md:py-14">
          <Link href="/news" className="text-link text-small">All news</Link>
          <h1 className="mt-6 max-w-[24ch] text-h1"><Text at={`news/${item.file}/title`}>{item.title}</Text></h1>
          <p className="mt-5 max-w-[62ch] text-lead text-text-muted"><Text at={`news/${item.file}/summary`}>{item.summary}</Text></p>
          <p className="mt-6 text-small text-text-muted">
            <span className="font-medium text-accent-dark">{item.category || 'Research'}</span>, {formatDate(item.date)}
          </p>
        </div>
      </header>

      <div className="container-page grid gap-x-16 gap-y-12 py-10 md:py-14 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="group relative mb-10 aspect-[21/9] overflow-hidden rounded-md bg-surface-subtle">
            <Picture at={`news/${item.file}/image`} src={item.image} sizes="(max-width: 1024px) 100vw, 800px" priority />
          </div>
          <div key={item.file} data-e={`news/${item.file}/body`} className="max-w-[70ch]">
            <MDXRemote source={item.body} components={mdxComponents} />
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-24">
            {headers.length > 0 && (
              <nav aria-label="In this article" className="hidden lg:block">
                <h2 className="text-h3">In this article</h2>
                <ul className="mt-3 border-l border-border-subtle">
                  {headers.map(h => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-small hover:border-accent hover:text-brand">
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {author && (
              <section>
                <h2 className="text-h3">Lead researcher</h2>
                <div className="group mt-3 flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-md bg-surface-subtle">
                    <Picture at={`people/${author.file}/cover_image`} src={author.cover_image} sizes="56px" />
                  </div>
                  <div>
                    <p className="font-semibold leading-snug text-brand"><Text at={`people/${author.file}/name`}>{author.name}</Text></p>
                    <p className="text-meta text-text-muted"><Text at={`people/${author.file}/role`}>{author.role}</Text></p>
                  </div>
                </div>
              </section>
            )}

            {tags.length > 0 && (
              <section>
                <h2 className="text-h3">Topics</h2>
                <p className="mt-2 text-small text-text-muted">{tags.join(', ')}</p>
              </section>
            )}
          </div>
        </aside>
      </div>

      {relatedProjects.length > 0 && (
        <section className="section bg-surface-subtle">
          <div className="container-page">
            <h2 className="text-h2">Related projects</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {relatedProjects.map(project => <ProjectCard key={project.id} project={project} />)}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
