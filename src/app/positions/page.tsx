import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import PositionCard from "@/components/positions/PositionCard";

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
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical relative z-10 text-center">
          <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">
            Open <span className="text-accent font-black">positions.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed tracking-tight">
             Join a team that values <span className="text-accent-dark font-bold">intellectual rigor</span>, <span className="text-accent-dark font-bold">industrial impact</span>, and <span className="text-accent-dark font-bold">academic freedom</span>.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 gap-6">
            {positions.map(pos => (
              <PositionCard key={pos.id} pos={pos} />
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24 border-t border-border-subtle bg-surface-base">
         <div className="container-technical">
            <div className="bg-brand p-12 md:p-32 rounded-lg text-center relative overflow-hidden">
               <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
               <div className="relative z-10 space-y-12">
                  <h3 className="text-4xl md:text-7xl font-display font-black text-white tracking-tighter uppercase leading-none">Sandbox Internships.</h3>
                  <p className="text-white/50 max-w-3xl mx-auto text-2xl font-medium leading-relaxed">
                    Are you a motivated student looking for hands-on experience in
                    digital twinning and energy engineering? We hire year-round.
                  </p>
                  <Link href={`mailto:${site.contact.email}?subject=Internship%20Inquiry`} className="inline-flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-widest text-accent border-b-2 border-accent pb-2 hover:text-accent-light transition-all">Submit General Prospectus →</Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
