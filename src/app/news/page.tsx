import { getNews, getPageTexts, getPeople } from "@/lib/data";
import NewsList from "@/components/news/NewsList";
import { Text } from "@/components/ui/Editable";
import PageHeader from "@/components/ui/PageHeader";

export default async function NewsPage() {
  const news = await getNews();
  const people = await getPeople();
  const { news: text } = await getPageTexts();

  return (
    <>
      <PageHeader title={<Text at="website/pages/news/title">{text.title}</Text>}>
        <Text at="website/pages/news/lead">{text.lead}</Text>
      </PageHeader>

      <section className="py-12 md:py-16">
        <div className="container-page">
          <NewsList items={news} authors={people} />
        </div>
      </section>
    </>
  );
}
