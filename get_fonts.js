const https = require('https');

function fetchCSS(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', () => resolve(''));
  });
}

(async () => {
  const cssLinks = [
    'https://cfdways.com/wp-content/themes/bb-theme/css/base.min.css?ver=1.7.15.2',
    'https://cfdways.com/wp-content/uploads/bb-theme/skin-66d5e565cacad.css?ver=1.7.15.2',
    'https://cfdways.com/wp-content/themes/bb-theme-child/style.css?ver=6.6.5'
  ];

  for (const link of cssLinks) {
    const css = await fetchCSS(link);
    const bodyMatch = css.match(/body\s*{[^}]*font-size:\s*([^;}]+)/g);
    const pMatch = css.match(/p\s*{[^}]*font-size:\s*([^;}]+)/g);
    const globalMatch = css.match(/font-size:\s*(\d+px|\d+rem|\d+em)/g);
    
    console.log(`--- ${link} ---`);
    if (bodyMatch) console.log('Body:', bodyMatch);
    if (pMatch) console.log('P:', pMatch);
    
    if (globalMatch) {
       // get top 5 most common font sizes
       const counts = {};
       globalMatch.forEach(v => counts[v] = (counts[v] || 0) + 1);
       const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]).slice(0,5);
       console.log('Most common sizes:', sorted);
    }
  }
})();
