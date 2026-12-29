import Image from 'next/image';
import Link from 'next/link';

interface Course {
  id: string;
  title: string;
  level: string;
  instructor: string;
  description: string;
  semester: string;
  image: string;
  outcomes: string[];
  syllabusUrl: string;
}

export default function CourseCard({ course }: { course: Course }) {
  const hasSyllabus = course.syllabusUrl && course.syllabusUrl !== '#';

  return (
    <article className="group grid gap-x-8 gap-y-5 py-8 sm:grid-cols-[10rem_1fr] lg:grid-cols-[10rem_1fr_16rem]">
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-subtle sm:aspect-square sm:self-start">
        <Image src={course.image} alt="" fill sizes="(max-width: 640px) 100vw, 160px" className="photo" />
      </div>
      <div>
        <h2 className="text-h3">{course.title}</h2>
        <p className="mt-1 text-small text-text-muted">{course.level}, {course.semester}</p>
        <p className="mt-3 max-w-[62ch]">{course.description}</p>
        <p className="mt-3 text-small">Lead instructor: <span className="font-medium text-brand">{course.instructor}</span></p>
        <div className="mt-4 flex flex-wrap gap-6 text-small">
          <Link href="/get-involved" className="text-link">Register</Link>
          {hasSyllabus && <a href={course.syllabusUrl} target="_blank" rel="noopener noreferrer" className="text-link">Syllabus</a>}
        </div>
      </div>
      <div className="text-small sm:col-start-2 lg:col-start-3">
        <h3 className="text-small">What you will learn</h3>
        <ul className="mt-2 list-disc space-y-1.5 pl-4 marker:text-accent">
          {course.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
        </ul>
      </div>
    </article>
  );
}
