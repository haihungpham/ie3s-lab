import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const query = message.toLowerCase();

    // 1. Load All JSON Data
    const dataDir = path.join(process.cwd(), 'src/content');
    const files = await fs.readdir(dataDir);
    const jsonFiles = files.filter(f => f.endsWith('.json'));
    
    const knowledgeBase: Record<string, any> = {};
    
    await Promise.all(jsonFiles.map(async (file) => {
      const content = await fs.readFile(path.join(dataDir, file), 'utf8');
      knowledgeBase[file.replace('.json', '')] = JSON.parse(content);
    }));

    // 2. Extract specific datasets
    const { projects, people, news, publications, ontology, 'research-areas': researchAreas, partners, site } = knowledgeBase;

    // 3. Agent Logic
    let response = "";

    // Keyword matching logic
    if (query.includes('hello') || query.includes('hi')) {
      response = `Hello. I am the ${site?.name || 'I-E³S Lab'} Knowledge Agent. I have access to our full database including ${projects?.length} projects, ${publications?.length} publications, and ${news?.length} research logs. How can I assist your inquiry?`;
    } 
    else if (query.includes('publication') || query.includes('paper') || query.includes('article')) {
      if (publications && publications.length > 0) {
        const titles = publications.slice(0, 3).map((p: any) => `"${p.title}"`).join(', ');
        response = `We have ${publications.length} publications. Recent titles include: ${titles}.`;
      } else {
        response = "I couldn't find any specific publication records in the current database.";
      }
    }
    else if (query.includes('news') || query.includes('log') || query.includes('update')) {
      if (news && news.length > 0) {
        const latest = news[0];
        response = `Our latest research log is from ${latest.date}: "${latest.title}". We have a total of ${news.length} updates archived.`;
      } else {
        response = "No research logs are currently indexed.";
      }
    }
    else if (query.includes('partner') || query.includes('company') || query.includes('collaboration')) {
      const pList = projects.flatMap((p: any) => p.partners || []).concat(partners?.map((p: any) => p.name) || []);
      const uniquePartners = Array.from(new Set(pList)).filter(Boolean);
      response = `I-E³S Lab collaborates with several key industrial and academic partners including: ${uniquePartners.slice(0, 5).join(', ')}.`;
    }
    else if (query.includes('area') || query.includes('domain') || query.includes('expertise')) {
      const areas = researchAreas?.map((a: any) => a.title).join(', ');
      response = `Our core research areas are: ${areas}. We focus on bridging engineering fundamentals with AI and digital twins.`;
    }
    else if (query.includes('project') || query.includes('work')) {
      const pTitles = projects.map((p: any) => p.title).join(', ');
      response = `I found ${projects.length} active projects: ${pTitles}. Which one would you like more details on?`;
    }
    else if (query.includes('team') || query.includes('who') || query.includes('people') || query.includes('person')) {
      const leads = people.filter((p: any) => p.category?.toLowerCase() === 'leadership').map((p: any) => p.name).join(' and ');
      response = `The laboratory is led by ${leads}. Our collective includes specialists in energy systems, digital twins, and AI.`;
    }
    else {
      // Deep Search fallback
      // Check Projects
      const matchedProject = projects?.find((p: any) => p.title.toLowerCase().includes(query) || p.summary.toLowerCase().includes(query));
      // Check Publications
      const matchedPub = publications?.find((p: any) => p.title.toLowerCase().includes(query) || p.abstract?.toLowerCase().includes(query));
      // Check News
      const matchedNews = news?.find((n: any) => n.title.toLowerCase().includes(query));

      if (matchedProject) {
        response = `Relevant project found: "${matchedProject.title}". Summary: ${matchedProject.summary}`;
      } else if (matchedPub) {
        response = `Relevant publication found: "${matchedPub.title}". Authors: ${matchedPub.authors}.`;
      } else if (matchedNews) {
        response = `Related news update found: "${matchedNews.title}" (${matchedNews.date}).`;
      } else {
        response = "I searched across all lab projects, publications, and logs but couldn't find a precise match. Try asking about specific topics like 'BESS', 'Digital Twins', or 'Team'.";
      }
    }

    // Simulate thinking delay for realism
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({ response });

  } catch (error) {
    console.error("Agent Error:", error);
    return NextResponse.json({ response: "SYSTEM ERROR: Knowledge Base connection interrupted." }, { status: 500 });
  }
}
