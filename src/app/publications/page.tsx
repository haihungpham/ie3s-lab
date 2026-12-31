import { getPageTexts, getPublications } from "@/lib/data";
import PublicationCard from "@/components/publications/PublicationCard";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function PublicationsPage() {
  const publications = await getPublications();
  const { publications: text } = await getPageTexts();

  return (
    <>
      <PageHeader title={<Text at="website/pages/publications/title">{text.title}</Text>}>
        <Text at="website/pages/publications/lead">{text.lead}</Text>
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          {publications.length === 0 ? (
            <p className="text-lead"><Text at="website/pages/publications/empty">{text.empty}</Text></p>
          ) : (
            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {publications.map(pub => <PublicationCard key={pub.id} pub={pub} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
