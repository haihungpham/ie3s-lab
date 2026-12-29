import Link from "next/link";
import { getSiteConfig } from "@/lib/data";
import CallToAction from "@/components/ui/CallToAction";
import PageHeader from "@/components/ui/PageHeader";

export default async function ConnectPage() {
  const site = await getSiteConfig();

  return (
    <>
      <PageHeader title="Contact">
        Have a question? Interested in a pilot program? Get in touch with our team through the
        channels below or visit us in Hanoi.
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-x-10 gap-y-10 md:grid-cols-3">
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Email</h2>
            <a href={`mailto:${site.contact.email}`} className="text-link mt-2 inline-block break-words">{site.contact.email}</a>
          </div>
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Location</h2>
            <p className="mt-2">{site.contact.address}</p>
          </div>
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Follow us</h2>
            <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              <a href={site.socials.linkedin} className="text-link">LinkedIn</a>
              <a href={site.socials.github} className="text-link">GitHub</a>
              <a href={site.socials.twitter} className="text-link">Twitter</a>
            </p>
          </div>
        </div>
      </section>

      <CallToAction
        title="Visit the Living Engineering Sandbox"
        text="We welcome industry partners and potential collaborators for site visits and lab tours."
      >
        <Link href="/get-involved" className="btn-light">Schedule a visit</Link>
      </CallToAction>
    </>
  );
}
