import { getPublications } from "@/lib/data";
import PublicationCard from "@/components/publications/PublicationCard";
import PageHeader from "@/components/ui/PageHeader";

export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <>
      <PageHeader title="Publications">
        Open-access repository of our theoretical breakthroughs and industrial implementations.
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          {publications.length === 0 ? (
            <p className="text-lead">Our publication list is being updated. Please check back soon.</p>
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
