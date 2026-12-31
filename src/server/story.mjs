/* A news story is Markdown with three extra tags. A mistake in it would stop the whole website from being built, so it is tried out before it is published. */
import { serialize } from "next-mdx-remote/serialize";
const TAGS = ["Figure", "HighlightBox", "HighlightItem"], PICTURE = /^(\/images\/[A-Za-z0-9][A-Za-z0-9._/-]*|https:\/\/images\.unsplash\.com\/\S+)$/;

/** Says what is wrong with a story, or nothing. */
export async function storyProblem(text) {
  const tag = [...text.matchAll(/<\s*([A-Z][\w.]*)/g)].find(m => !TAGS.includes(m[1])); if (tag) return `<${tag[1]}> is not known`;
  for (const [figure] of text.matchAll(/<Figure\b[^>]*>/g)) if (!PICTURE.test(figure.match(/\ssrc="([^"]*)"/)?.[1] ?? "")) return "a Figure needs a picture of this website in src";
  try { await serialize(text); } catch (e) { return `the formatting has a mistake (${String(e?.message ?? e).split("\n").find(l => l.trim() && !l.startsWith("[")) ?? "unknown"}). The signs < and { have a special meaning here`.slice(0, 300); }
}
