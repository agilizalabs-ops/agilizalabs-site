// Sitemap gerado no build a partir das frentes: página nova no menu entra aqui sozinha.
import type { APIRoute } from 'astro';
import { site } from '../config';
import { frentes } from '../data/frentes';

const paginas = ['/', ...frentes.map((f) => f.href), '/privacidade'];

export const GET: APIRoute = () => {
  const hoje = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .map((p) => `  <url><loc>${new URL(p, site.url).href}</loc><lastmod>${hoje}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
