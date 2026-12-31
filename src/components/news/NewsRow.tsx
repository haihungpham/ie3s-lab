import Link from 'next/link';
import { NewsItem } from '@/types/news';
import { Person } from '@/types/person';
import { Text } from '@/components/ui/Editable';
import { formatDate } from './formatDate';

export default function NewsRow({ item, author }: { item: NewsItem; author?: Person }) {
  return (
    <Link href={`/news/${item.slug}`} className="group grid gap-x-8 gap-y-1 py-6 md:grid-cols-[9rem_1fr_11rem]">
      <p className="text-small text-text-muted md:pt-0.5">{formatDate(item.date)}</p>
      <div>
        <h2 className="text-h3 decoration-accent decoration-2 underline-offset-4 group-hover:underline"><Text at={`news/${item.file}/title`}>{item.title}</Text></h2>
        <p className="mt-1 max-w-[68ch] text-small text-text-muted"><Text at={`news/${item.file}/summary`}>{item.summary}</Text></p>
      </div>
      <p className="text-small text-text-muted md:pt-0.5">
        <span className="font-medium text-accent-dark">{item.category || 'General'}</span>
        {author && <span className="ml-3 md:ml-0 md:block">{author.name}</span>}
      </p>
    </Link>
  );
}
