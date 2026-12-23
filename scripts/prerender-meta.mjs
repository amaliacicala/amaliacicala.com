// After `vite build`: write one HTML file per page with that page's own title,
// description, canonical link and share tags already in it, so search engines
// and link previews (WhatsApp, LinkedIn…) see the right text without running
// JavaScript. Also writes 404.html for addresses that don't exist.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const seo = JSON.parse(await readFile('src/content/seo.json', 'utf8'));
const { albums } = JSON.parse(await readFile('src/content/photos.generated.json', 'utf8'));
const template = await readFile('dist/index.html', 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Amalia Cicala, music marketing and artist services',
  url: `${seo.site}/services`,
  provider: { '@type': 'Person', name: 'Amalia Cicala', url: seo.site },
  areaServed: 'Worldwide',
  address: { '@type': 'PostalAddress', addressLocality: 'Milan', addressCountry: 'IT' },
  availableLanguage: ['English', 'Italian'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services for bands and artists',
    itemListElement: [
      'Consulting and coaching for bands and artists',
      'Social media, music and brand audits',
      'Meta (Facebook and Instagram) ad campaigns for music',
      'YouTube ad campaigns for music',
      'Press releases in English and Italian',
      'Electronic press kits (EPKs)',
      'Band and artist websites'
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } }))
  }
};

function page(path, { title, description }, extraHead = '', noindex = false) {
  const url = seo.site + path;
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(description)}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(description)}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  if (noindex) html = html.replace(/<link rel="canonical"[^>]*>\s*/, '').replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>');
  if (extraHead) html = html.replace('</head>', `${extraHead}\n  </head>`);
  return html;
}

async function write(file, html) {
  await mkdir(join('dist', file, '..'), { recursive: true });
  await writeFile(join('dist', file), html);
}

let n = 0;
for (const [path, meta] of Object.entries(seo.pages)) {
  const extra = path === '/services' ? `    <script type="application/ld+json">${JSON.stringify(servicesSchema)}</script>` : '';
  await write(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, page(path, meta, extra));
  n++;
}
for (const a of seo.pages['/photos'] ? albums : []) {
  const where = [a.event, a.place].filter(Boolean).join(', ');
  await write(`photos/${a.slug}/index.html`, page(`/photos/${a.slug}`, {
    title: `${a.title}${where ? ` at ${where}` : ''} | Concert photography by Amalia Cicala`,
    description: `${a.title}${where ? ` live at ${where}` : ''}, photographed by Amalia Cicala, concert photographer based in Milan.`
  }));
  n++;
}
await write('404.html', page('/404', { title: 'Page not found | Amalia Cicala', description: 'This page does not exist.' }, '', true));
console.log(`prerender-meta: ${n} page(s) + 404.html`);
