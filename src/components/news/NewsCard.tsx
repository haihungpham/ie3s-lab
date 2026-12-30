import Link from 'next/link';
import { NewsItem } from '@/types/news';
import { Person } from '@/types/person';
import { Picture, Text } from '@/components/ui/Editable';
import { formatDate } from './formatDate';

export default function NewsCard({ item, author }: { item: NewsItem; author?: Person }) {
  return (
    <Link href={`/news/${item.slug}`} className="group block">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle">
        <Picture at={`news/${item.file}/image`} src={item.image} sizes="(max-width: 768px) 100vw, 400px" />
      </div>
      <p className="mt-4 text-meta text-text-muted">
        <span className="font-medium text-accent-dark">{item.category || 'General'}</span>, {formatDate(item.date)}
      </p>
      <h2 className="mt-1 text-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline"><Text at={`news/${item.file}/title`}>{item.title}</Text></h2>
      <p className="mt-2 line-clamp-3 text-small text-text-muted"><Text at={`news/${item.file}/summary`}>{item.summary}</Text></p>
      {author && <p className="mt-2 text-small text-text-muted">{author.name}</p>}
    </Link>
  );
}
