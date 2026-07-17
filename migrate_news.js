const fs = require('fs');
const path = require('path');

const newsJsonPath = path.join(__dirname, 'src', 'content', 'news.json');
const newsMdxDir = path.join(__dirname, 'src', 'content', 'news');

// Create directory if it doesn't exist
if (!fs.existsSync(newsMdxDir)) {
  fs.mkdirSync(newsMdxDir, { recursive: true });
}

const newsData = JSON.parse(fs.readFileSync(newsJsonPath, 'utf-8'));

newsData.forEach(item => {
  const { id, title, summary, date, slug, image, approach_image, results_image, authorId, category, tags, content } = item;
  
  const mdxPath = path.join(newsMdxDir, `${slug}.mdx`);
  
  // Format frontmatter
  let frontmatter = `---
id: "${id}"
title: "${title.replace(/"/g, '\\"')}"
summary: "${summary.replace(/"/g, '\\"')}"
date: "${date}"
image: "${image}"
authorId: "${authorId}"
category: "${category}"
tags: ${JSON.stringify(tags)}
`;
  
  if (approach_image) frontmatter += `approach_image: "${approach_image}"\n`;
  if (results_image) frontmatter += `results_image: "${results_image}"\n`;
  
  frontmatter += `---\n\n`;
  
  // Combine frontmatter and content
  const mdxContent = frontmatter + content;
  
  fs.writeFileSync(mdxPath, mdxContent);
  console.log(`Created ${mdxPath}`);
});
