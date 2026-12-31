import Link from 'next/link';
import { Picture, Text } from '@/components/ui/Editable';
import { Position } from '@/types/position';

export default function PositionCard({ pos }: { pos: Position }) {
  return (
    <article className="group grid gap-x-8 gap-y-5 py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[10rem_1fr_16rem]">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle sm:aspect-square sm:self-start">
        <Picture at={`positions/${pos.file}/image`} src={pos.image} sizes="(max-width: 640px) 100vw, 160px" />
      </div>
      <div>
        <h2 className="text-h3"><Text at={`positions/${pos.file}/title`}>{pos.title}</Text></h2>
        <p className="mt-1 text-small text-text-muted"><Text at={`positions/${pos.file}/type`}>{pos.type}</Text>. Deadline: <Text at={`positions/${pos.file}/deadline`}>{pos.deadline}</Text></p>
        <p className="mt-3 max-w-[62ch]"><Text at={`positions/${pos.file}/summary`}>{pos.summary}</Text></p>
        <Link href="/get-involved" className="text-link mt-4 inline-block text-small">Apply</Link>
      </div>
      <div className="text-small sm:col-start-2 lg:col-start-3">
        <h3 className="text-small">Requirements</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-accent">
          {(pos.requirements ?? []).map((req, i) => <li key={i}><Text at={`positions/${pos.file}/requirements/${i}`}>{req}</Text></li>)}
        </ul>
      </div>
    </article>
  );
}
