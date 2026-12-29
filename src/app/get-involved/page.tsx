import Link from "next/link";
import InquiryForm from "@/components/forms/InquiryForm";
import PageHeader from "@/components/ui/PageHeader";
import { getSiteConfig } from "@/lib/data";

const OPPORTUNITIES = [
  { title: "Work with us", desc: "Industry pilots, digital twins, joint R&D.", cta: "Propose a collaboration", link: "#inquiry" },
  { title: "Join the lab", desc: "PhD, Master, RA, UROP.", cta: "Find positions", link: "/positions" },
  { title: "Connect", desc: "Talks, visits, general inquiries.", cta: "Contact us", link: "/connect" },
];

export default async function GetInvolvedPage() {
  const site = await getSiteConfig();

  return (
    <>
      <PageHeader title="Get involved">
        Located at the VinUniversity Campus in Hanoi, we welcome collaborations that push the boundaries of engineering intelligence.
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {OPPORTUNITIES.map((item) => (
              <div key={item.title} className="border-t-2 border-brand pt-5">
                <h2 className="text-h3">{item.title}</h2>
                <p className="mt-1">{item.desc}</p>
                <Link href={item.link} className="text-link mt-3 inline-block text-small">{item.cta}</Link>
              </div>
            ))}
          </div>

          <div id="inquiry" className="rounded-md bg-surface-subtle p-6 sm:p-10 lg:col-span-7">
            <h2 className="text-h2">Send an inquiry</h2>
            <p className="mb-8 mt-3 max-w-[56ch] text-text-muted">
              Submit a Letter of Interest to the CEI team for an initial consultation or position application.
            </p>
            <InquiryForm recipient={site.contact.email} />
          </div>
        </div>
      </section>

      <section className="section border-t border-border-subtle">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-h2">Visit the lab</h2>
            <p className="mt-4">
              Vinhomes Ocean Park,<br />
              Gia Lam District,<br />
              Hanoi, Vietnam
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Vinhomes+Ocean+Park+Gia+Lam+Hanoi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4 inline-block"
            >
              Open in Google Maps
            </a>
          </div>
          <iframe
            title="Map of VinUniversity"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.8193043818617!2d105.9392!3d21.0028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135add5a794b655%3A0xe54d852a37f2677e!2sVinUniversity!5e0!3m2!1sen!2svn!4v1712251000000!5m2!1sen!2svn"
            className="h-80 w-full rounded-md border border-border-subtle bg-surface-subtle md:h-[26rem] lg:col-span-8"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
