import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import CourseCard from "@/components/courses/CourseCard";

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

  return (
    <div className="bg-surface-base min-h-screen">
      {/* Page Hero */}
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">
            Academic <span className="text-accent font-black">curriculum.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
            Bridging academic frontier with <span className="text-accent-dark font-bold">professional training</span> in energy systems.
          </p>
        </div>
      </section>

      {/* Course Grid */}
      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 gap-6">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Seminar Matrix */}
      <section className="py-24 bg-surface-subtle border-t border-border-subtle overflow-hidden">
        <div className="container-technical">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <div>
              <h3 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted mb-12">Knowledge Series</h3>
              <h4 className="text-4xl font-display text-brand mb-10 leading-tight">Engineering Intelligence Seminar.</h4>
              <p className="text-text-body text-xl font-medium leading-relaxed mb-12">
                Join us every Friday at 4:30 PM for our internal sandbox briefings where researchers and global
                experts present current methodologies and findings.
              </p>
              <Link href={`mailto:${site.contact.email}?subject=Seminar%20Invitation`} className="btn-primary !px-12 accent-glow">Apply for Briefing Access</Link>
            </div>
            <div className="p-12 md:p-16 bg-white shadow-xl border border-border-subtle rounded-md">
              <h5 className="text-[10px] font-mono font-bold uppercase tracking-widest text-text-muted mb-10 border-b border-border-subtle pb-4">Scheduled Speakers</h5>
              <div className="space-y-12">
                <div className="flex gap-8 items-start group">
                  <span className="text-accent font-black text-2xl leading-none">03.04</span>
                  <div className="space-y-2">
                    <p className="font-bold text-brand text-xl group-hover:text-accent transition-colors leading-none">Prof. Elena Kostas (MIT)</p>
                    <p className="text-[10px] text-text-muted font-mono font-bold uppercase tracking-widest">Quantum Energy Systems</p>
                  </div>
                </div>
                <div className="flex gap-8 items-start group">
                  <span className="text-accent/25 font-black text-2xl leading-none">10.04</span>
                  <div className="space-y-2">
                    <p className="font-bold text-text-muted text-xl leading-none">Marco Rossi (Enel X)</p>
                    <p className="text-[10px] text-text-muted font-mono font-bold uppercase tracking-widest">V2G Grid Integration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
