import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import PositionCard from "@/components/positions/PositionCard";
import CallToAction from "@/components/ui/CallToAction";
import PageHeader from "@/components/ui/PageHeader";

export default async function PositionsPage() {
  const site = await getSiteConfig();
  const positions = [
    {
      id: "pos-1",
      title: "PhD Candidate: Physics-Informed ML for Energy Storage",
      type: "Full Funding Archive",
      deadline: "May 15, 2026",
      summary: "Develop state-of-the-art battery health monitoring systems using hybrid ML architectures within our BESS Sandbox.",
      requirements: ["Strong background in Controls or ML", "Knowledge of Electrochemical modeling", "Excellent coding skills (Python/PyTorch)"],
      image: "https://images.unsplash.com/photo-1581093458791-9f3c3250bb8b?q=80&w=400"
    },
    {
      id: "pos-2",
      title: "Research Assistant: Urban Resilience Digital Twins",
      type: "Rolling Recruitment",
      deadline: "Open",
      summary: "Support the development of high-fidelity 3D urban visualizations and telemetry integration for resilience monitoring.",
      requirements: ["Experience with GIS or Game Engines", "Node.js/React proficiency", "Interest in Smart Cities"],
      image: "https://images.unsplash.com/photo-1449156006000-dc20689b9409?q=80&w=400"
    },
    {
      id: "pos-3",
      title: "Postdoctoral Researcher: Decoupled Control for Microgrids",
      type: "2-Year Academic Appt",
      deadline: "June 01, 2026",
      summary: "Lead the theoretical development of new decentralized control strategies for inverter-heavy microgrids.",
      requirements: ["PhD in Power Systems or Control Theory", "Proven publication track record", "Strong mathematical background"],
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=400"
    }
  ];

  return (
    <>
      <PageHeader title="Open positions">
        Join a team that values intellectual rigor, industrial impact, and academic freedom.
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <div className="divide-y divide-border-subtle border-y border-border-subtle">
            {positions.map(pos => (
              <PositionCard key={pos.id} pos={pos} />
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Sandbox internships"
        text="Are you a motivated student looking for hands-on experience in digital twinning and energy engineering? We hire year-round."
      >
        <Link href={`mailto:${site.contact.email}?subject=Internship%20Inquiry`} className="btn-light">Email us about internships</Link>
      </CallToAction>
    </>
  );
}
