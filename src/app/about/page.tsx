import Link from "next/link";
import { getPageTexts, getSiteConfig } from "@/lib/data";
import CallToAction from "@/components/ui/CallToAction";
import { Picture, Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function AboutPage() {
  const [site, { about }] = await Promise.all([getSiteConfig(), getPageTexts()]);

  return (
    <>
      <PageHeader title={<Text at="website/pages/about/title">{about.title}</Text>}>
        <Text at="website/site/mission">{site.mission}</Text>
      </PageHeader>

      <section className="section">
        <div className="container-page grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7 lg:pr-10">
            <h2 className="text-h2"><Text at="website/pages/about/heading">{about.heading}</Text></h2>
            {about.story.map((paragraph, i) => (
              <p key={i} className="max-w-[65ch]"><Text at={`website/pages/about/story/${i}`}>{paragraph}</Text></p>
            ))}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface-subtle lg:col-span-5 lg:aspect-[4/5]">
            <Picture at="website/pages/about/picture" src={about.picture} alt={about.picture_text} sizes="(max-width: 1024px) 100vw, 520px" />
          </div>
        </div>
      </section>

      <section className="section bg-surface-subtle">
        <div className="container-page">
          <h2 className="text-h2">What we do</h2>
          <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {about.capabilities.map((cap, i) => (
              <div key={i} className="border-t-2 border-brand pt-5">
                <h3 className="text-h3"><Text at={`website/pages/about/capabilities/${i}/title`}>{cap.title}</Text></h3>
                <p className="mt-2 text-text-muted"><Text at={`website/pages/about/capabilities/${i}/text`}>{cap.text}</Text></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title={<Text at="website/pages/about/cta_title">{about.cta_title}</Text>}
        text={<><Text at="website/site/contact/address">{site.contact.address}</Text><br /><a href={`mailto:${site.contact.email}`} className="underline underline-offset-4"><Text at="website/site/contact/email">{site.contact.email}</Text></a></>}
      >
        <Link href="/get-involved" className="btn-light">Schedule a sandbox visit</Link>
      </CallToAction>
    </>
  );
}
