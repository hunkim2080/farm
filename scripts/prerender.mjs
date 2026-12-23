/**
 * 프리렌더링: 빌드된 SPA(out/)를 헤드리스 크로미움으로 열어
 * 모든 라우트의 완성 HTML을 스냅샷으로 저장한다. (네이버 등 JS 미실행 봇 대응)
 *
 * 설계 원칙: 어떤 단계가 실패해도 배포는 살린다 (exit 0, SPA 그대로 서빙).
 * 실행: vite build 이후 `node scripts/prerender.mjs`
 * 로컬 테스트: PRERENDER_CHROMIUM=/path/to/chrome node scripts/prerender.mjs
 */
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'out');
const PORT = 4173;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.xml': 'application/xml',
  '.txt': 'text/plain', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
};

function collectRoutes() {
  const routes = [
    '/', '/portfolio', '/colors', '/privacy',
    '/info/kerafoxy', '/info/kerafoxy-price', '/info/kerafoxy-product',
    '/info/comparison', '/info/why-grout', '/info/polyurea',
    '/info/move-in-order', '/info/silicone',
    '/info/tile-repair', '/info/insect-screen', '/info/countertop-polishing',
  ];
  const dataTs = readFileSync(join(ROOT, 'src/data/portfolio.ts'), 'utf8');
  const matches = [...dataTs.matchAll(/slug:\s*["']([a-z0-9-]+)["']/g)];
  matches.forEach((m) => {
    // 상세 6건 + 단컷 38건 모두 개별 /portfolio/:slug 페이지로 프리렌더
    routes.push(`/portfolio/${m[1]}`);
  });
  // /area/:slug — src/data/areas.ts 에서 추출 (지역 추가 시 areas.ts 만 수정)
  const areasTs = readFileSync(join(ROOT, 'src/data/areas.ts'), 'utf8');
  const areaMatches = [...areasTs.matchAll(/slug:\s*["']([a-z0-9-]+)["']/g)];
  areaMatches.forEach((m) => {
    routes.push(`/area/${m[1]}`);
  });
  return [...new Set(routes)];
}

function startServer(template) {
  const server = createServer((req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      const safe = normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
      const filePath = join(OUT, safe);
      if (safe !== '/' && existsSync(filePath) && extname(filePath)) {
        res.writeHead(200, { 'content-type': MIME[extname(filePath).toLowerCase()] || 'application/octet-stream' });
        res.end(readFileSync(filePath));
        return;
      }
    } catch { /* fallthrough to SPA */ }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(template); // SPA 폴백은 항상 원본 템플릿 (스냅샷 덮어쓰기와 무관)
  });
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

async function launchBrowser() {
  const { chromium } = await import('playwright-core');
  if (process.env.PRERENDER_CHROMIUM) {
    // 로컬 검증용 실행 파일 — 샌드박스 없는 컨테이너에서도 뜨도록 인자 지정
    return chromium.launch({
      executablePath: process.env.PRERENDER_CHROMIUM,
      args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
    });
  }
  // Vercel(Amazon Linux) 빌드 환경: 서버리스용 크로미움 사용 (시스템 라이브러리 내장)
  const sparticuz = (await import('@sparticuz/chromium')).default;
  return chromium.launch({
    executablePath: await sparticuz.executablePath(),
    args: sparticuz.args,
    headless: true,
  });
}

async function main() {
  const templatePath = join(OUT, 'index.html');
  if (!existsSync(templatePath)) throw new Error('out/index.html 없음 — vite build 먼저');
  const template = readFileSync(templatePath, 'utf8');

  const routes = collectRoutes();
  console.log(`[prerender] 라우트 ${routes.length}개`);

  const server = await startServer(template);
  const browser = await launchBrowser();
  // Vercel(@sparticuz/chromium)은 --single-process로 뜨므로 페이지 1장을 재사용한다.
  // (페이지를 여러 장 열면 두 번째 페이지부터 이전 라우트 DOM이 그대로 나오는 문제가 있었음)
  const makePage = () => browser.newPage({ viewport: { width: 1280, height: 900 } });
  let page = await makePage();

  let ok = 0;
  const failed = [];
  for (const route of routes) {
    let settled = false;
    let failReason = '알 수 없음';
    for (let attempt = 1; attempt <= 2 && !settled; attempt += 1) {
      try {
        await page.goto(`http://127.0.0.1:${PORT}${route}`, { waitUntil: 'domcontentloaded', timeout: 30000 });
        // 53개 라우트 빌드 타임아웃 방지 — 고정 대기 대신 본문·JSON-LD가 붙는 즉시 스냅샷
        await page.waitForFunction(
          () => (document.getElementById('root')?.innerText || '').trim().length > 50,
          null,
          { timeout: 8000 }
        ).catch(() => {});
        if (route.startsWith('/portfolio') || route === '/colors') {
          await page.waitForFunction(
            () => document.querySelectorAll('script[type="application/ld+json"]').length > 0,
            null,
            { timeout: 3000 }
          ).catch(() => {});
        }
        const state = await page.evaluate(() => ({
          pathname: location.pathname,
          hasContent: (document.getElementById('root')?.innerText || '').trim().length > 50,
          jsonLd: document.querySelectorAll('script[type="application/ld+json"]').length,
        }));
        // 다른 라우트의 스냅샷이 잘못 저장되지 않도록 현재 경로를 반드시 확인
        if (state.pathname !== route) {
          failReason = `경로 불일치 — 실제 ${state.pathname}`;
          break;
        }
        if (!state.hasContent) {
          failReason = '본문 없음';
          break;
        }
        if (state.jsonLd === 0) {
          console.warn(`[prerender] JSON-LD 없음: ${route}`);
        }
        let html = await page.content();
        if (!html.toLowerCase().startsWith('<!doctype')) html = '<!DOCTYPE html>\n' + html;
        html = html.replace('<html', '<!-- prerendered --><html');
        const dest = route === '/' ? templatePath : join(OUT, route.slice(1), 'index.html');
        mkdirSync(dirname(dest), { recursive: true });
        writeFileSync(dest, html);
        ok += 1;
        settled = true;
        console.log(`[prerender] OK ${route} (jsonld ${state.jsonLd})`);
      } catch (e) {
        // 렌더러 크래시 등으로 페이지가 죽었으면 하나 새로 열고 한 번 더 시도
        failReason = e.message;
        await page.close().catch(() => {});
        try { page = await makePage(); } catch { /* 브라우저 자체 종료 시 다음 루프에서 실패 처리 */ }
      }
    }
    if (!settled) {
      failed.push(route);
      console.warn(`[prerender] 실패(계속 진행): ${route} — ${failReason}`);
    }
  }

  await page.close().catch(() => {});
  await browser.close();
  server.close();
  console.log(`[prerender] 완료: ${ok}/${routes.length}`);
  if (failed.length) console.warn(`[prerender] 실패 라우트(${failed.length}): ${failed.join(', ')}`);
  if (ok === 0) throw new Error('스냅샷 0개 — 프리렌더 미적용 상태로 배포');
}

main().catch((e) => {
  console.warn(`[prerender] 전체 실패 — SPA 그대로 배포함: ${e.message}`);
  process.exit(0); // 배포는 살린다
});
