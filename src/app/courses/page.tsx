import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import CourseCard from "@/components/courses/CourseCard";
import PageHeader from "@/components/ui/PageHeader";

export default async function CoursesPage() {
  const site = await getSiteConfig();
  const courses = [
    {
      id: "course-1",
      title: "IE3S-101: Fundamentals of Energy Systems",
      level: "Core Undergraduate",
      instructor: "Dr. Alex Rivera",
      description: "An introduction to thermodynamics, energy conversion, and smart grid architectures.",
      semester: "Fall 2026",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=400",
      outcomes: ["Understand thermodynamic cycles", "Design basic smart grid layouts", "Analyze energy efficiency metrics"],
      syllabusUrl: "#"
    },
    {
      id: "course-2",
      title: "IE3S-502: Advanced Digital Twins for Infrastructure",
      level: "Graduate / Doctoral",
      instructor: "Dr. Alex Rivera & James Wilson",
      description: "Graduate-level seminar on physics-informed neural networks and real-time telemetry systems.",
      semester: "Spring 2026",
      image: "https://images.unsplash.com/photo-1558494949-ef0109121c94?q=80&w=400",
      outcomes: ["Master PINN architectures", "Implement real-time data pipelines", "Design infrastructure digital twins"],
      syllabusUrl: "#"
    },
    {
      id: "workshop-1",
      title: "Industry Training: Battery Management Optimization",
      level: "Professional Cert",
      instructor: "Sarah Chen",
      description: "A 3-day intensive workshop for industry partners on BESS health monitoring and SOC/SOH estimation.",
      semester: "July 2026",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=400",
      outcomes: ["Calculate precise SOC/SOH", "Optimize battery charge cycles", "Diagnose cell-level health"],
      syllabusUrl: "#"
    }
  ];

  const speakers = [
    { date: "03.04", name: "Prof. Elena Kostas (MIT)", topic: "Quantum Energy Systems" },
    { date: "10.04", name: "Marco Rossi (Enel X)", topic: "V2G Grid Integration" },
  ];

  return (
    <>
      <PageHeader title="Courses">
        Bridging academic frontier with professional training in energy systems.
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
            <h2 className="text-h2">Engineering Intelligence Seminar</h2>
            <p className="mt-4 max-w-[60ch]">
              Join us every Friday at 4:30 PM for our internal sandbox briefings where researchers and global
              experts present current methodologies and findings.
            </p>
            <Link href={`mailto:${site.contact.email}?subject=Seminar%20Invitation`} className="btn-primary mt-7">Ask to attend</Link>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-h3">Scheduled speakers</h3>
            <ul className="mt-4 divide-y divide-border-subtle border-y border-border-subtle">
              {speakers.map(speaker => (
                <li key={speaker.name} className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <span className="font-semibold text-accent-dark">{speaker.date}</span>
                  <div>
                    <p className="font-semibold text-brand">{speaker.name}</p>
                    <p className="text-small text-text-muted">{speaker.topic}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
