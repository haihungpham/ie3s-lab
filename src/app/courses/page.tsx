import Link from "next/link";
import { getCourses, getPageTexts, getSiteConfig } from "@/lib/data";
import CourseCard from "@/components/courses/CourseCard";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function CoursesPage() {
  const site = await getSiteConfig();
  const courses = await getCourses();
  const { courses: text } = await getPageTexts();
  const speakers = text.speakers ?? [];

  return (
    <>
      <PageHeader title={<Text at="website/pages/courses/title">{text.title}</Text>}>
        <Text at="website/pages/courses/lead">{text.lead}</Text>
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-surface-subtle">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:pr-10">
            <h2 className="text-h2"><Text at="website/pages/courses/seminar_title">{text.seminar_title}</Text></h2>
            <p className="mt-4 max-w-[60ch]">
              <Text at="website/pages/courses/seminar_text">{text.seminar_text}</Text>
            </p>
            <Link href={`mailto:${site.contact.email}?subject=Seminar%20Invitation`} className="btn-primary mt-7">Ask to attend</Link>
          </div>
          {speakers.length > 0 && <div className="lg:col-span-5">
            <h3 className="text-h3">Scheduled speakers</h3>
            <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
              {speakers.map((speaker, i) => (
                <li key={i} className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <span className="font-semibold text-accent-dark"><Text at={`website/pages/courses/speakers/${i}/date`}>{speaker.date}</Text></span>
                  <div>
                    <p className="font-semibold text-brand"><Text at={`website/pages/courses/speakers/${i}/name`}>{speaker.name}</Text></p>
                    <p className="text-small text-text-muted"><Text at={`website/pages/courses/speakers/${i}/topic`}>{speaker.topic}</Text></p>
                  </div>
                </li>
              ))}
            </ul>
          </div>}
        </div>
      </section>
    </>
  );
}
