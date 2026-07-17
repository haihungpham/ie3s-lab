import Link from "next/link";
import { getSiteConfig } from "@/lib/data";

export default async function ConnectPage() {
  const site = await getSiteConfig();

  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand pt-32 pb-24 text-white">
        <div className="container-wide px-6">
          <h1 className="text-4xl md:text-6xl font-outfit font-extrabold mb-10">Connect</h1>
          <p className="text-xl text-zinc-400 max-w-3xl leading-relaxed">
            Have a question? Interested in a pilot program? Get in touch with our team through the 
            channels below or visit us in Hanoi.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-wide px-6">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
              <div>
                 <h2 className="text-[11px] font-bold uppercase tracking-[0.4em] text-zinc-300 mb-12">Contact Details</h2>
                 <div className="space-y-16">
                    <div>
                       <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Inquiries</h3>
                       <Link href={`mailto:${site.contact.email}`} className="text-3xl md:text-4xl font-outfit font-bold text-brand hover:text-brand-light transition-colors break-words">
                          {site.contact.email}
                       </Link>
                    </div>
                    
                    <div>
                       <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Location</h3>
                       <p className="text-xl font-medium text-zinc-600 leading-relaxed max-w-sm">
                          {site.contact.address}
                       </p>
                    </div>

                    <div>
                       <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Follow Us</h3>
                       <div className="flex gap-8 text-[11px] font-black uppercase tracking-widest text-brand">
                          <Link href={site.socials.linkedin} className="border-b border-brand pb-1">LinkedIn</Link>
                          <Link href={site.socials.github} className="border-b border-brand pb-1">GitHub</Link>
                          <Link href={site.socials.twitter} className="border-b border-brand pb-1">Twitter</Link>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="bg-zinc-50 p-12 md:p-24 border border-zinc-100 flex flex-col justify-center text-center group">
                 <h3 className="text-2xl font-outfit font-black text-brand mb-10 uppercase tracking-widest leading-tight">Visit the Living Engineering Sandbox</h3>
                 <p className="text-zinc-500 mb-12 leading-relaxed text-lg">
                    We welcome industry partners and potential collaborators for site visits and lab tours.
                 </p>
                 <Link href="/get-involved" className="btn-brand !py-6 shadow-xl shadow-brand/10">Schedule a Visit</Link>
              </div>
           </div>
        </div>
      </section>

      {/* Map visualization placeholder */}
      <section className="h-[400px] bg-zinc-100 relative grayscale border-t border-zinc-100">
         <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <span className="text-[100px] font-black text-zinc-300 uppercase tracking-tighter select-none">HANOI ▪ VIETNAM</span>
         </div>
      </section>
    </div>
  );
}
