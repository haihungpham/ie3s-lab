import { getNews, getPeople } from "@/lib/data";
import NewsList from "@/components/news/NewsList";
import PageHeader from "@/components/ui/PageHeader";

export default async function NewsPage() {
  const news = await getNews();
  const people = await getPeople();

  return (
    <>
      <PageHeader title="News">
        Laboratory breakthroughs, academic achievements, and industrial milestones.
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <NewsList items={news} authors={people} />
        </div>
      </section>
    </>
  );
}
