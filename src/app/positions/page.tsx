import Link from "next/link";
import Image from "next/image";
import PositionCard from "@/components/positions/PositionCard";

export default async function PositionsPage() {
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
        <div className="container-technical relative z-10 text-center">
          <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter">Open <span className="text-zinc-200 italic font-light">positions.</span></h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium leading-relaxed italic tracking-tight">
             Join a team that values <span className="text-brand font-bold underline decoration-brand/20">intellectual rigor</span>, <span className="text-brand font-bold underline decoration-brand/20">industrial impact</span>, and <span className="text-brand font-bold underline decoration-brand/20">academic freedom</span>.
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
      
      {/* Internship - High Density Box */}
      <section className="py-24 border-t border-border-subtle bg-surface-base">
         <div className="container-technical">
            <div className="bg-zinc-900 p-12 md:p-32 rounded-lg text-center relative overflow-hidden group">
               <div className="absolute inset-0 opacity-10 grayscale group-hover:scale-110 transition-transform duration-[4000ms] pointer-events-none">
                  <Image src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800" alt="Students" fill className="object-cover" />
               </div>
               <div className="relative z-10 space-y-12">
                  <h3 className="text-4xl md:text-7xl font-display font-black text-white italic tracking-tighter uppercase leading-none">Sandbox Internships.</h3>
                  <p className="text-zinc-400 max-w-3xl mx-auto text-2xl font-medium leading-relaxed italic">
                    Are you a motivated student looking for hands-on experience in 
                    digital twinning and energy engineering? We hire year-round.
                  </p>
                  <Link href="mailto:contact@ie3s.edu?subject=Internship Inquiry" className="text-[11px] font-mono font-black uppercase tracking-widest text-white border-b-2 border-white pb-2 hover:text-zinc-300 transition-all">Submit General Prospectus</Link>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
}
