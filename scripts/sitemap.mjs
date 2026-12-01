// Runs before every build: writes public/sitemap.xml and public/robots.txt
// using siteUrl from src/environments/environment.ts, plus published project pages from Supabase.
import { readFileSync, writeFileSync } from 'node:fs';

const env = readFileSync('src/environments/environment.ts', 'utf8');
const read = (key) => (env.match(new RegExp(`${key}:\\s*'([^']*)'`)) || [])[1] || '';
const siteUrl = read('siteUrl').replace(/\/$/, '') || 'http://localhost:4200';
const supabaseUrl = read('supabaseUrl');
const anonKey = read('supabaseAnonKey');

const pages = ['', '/work', '/contact', '/privacy', '/terms'];
let slugs = [];
if (supabaseUrl && anonKey) {
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/projects?select=slug&published=eq.true`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    });
    if (res.ok) slugs = (await res.json()).map((r) => r.slug);
    else console.warn('sitemap: could not load projects,', res.status);
  } catch (e) {
    console.warn('sitemap: could not reach Supabase,', e.message);
  }
}

const urls = [...pages.map((p) => `${siteUrl}${p}`), ...slugs.map((s) => `${siteUrl}/work/${s}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync('public/sitemap.xml', xml);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`sitemap: ${urls.length} pages written`);
