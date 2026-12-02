// Read-only HTTP audit. Run against a built local server or the deployed site.
// node scripts/audit-site.mjs http://localhost:3100
import { readFileSync, writeFileSync } from 'node:fs';
import { load } from 'cheerio';
const base = process.argv[2] || 'http://localhost:3100';
const registry = readFileSync('src/lib/constants.ts', 'utf8');
const routing = readFileSync('src/i18n/routing.ts', 'utf8');
const paths = [...new Set(['/', '/file-privacy-security', '/about', '/contact', '/privacy', '/terms', '/pdf-tools', '/image-tools', '/archive-tools', '/video-tools', '/sitemap', ...[...registry.matchAll(/path: '([^']+)'/g)].map(m => m[1])])];
const noindexBlock = registry.match(/NOINDEX_TOOLS\s*=\s*\[([\s\S]*?)\]/)?.[1] || '';
const noindexPaths = new Set(['/sitemap', ...[...noindexBlock.matchAll(/'([^']+)'/g)].map(m => m[1])]);
const publishedLocaleBlock = routing.match(/export const indexedLocales\s*=\s*\[([^\]]*)\]/)?.[1] || '';
const expectedHreflangCount = [...publishedLocaleBlock.matchAll(/'([^']+)'/g)].length + 1;
const results = [];
const links = new Set();
const pageMetadata = [];
for (const path of [
  ...paths,
  '/es',
  '/es/privacy',
  '/zip-to-rar',
  '/zip-to-iso',
  '/es/zip-to-rar',
  '/ig-downloader',
  '/fb-video',
  '/snapchat',
  '/es/ig-downloader',
  '/audit-missing-page',
]) {
  const response = await fetch(base + path);
  const $ = load(await response.text());
  const retired = /(?:ig-downloader|fb-video|snapchat)$/.test(path);
  const withdrawn = /zip-to-(?:rar|iso)$/.test(path) || path === '/audit-missing-page';
  const issues = [];
  const expectedStatus = retired ? 410 : withdrawn ? 404 : 200;
  if (response.status !== expectedStatus) issues.push(`HTTP ${response.status}`);
  // Some converters mount headings after hydration; record this for browser verification.
  const serverHeading = $('h1').text();
  if (!retired && !withdrawn && !$('link[rel=canonical]').attr('href')) issues.push('Missing canonical');
  const robotsMeta = $('meta[name="robots"]').attr('content') || '';
  const robotsHeader = response.headers.get('x-robots-tag') || '';
  const robotsDirective = `${robotsMeta},${robotsHeader}`;
  const shouldNoindex = noindexPaths.has(path) || path.startsWith('/es');
  if (shouldNoindex && !retired && !withdrawn && !/noindex/i.test(robotsDirective)) issues.push('Missing intentional noindex');
  if (!shouldNoindex && !retired && !withdrawn && /noindex/i.test(robotsDirective)) issues.push('Unexpected noindex');
  if (!retired && !withdrawn && !serverHeading.trim()) issues.push('Missing server-rendered H1');
  if (!retired && !withdrawn && $('link[rel="alternate"][hreflang]').length !== expectedHreflangCount) issues.push('Incomplete hreflang set');
  if ($('ins.adsbygoogle').length || $('script[src*="adsbygoogle.js"]').length) issues.push('Ads active');
  if ($('a[href$="/zip-to-rar"],a[href$="/zip-to-iso"]').length) issues.push('Link to withdrawn tool');
  if (response.status === 200 && !path.startsWith('/es')) {
    const canonical = $('link[rel="canonical"]').attr('href');
    if (!canonical || new URL(canonical).pathname !== path) issues.push('Canonical path mismatch');
    const description = $('meta[name="description"]').attr('content');
    if (!description) issues.push('Missing meta description');
    pageMetadata.push({path, title: $('title').text(), description});
    $('a[href]').each((_, el) => {
      const url = new URL($(el).attr('href'), 'https://convertallnow.com' + path);
      if (url.origin === 'https://convertallnow.com') links.add(url.pathname);
    });
  }
  $('script,style').remove();
  const text = $('body').text().replace(/\s+/g,' ');
  if (/Footer\.All rights reserved|Navigation\.(Image Compressor|Compress Image)/.test(text)) issues.push('Visible translation key');
  results.push({path,status:response.status,title:$('title').text(),serverHeading,words:text.split(' ').length,issues});
}
const sitemapResponse = await fetch(base + '/sitemap.xml');
const xml = await sitemapResponse.text();
const robots = await (await fetch(base + '/robots.txt')).text();
const adsTxt = await (await fetch(base + '/ads.txt')).text();
const retiredApiResponse = await fetch(base + '/api/download?url=https%3A%2F%2Fexample.com');
const legacyRedirects = await Promise.all(['/es', '/fr/photo', '/ar/pdf-tools'].map(async path => {
  const response = await fetch(base + path, {redirect: 'manual'});
  return {path, status: response.status, location: response.headers.get('location')};
}));
const invalidLegacyRedirects = legacyRedirects.filter(({status, location}) => status !== 200 || location);
const noindexInSitemap = [...noindexPaths].filter(path => xml.includes(`<loc>${path}</loc>`) || xml.includes(`${path}</loc>`));
const knownStatuses = new Map(results.map(page => [page.path, page.status]));
const brokenLinks = [];
for (const path of links) {
  const status = knownStatuses.get(path) ?? (await fetch(base + path)).status;
  if (status >= 400) brokenLinks.push({path, status});
}
const duplicateMetadata = pageMetadata.filter((page, i) => pageMetadata.slice(0, i).some(other =>
  page.title === other.title || page.description === other.description
)).map(page => page.path);
const summary = {base, brokenLinks, duplicateMetadata, internalTargets:links.size, checkedAt:new Date().toISOString(), pages:results.length, failures:results.filter(r=>r.issues.length), sitemapStatus:sitemapResponse.status, sitemapUrlCount:(xml.match(/<loc>/g) || []).length, noindexInSitemap, withdrawnInSitemap:/(?:zip-to-(?:rar|iso)|ig-downloader|fb-video|snapchat)/.test(xml), legacyRedirects, blocksRenderingAssets:/Disallow: \/(_next|wasm)/.test(robots), publisherVerified:adsTxt.includes('pub-1504999187644497'), retiredApiStatus:retiredApiResponse.status, results};
writeFileSync('/tmp/adsense-http-audit.json',JSON.stringify(summary,null,2));
console.log(JSON.stringify({...summary,results:undefined},null,2));
if(summary.brokenLinks.length || summary.duplicateMetadata.length || summary.failures.length || summary.noindexInSitemap.length || summary.withdrawnInSitemap || invalidLegacyRedirects.length || summary.blocksRenderingAssets || !summary.publisherVerified || summary.retiredApiStatus !== 410) process.exitCode=1;
