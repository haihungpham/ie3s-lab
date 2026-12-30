import Link from "next/link";
import { getPageTexts, getPositions, getSiteConfig } from "@/lib/data";
import PositionCard from "@/components/positions/PositionCard";
import CallToAction from "@/components/ui/CallToAction";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function PositionsPage() {
  const site = await getSiteConfig();
  const positions = await getPositions();
  const { positions: text } = await getPageTexts();

  return (
    <>
      <PageHeader title={<Text at="website/pages/positions/title">{text.title}</Text>}>
        <Text at="website/pages/positions/lead">{text.lead}</Text>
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
        title={<Text at="website/pages/positions/cta_title">{text.cta_title}</Text>}
        text={<Text at="website/pages/positions/cta_text">{text.cta_text}</Text>}
      >
        <Link href={`mailto:${site.contact.email}?subject=Internship%20Inquiry`} className="btn-light">Email us about internships</Link>
      </CallToAction>
    </>
  );
}
