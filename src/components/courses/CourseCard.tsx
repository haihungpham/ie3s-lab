import Link from 'next/link';
import { Picture, Text } from '@/components/ui/Editable';
import { Course } from '@/types/course';

export default function CourseCard({ course }: { course: Course }) {
  const hasSyllabus = !!course.syllabusUrl;

  return (
    <article className="group grid gap-x-8 gap-y-5 py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[10rem_1fr_16rem]">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle sm:aspect-square sm:self-start">
        <Picture at={`courses/${course.file}/image`} src={course.image} sizes="(max-width: 640px) 100vw, 160px" />
      </div>
      <div>
        <h2 className="text-h3"><Text at={`courses/${course.file}/title`}>{course.title}</Text></h2>
        <p className="mt-1 text-small text-text-muted"><Text at={`courses/${course.file}/level`}>{course.level}</Text>, <Text at={`courses/${course.file}/semester`}>{course.semester}</Text></p>
        <p className="mt-3 max-w-[62ch]"><Text at={`courses/${course.file}/description`}>{course.description}</Text></p>
        <p className="mt-3 text-small">Lead instructor: <span className="font-medium text-brand"><Text at={`courses/${course.file}/instructor`}>{course.instructor}</Text></span></p>
        <div className="mt-4 flex flex-wrap gap-6 text-small">
          <Link href="/get-involved" className="text-link">Register</Link>
          {hasSyllabus && <a href={course.syllabusUrl} target="_blank" rel="noopener noreferrer" className="text-link">Syllabus</a>}
        </div>
      </div>
      <div className="text-small sm:col-start-2 lg:col-start-3">
        <h3 className="text-small">What you will learn</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-accent">
          {(course.outcomes ?? []).map((outcome, i) => <li key={i}><Text at={`courses/${course.file}/outcomes/${i}`}>{outcome}</Text></li>)}
        </ul>
      </div>
    </article>
  );
}
