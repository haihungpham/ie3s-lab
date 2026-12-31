import { Picture, Text } from '@/components/ui/Editable';
import { Publication } from '@/types/publication';

export default function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <article className="group grid gap-x-8 gap-y-5 py-8 sm:grid-cols-[10rem_1fr]">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle sm:aspect-square">
        <Picture at={`publications/${pub.file}/image`} src={pub.image} sizes="(max-width: 640px) 100vw, 160px" />
      </div>
      <div>
        <h2 className="max-w-[60ch] text-h3"><Text at={`publications/${pub.file}/title`}>{pub.title}</Text></h2>
        <p className="mt-2"><Text at={`publications/${pub.file}/authors`}>{pub.authors}</Text></p>
        <p className="text-small text-text-muted"><Text at={`publications/${pub.file}/venue`}>{pub.venue}</Text>, <Text at={`publications/${pub.file}/year`}>{pub.year}</Text></p>
        <div className="mt-3 flex flex-wrap gap-6 text-small">
          {pub.doi && <a href={pub.doi} target="_blank" rel="noopener noreferrer" className="text-link">Read the paper</a>}
          {pub.code && <a href={pub.code} target="_blank" rel="noopener noreferrer" className="text-link">Code</a>}
        </div>
        {pub.abstract && (
          <details className="mt-4">
            <summary className="py-1 text-small font-semibold text-brand">Abstract</summary>
            <p className="mt-2 max-w-[70ch]"><Text at={`publications/${pub.file}/abstract`}>{pub.abstract}</Text></p>
          </details>
        )}
      </div>
    </article>
  );
}
