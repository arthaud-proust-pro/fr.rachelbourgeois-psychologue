import { cabinetPath, getPublished } from '../content.js';

export async function GET({ site }) {
  const cabinets = (await getPublished('cabinets')).map(cabinetPath).filter((path) => path !== '/');
  const urls = ['/', '/cabinets/', '/mentions-legales/', ...cabinets]
    .map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`);

  return new Response(
    `<?xml version="1.0" encoding="utf-8" standalone="yes"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
