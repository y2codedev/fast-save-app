// Read-only HTTP audit. Run against a built local server or the deployed site.
// node scripts/audit-site.mjs http://localhost:3100
import { readFileSync, writeFileSync } from 'node:fs';
import { load } from 'cheerio';

const base = process.argv[2] || 'http://localhost:3100';
const registry = readFileSync('src/lib/constants.ts', 'utf8');
const routing = readFileSync('src/i18n/routing.ts', 'utf8');

const paths = [
  ...new Set([
    '/',
    '/file-privacy-security',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
    '/pdf-tools',
    '/image-tools',
    '/archive-tools',
    '/video-tools',
    '/sitemap',
    ...[...registry.matchAll(/path: '([^']+)'/g)].map((m) => m[1]),
  ]),
];

const noindexBlock = registry.match(/NOINDEX_TOOLS\s*=\s*\[([\s\S]*?)\]/)?.[1] || '';
const noindexPaths = new Set(['/sitemap', ...[...noindexBlock.matchAll(/'([^']+)'/g)].map((m) => m[1])]);

const localesMatch = routing.match(/export const locales\s*=\s*\[([^\]]*)\]/)?.[1] || '';
const allLocales = [...localesMatch.matchAll(/'([^']+)'/g)].map((m) => m[1]);
const publishedLocaleBlock = routing.match(/export const indexedLocales\s*=\s*([^;]+);/)?.[1]?.trim() || '';
const indexedLocales = publishedLocaleBlock === 'locales'
  ? allLocales
  : [...publishedLocaleBlock.matchAll(/'([^']+)'/g)].map((m) => m[1]);
const indexedLocaleSet = new Set(indexedLocales);
const expectedHreflangCount = indexedLocales.length + 1;

function localizePath(locale, canonicalPath) {
  if (locale === 'en') return canonicalPath;
  return canonicalPath === '/' ? `/${locale}` : `/${locale}${canonicalPath}`;
}

function stripLocale(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length > 0 && allLocales.includes(parts[0])) {
    const rest = `/${parts.slice(1).join('/')}`;
    return { locale: parts[0], canonicalPath: rest === '/' ? '/' : rest };
  }
  return { locale: 'en', canonicalPath: pathname || '/' };
}

const auditTargets = [];
for (const locale of allLocales) {
  for (const canonicalPath of paths) {
    auditTargets.push(localizePath(locale, canonicalPath));
  }
}
auditTargets.push(
  '/zip-to-rar',
  '/zip-to-iso',
  '/es/zip-to-rar',
  '/ar/zip-to-iso',
  '/ig-downloader',
  '/fb-video',
  '/snapchat',
  '/es/ig-downloader',
  '/ar/fb-video',
  '/audit-missing-page',
  '/ar/audit-missing-page',
);

const results = [];
const links = new Set();
const pageMetadata = [];

const BATCH_SIZE = 12;
for (let i = 0; i < auditTargets.length; i += BATCH_SIZE) {
  const chunk = auditTargets.slice(i, i + BATCH_SIZE);
  const chunkResults = await Promise.all(
    chunk.map(async (path) => {
      const response = await fetch(base + path);
      const html = await response.text();
      const $ = load(html);
      const retired = /(?:ig-downloader|fb-video|snapchat)$/.test(path);
      const withdrawn = /zip-to-(?:rar|iso)$/.test(path) || path.endsWith('/audit-missing-page');
      const { locale, canonicalPath } = stripLocale(path);
      const issues = [];
      const expectedStatus = retired ? 410 : withdrawn ? 404 : 200;
      if (response.status !== expectedStatus) issues.push(`HTTP ${response.status} (expected ${expectedStatus})`);

      const serverHeading = $('h1').text();
      if (!retired && !withdrawn && !$('link[rel=canonical]').attr('href')) {
        issues.push('Missing canonical');
      }

      const robotsMeta = $('meta[name="robots"]').attr('content') || '';
      const robotsHeader = response.headers.get('x-robots-tag') || '';
      const robotsDirective = `${robotsMeta},${robotsHeader}`;
      const shouldNoindex = noindexPaths.has(canonicalPath) || !indexedLocaleSet.has(locale);

      if (shouldNoindex && !retired && !withdrawn && !/noindex/i.test(robotsDirective)) {
        issues.push('Missing intentional noindex');
      }
      if (!shouldNoindex && !retired && !withdrawn && /noindex/i.test(robotsDirective)) {
        issues.push('Unexpected noindex');
      }
      if (!retired && !withdrawn && !serverHeading.trim()) {
        issues.push('Missing server-rendered H1');
      }
      if (!retired && !withdrawn && $('link[rel="alternate"][hreflang]').length !== expectedHreflangCount) {
        issues.push(`Incomplete hreflang set (${$('link[rel="alternate"][hreflang]').length}/${expectedHreflangCount})`);
      }
      if ($('ins.adsbygoogle').length || $('script[src*="adsbygoogle.js"]').length) {
        issues.push('Ads active');
      }
      if ($('a[href$="/zip-to-rar"],a[href$="/zip-to-iso"]').length) {
        issues.push('Link to withdrawn tool');
      }

      if (response.status === 200 && indexedLocaleSet.has(locale)) {
        const expectedCanonicalPath = localizePath(locale, canonicalPath);
        const canonical = $('link[rel="canonical"]').attr('href');
        const actualCanonicalPath = canonical ? (new URL(canonical).pathname.replace(/\/$/, '') || '/') : '';
        if (!canonical || actualCanonicalPath !== expectedCanonicalPath) {
          issues.push(`Canonical path mismatch (${actualCanonicalPath} !== ${expectedCanonicalPath})`);
        }
        const description = $('meta[name="description"]').attr('content');
        if (!description) issues.push('Missing meta description');
        pageMetadata.push({ locale, path, title: $('title').text(), description });
        $('a[href]').each((_, el) => {
          const url = new URL($(el).attr('href'), 'https://convertallnow.com' + path);
          if (url.origin === 'https://convertallnow.com') links.add(url.pathname);
        });
      }

      $('script,style').remove();
      const text = $('body').text().replace(/\s+/g, ' ');
      if (/Footer\.All rights reserved|Navigation\.|ToolsCatalog\.|ArchiveGuidance\.|ToolPages\./.test(text)) {
        issues.push('Visible translation key');
      }
      return {
        path,
        locale,
        status: response.status,
        title: $('title').text(),
        serverHeading,
        words: text.split(' ').length,
        issues,
      };
    }),
  );
  results.push(...chunkResults);
}

const sitemapResponse = await fetch(base + '/sitemap.xml');
const xml = await sitemapResponse.text();
const robots = await (await fetch(base + '/robots.txt')).text();
const adsTxt = await (await fetch(base + '/ads.txt')).text();
const retiredApiResponse = await fetch(base + '/api/download?url=https%3A%2F%2Fexample.com');

const localizedLiveChecks = await Promise.all(
  ['/es', '/fr/photo', '/ar/pdf-tools', '/ru/merge-pdf', '/zh/about'].map(async (path) => {
    const response = await fetch(base + path, { redirect: 'manual' });
    return { path, status: response.status, location: response.headers.get('location') };
  }),
);
const invalidLocalizedRoutes = localizedLiveChecks.filter(({ status, location }) => status !== 200 || location);

const defaultPrefixRedirects = await Promise.all(
  ['/en', '/en/merge-pdf'].map(async (path) => {
    const response = await fetch(base + path, { redirect: 'manual' });
    return { path, status: response.status, location: response.headers.get('location') };
  }),
);
const invalidDefaultRedirects = defaultPrefixRedirects.filter(({ status }) => status < 300 || status >= 400);

const noindexInSitemap = [...noindexPaths].filter((path) => {
  const escaped = path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`${escaped}</loc>`).test(xml);
});

const knownStatuses = new Map(results.map((page) => [page.path, page.status]));
const brokenLinks = [];
const linkArray = [...links];
for (let i = 0; i < linkArray.length; i += BATCH_SIZE) {
  const chunk = linkArray.slice(i, i + BATCH_SIZE);
  const statuses = await Promise.all(
    chunk.map(async (p) => ({
      path: p,
      status: knownStatuses.get(p) ?? (await fetch(base + p)).status,
    })),
  );
  for (const item of statuses) {
    if (item.status >= 400) brokenLinks.push(item);
  }
}

const duplicateMetadata = pageMetadata
  .filter((page, i) =>
    pageMetadata.slice(0, i).some((other) => page.title === other.title || page.description === other.description),
  )
  .map((page) => page.path);

const summary = {
  base,
  brokenLinks,
  duplicateMetadata,
  internalTargets: links.size,
  checkedAt: new Date().toISOString(),
  pages: results.length,
  failures: results.filter((r) => r.issues.length),
  sitemapStatus: sitemapResponse.status,
  sitemapUrlCount: (xml.match(/<loc>/g) || []).length,
  noindexInSitemap,
  withdrawnInSitemap: /(?:zip-to-(?:rar|iso)|ig-downloader|fb-video|snapchat)/.test(xml),
  localizedLiveChecks,
  invalidLocalizedRoutes,
  defaultPrefixRedirects,
  invalidDefaultRedirects,
  blocksRenderingAssets: /Disallow: \/(_next|wasm)/.test(robots),
  publisherVerified: adsTxt.includes('pub-1504999187644497'),
  retiredApiStatus: retiredApiResponse.status,
  results,
};

writeFileSync('/tmp/adsense-http-audit.json', JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ ...summary, results: undefined }, null, 2));

if (
  summary.brokenLinks.length ||
  summary.duplicateMetadata.length ||
  summary.failures.length ||
  summary.noindexInSitemap.length ||
  summary.withdrawnInSitemap ||
  invalidLocalizedRoutes.length ||
  invalidDefaultRedirects.length ||
  summary.blocksRenderingAssets ||
  !summary.publisherVerified ||
  summary.retiredApiStatus !== 410
) {
  process.exitCode = 1;
}
