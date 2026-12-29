import Image from "next/image";
import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import CallToAction from "@/components/ui/CallToAction";
import PageHeader from "@/components/ui/PageHeader";

const CAPABILITIES = [
  { title: "High-fidelity modeling", desc: "Digital Twins of energy storage systems using physics-informed machine learning." },
  { title: "Resilient controls", desc: "AI-driven control strategies for microgrids and urban infrastructure." },
  { title: "Data intelligence", desc: "Large-scale sensor fusion and real-time telemetry analysis." },
];

export default async function AboutPage() {
  const site = await getSiteConfig();

  return (
    <>
      <PageHeader title="About the lab">{site.mission}</PageHeader>

      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7 lg:pr-10">
            <h2 className="text-h2">We build bridge systems between the digital and the physical world</h2>
            <p className="max-w-[65ch]">
              Established in 2024 at the VinUni Center for Environmental Intelligence, the IE³S Lab was born from a simple yet powerful
              realization: the engineering systems of the future must be as intelligent as they are robust.
            </p>
            <p className="max-w-[65ch]">
              Our &ldquo;Living Engineering Sandbox&rdquo; philosophy treats real-world infrastructure not as static assets, but as dynamic,
              breathing organisms that can be sensed, modeled, and optimized in real-time.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface-subtle lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800&auto=format&fit=crop"
              alt="Lab facilities"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="photo"
            />
          </div>
        </div>
      </section>

      <section className="section bg-surface-subtle">
        <div className="container-page">
          <h2 className="text-h2">What we do</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="border-t-2 border-brand pt-5">
                <h3 className="text-h3">{cap.title}</h3>
                <p className="mt-2 text-text-muted">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Find us at VinUni"
        text={<>{site.contact.address}<br /><a href={`mailto:${site.contact.email}`} className="underline underline-offset-4">{site.contact.email}</a></>}
      >
        <Link href="/get-involved" className="btn-light">Schedule a sandbox visit</Link>
      </CallToAction>
    </>
  );
}
