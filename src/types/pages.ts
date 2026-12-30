/** The texts of the pages: src/content/website/pages.json, edited at /admin under Pages & settings. */
interface Page { title: string; lead: string }
interface Closing { cta_title: string; cta_text: string }

export interface PageTexts {
  home: Page & Closing & { areas: { title: string; text: string }[] };
  about: {
    title: string; heading: string; story: string[]; picture: string; picture_text: string;
    capabilities: { title: string; text: string }[]; cta_title: string;
  };
  team: Page & { within: string; universities: string; industry: string };
  projects: Page & Closing;
  publications: Page & { empty: string };
  news: Page;
  courses: Page & { seminar_title: string; seminar_text: string; speakers?: { date: string; name: string; topic: string }[] };
  positions: Page & Closing;
  involved: Page & {
    options: { title: string; text: string; button: string; link: string }[];
    inquiry_title: string; inquiry_text: string; visit_title: string; visit_address: string;
  };
  contact: Page & Closing;
}
