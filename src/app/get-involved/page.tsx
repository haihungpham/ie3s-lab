import Link from "next/link";

export default async function GetInvolvedPage() {
  return (
    <div className="bg-surface-base min-h-screen">
      <section className="pt-32 pb-24 border-b border-border-subtle bg-surface-subtle overflow-hidden relative">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#40BA8D 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="container-technical text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-display font-black text-brand mb-10 tracking-tighter capitalize whitespace-nowrap">
            Get in <span className="text-accent font-black">touch.</span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto font-medium leading-relaxed">
            Located at the <span className="text-accent-dark font-bold">VinUniversity Campus</span> in Hanoi, we welcome collaborations that push the boundaries of engineering intelligence.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="container-technical">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <div className="space-y-16">
              <div>
                <h2 className="text-[11px] font-mono font-bold uppercase tracking-[0.4em] text-text-muted border-b border-border-subtle pb-6 mb-12">Explore Opportunities</h2>
                <div className="space-y-12">
                  {[
                    {
                      title: "Work With Us",
                      desc: "Industry pilots, digital twins, joint R&D.",
                      cta: "Propose Collaboration",
                      link: "/positions"
                    },
                    {
                      title: "Join the Lab",
                      desc: "PhD, Master, RA, UROP.",
                      cta: "Find Positions",
                      link: "/positions"
                    },
                    {
                      title: "Connect",
                      desc: "Talks, visits, general inquiries.",
                      cta: "Contact Us",
                      link: "/contact"
                    }
                  ].map((item, i) => (
                    <div key={i} className="group space-y-4">
                      <h3 className="text-2xl font-bold text-brand tracking-tight group-hover:underline">{item.title}</h3>
                      <p className="text-text-body text-base font-medium leading-relaxed">{item.desc}</p>
                      <Link href={item.link} className="text-[10px] font-mono font-black uppercase tracking-widest text-accent-dark inline-flex items-center gap-2 group-hover:gap-6 transition-all">
                        {item.cta} <span>→</span>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>


            </div>

            {/* Inquiry Card */}
            <div className="p-12 md:p-16 border border-border-subtle bg-surface-subtle rounded-md self-start lg:sticky lg:top-40 shadow-sm">
              <h2 className="text-4xl font-display font-bold text-brand mb-6">Direct Access.</h2>
              <p className="text-text-muted text-sm font-medium mb-12 leading-relaxed">Submit a Letter of Interest to the CEI team for an initial consultation or position application.</p>

              <form className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[9px] font-mono font-black uppercase tracking-widest text-text-muted block">Identifier</label>
                  <input type="text" className="w-full bg-white border border-border-subtle px-6 py-4 text-sm focus:border-accent outline-none transition-colors rounded-sm" placeholder="Full Name..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-mono font-black uppercase tracking-widest text-text-muted block">Digital Address</label>
                  <input type="email" className="w-full bg-white border border-border-subtle px-6 py-4 text-sm focus:border-accent outline-none transition-colors rounded-sm" placeholder="Email..." />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-mono font-black uppercase tracking-widest text-text-muted block">Vector of Interest</label>
                  <select className="w-full bg-white border border-border-subtle px-6 py-4 text-sm focus:border-accent outline-none transition-colors rounded-sm">
                    <option>PhD/Master's Program</option>
                    <option>Research Assistant (Project Officer)</option>
                    <option>UROP (Undergraduate Research)</option>
                    <option>Affiliate Program (Industry)</option>
                    <option>Sponsored Research</option>
                    <option>International Collaboration</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-mono font-black uppercase tracking-widest text-text-muted block">Manifest (Letter of Interest)</label>
                  <textarea rows={4} className="w-full bg-white border border-border-subtle px-6 py-4 text-sm focus:border-accent outline-none transition-colors rounded-sm" placeholder="Describe your interest or link to CV..."></textarea>
                </div>
                <button type="button" className="btn-primary w-full !py-5 shadow-xl shadow-brand/10">Submit Interest Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 border-t border-border-subtle bg-white">
        <div className="container-technical">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            {/* Left side: Content */}
            <div className="lg:w-1/3 space-y-12 pr-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-accent-dark bg-accent-muted border border-accent/20 px-3 py-1 rounded-sm">Location</span>
                  <div className="h-px bg-border-subtle flex-grow max-w-[60px]"></div>
                </div>
                <h3 className="text-4xl font-display font-black text-brand tracking-tighter uppercase">Visit i-PSD Lab</h3>
              </div>

              <div className="space-y-6">
                <p className="text-text-muted text-lg font-medium leading-loose max-w-sm">
                  Vinhomes Ocean Park,<br />
                  Gia Lam District,<br />
                  Hanoi, Vietnam
                </p>
                <Link
                  href="https://www.google.com/maps/search/?api=1&query=Vinhomes+Ocean+Park+Gia+Lam+Hanoi"
                  target="_blank"
                  className="inline-flex items-center gap-4 text-[11px] font-mono font-black uppercase tracking-widest text-accent-dark group"
                >
                  Navigate to Campus <span className="group-hover:translate-x-2 transition-transform">→</span>
                </Link>
              </div>
            </div>

            {/* Right side: Map */}
            <div className="lg:w-2/3 w-full h-[500px] bg-zinc-50 border border-border-subtle relative overflow-hidden group shadow-sm transition-all duration-700 hover:shadow-2xl hover:shadow-brand/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.8193043818617!2d105.9392!3d21.0028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135add5a794b655%3A0xe54d852a37f2677e!2sVinUniversity!5e0!3m2!1sen!2svn!4v1712251000000!5m2!1sen!2svn"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale ring-1 ring-border-subtle group-hover:grayscale-0 transition-all duration-1000 ease-in-out opacity-80 group-hover:opacity-100"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border border-brand/5 group-hover:border-brand/10 transition-colors"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
