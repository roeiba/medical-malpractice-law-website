import { SITE, PILLARS, SPOKES } from '$lib/data/site.js';

export const prerender = true;

export function GET() {
  const urls = [
    { loc: SITE.url + '/', priority: '1.0' },
    { loc: SITE.url + '/about/', priority: '0.7' },
    { loc: SITE.url + '/contact/', priority: '0.7' },
    { loc: SITE.url + '/spokes/', priority: '0.7' },
    ...PILLARS.map((p) => ({ loc: `${SITE.url}/pillars/${p.slug}/`, priority: '0.8' })),
    ...SPOKES.map((s) => ({ loc: `${SITE.url}/spokes/${s.slug}/`, priority: '0.6' }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'max-age=0, s-maxage=3600'
    }
  });
}
