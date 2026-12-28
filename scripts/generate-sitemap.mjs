/**
 * public/sitemap.xml 자동 생성기 — SSOT에서 공개 URL을 빠짐없이 수집한다.
 *   - src/data/portfolio.ts → /portfolio(허브) + /portfolio/:slug (모든 사례)
 *   - src/data/areas.ts     → /area/:slug (모든 지역 허브)
 *   - 정보 페이지·정적 페이지는 아래 INFO_PAGES / STATIC_PAGES 에서 관리
 *
 * 새 포트폴리오·지역을 데이터 파일에 추가하면 npm run build 시 자동으로 sitemap에 반영됩니다.
 * 실행: node scripts/generate-sitemap.mjs (package.json 의 build 체인에 포함)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://www.detailline.kr';

// 정보 페이지 — lastmod는 해당 페이지 내용을 마지막으로 수정한 날짜.
const INFO_PAGES = [
  { path: '/info/why-grout', lastmod: '2026-05-29' },
  { path: '/info/kerafoxy', lastmod: '2026-12-28' },
  { path: '/info/polyurea', lastmod: '2026-12-28' },
  { path: '/info/kerafoxy-product', lastmod: '2026-05-29' },
  { path: '/info/kerafoxy-price', lastmod: '2026-05-29' },
  { path: '/info/comparison', lastmod: '2026-05-29' },
  { path: '/info/move-in-order', lastmod: '2026-12-28' },
  { path: '/info/silicone', lastmod: '2026-12-28' },
  { path: '/info/tile-repair', lastmod: '2026-12-28' },
  { path: '/info/insect-screen', lastmod: '2026-12-28' },
  { path: '/info/countertop-polishing', lastmod: '2026-12-28' },
];

// 단독 정적 페이지 (홈·색상 도감·개인정보처리방침)
const STATIC_PAGES = [
  { path: '/', lastmod: '2026-05-29', changefreq: 'weekly', priority: '1.0' },
  { path: '/colors', lastmod: '2026-12-22', changefreq: 'weekly', priority: '0.8' },
  { path: '/privacy', lastmod: '2026-05-29', changefreq: 'yearly', priority: '0.2' },
];

/** src/data/areas.ts → slug[] */
function readAreaSlugs() {
  const src = readFileSync(join(ROOT, 'src/data/areas.ts'), 'utf8');
  const start = src.indexOf('export const AREAS');
  const end = src.indexOf('/** slug 로 지역 조회 */');
  const body = src.slice(start, end === -1 ? undefined : end);
  return [...body.matchAll(/^    slug: '([a-z0-9-]+)',$/gm)].map((m) => m[1]);
}

/** src/data/portfolio.ts → [{ slug, lastmod }] */
function readPortfolioMeta() {
  const src = readFileSync(join(ROOT, 'src/data/portfolio.ts'), 'utf8');
  const start = src.indexOf('export const PORTFOLIO_ITEMS');
  const end = src.indexOf('dl-bot:insert');
  const body = src.slice(start, end === -1 ? undefined : end);
  // 최상위 사례 객체의 닫힘은 정확히 "  }," (2칸 들여쓰기) 한 줄이다.
  const chunks = body.split(/\n  \},\n/);
  const items = [];
  for (const block of chunks) {
    const pick = (key) => {
      const m = block.match(new RegExp(`^    ${key}:\\s*(?:'([^']*)'|"([^"]*)"|(\\d+))`, 'm'));
      return m ? (m[1] ?? m[2] ?? m[3]) : undefined;
    };
    const slug = pick('slug');
    if (!slug) continue;
    // 상세 사례는 시공일(date), 단컷 갤러리는 등록일(createdAt)을 lastmod로 사용한다.
    const rawDate = pick('date') || pick('createdAt') || '';
    items.push({ slug, lastmod: String(rawDate).slice(0, 10) });
  }
  return items;
}

const areaSlugs = readAreaSlugs();
const portfolio = readPortfolioMeta();

if (areaSlugs.length === 0) {
  throw new Error('[sitemap] src/data/areas.ts 에서 지역을 읽지 못했습니다.');
}
if (portfolio.length === 0) {
  throw new Error('[sitemap] src/data/portfolio.ts 에서 포트폴리오를 읽지 못했습니다.');
}

const latestPortfolioDate = portfolio
  .map((p) => p.lastmod)
  .sort()
  .at(-1);

const entries = [];
const add = (path, lastmod, changefreq, priority) => {
  entries.push({ loc: `${SITE_URL}${path}`, lastmod, changefreq, priority });
};

add('/', STATIC_PAGES[0].lastmod, STATIC_PAGES[0].changefreq, STATIC_PAGES[0].priority);
for (const p of INFO_PAGES) add(p.path, p.lastmod, 'monthly', '0.8');
for (const slug of areaSlugs) add(`/area/${slug}`, '2026-12-28', 'monthly', '0.7');
add('/portfolio', latestPortfolioDate, 'weekly', '0.9');
add('/colors', STATIC_PAGES[1].lastmod, STATIC_PAGES[1].changefreq, STATIC_PAGES[1].priority);
for (const p of portfolio) add(`/portfolio/${p.slug}`, p.lastmod, 'monthly', '0.7');
add('/privacy', STATIC_PAGES[2].lastmod, STATIC_PAGES[2].changefreq, STATIC_PAGES[2].priority);

const locs = entries.map((e) => e.loc);
if (new Set(locs).size !== locs.length) {
  throw new Error('[sitemap] 중복 URL이 생성되었습니다.');
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.flatMap((e) => [
    '  <url>',
    `    <loc>${e.loc}</loc>`,
    `    <lastmod>${e.lastmod}</lastmod>`,
    `    <changefreq>${e.changefreq}</changefreq>`,
    `    <priority>${e.priority}</priority>`,
    '  </url>',
  ]),
  '</urlset>',
  '',
].join('\n');

writeFileSync(join(ROOT, 'public/sitemap.xml'), xml, 'utf8');

console.log(
  `[sitemap] wrote public/sitemap.xml (${entries.length} URLs: info ${INFO_PAGES.length}, area ${areaSlugs.length}, portfolio ${portfolio.length} + hub 1, static ${STATIC_PAGES.length})`,
);
