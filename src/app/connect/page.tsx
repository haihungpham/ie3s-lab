import Link from "next/link";
import { getPageTexts, getSiteConfig } from "@/lib/data";
import CallToAction from "@/components/ui/CallToAction";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function ConnectPage() {
  const site = await getSiteConfig();
  const { contact: text } = await getPageTexts();

  return (
    <>
      <PageHeader title={<Text at="website/pages/contact/title">{text.title}</Text>}>
        <Text at="website/pages/contact/lead">{text.lead}</Text>
      </PageHeader>

      <section className="section">
        <div className="container-page grid gap-x-10 gap-y-10 md:grid-cols-3">
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Email</h2>
            <a href={`mailto:${site.contact.email}`} className="text-link mt-2 inline-block break-words"><Text at="website/site/contact/email">{site.contact.email}</Text></a>
          </div>
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Location</h2>
            <p className="mt-2"><Text at="website/site/contact/address">{site.contact.address}</Text></p>
          </div>
          <div className="border-t-2 border-brand pt-5">
            <h2 className="text-h3">Follow us</h2>
            <p className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.linkedin && <a href={site.socials.linkedin} className="text-link">LinkedIn</a>}
              {site.socials.github && <a href={site.socials.github} className="text-link">GitHub</a>}
              {site.socials.twitter && <a href={site.socials.twitter} className="text-link">Twitter</a>}
            </p>
          </div>
        </div>
      </section>

      <CallToAction
        title={<Text at="website/pages/contact/cta_title">{text.cta_title}</Text>}
        text={<Text at="website/pages/contact/cta_text">{text.cta_text}</Text>}
      >
        <Link href="/get-involved" className="btn-light">Schedule a visit</Link>
      </CallToAction>
    </>
  );
}
