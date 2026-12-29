import Image from 'next/image';
import { Publication } from '@/types/publication';

export default function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <article className="group grid gap-x-8 gap-y-5 py-8 sm:grid-cols-[10rem_1fr]">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle sm:aspect-square">
        <Image src={pub.image} alt="" fill sizes="(max-width: 640px) 100vw, 160px" className="photo" />
      </div>
      <div>
        <h2 className="max-w-[60ch] text-h3">{pub.title}</h2>
        <p className="mt-2">{pub.authors}</p>
        <p className="text-small text-text-muted">{pub.venue}, {pub.year}</p>
        <div className="mt-3 flex flex-wrap gap-6 text-small">
          <a href={pub.doi} target="_blank" rel="noopener noreferrer" className="text-link">Read the paper</a>
          {pub.code && <a href={pub.code} target="_blank" rel="noopener noreferrer" className="text-link">Code</a>}
        </div>
        {pub.abstract && (
          <details className="mt-4">
            <summary className="py-1 text-small font-semibold text-brand">Abstract</summary>
            <p className="mt-2 max-w-[70ch]">{pub.abstract}</p>
          </details>
        )}
      </div>
    </article>
  );
}
