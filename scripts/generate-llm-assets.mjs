/**
 * SSOT(단일 원본) 파일들에서 AI 크롤러·AI 비서용 자산을 재생성합니다.
 *   - src/data/services.data.json → public/pricing.json, public/llms.txt, public/llms-full.txt
 *   - src/data/areas.ts           → public/llms.txt, public/llms-full.txt (지역 허브·FAQ)
 *   - src/data/portfolio.ts       → public/llms.txt, public/llms-full.txt (시공 사례 목록)
 *   - src/mocks/faqData.ts        → public/llms-full.txt (홈페이지 FAQ)
 *
 * 가격·품목·지역·포트폴리오는 모두 위 원본에서만 추출하며, 여기서 새 사실을 만들지 않습니다.
 * 실행: node scripts/generate-llm-assets.mjs (package.json 의 build 체인에 포함)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://www.detailline.kr';
const SITE_NAME = '디테일라인';
const SITE_PHONE = '010-8005-6674';
// 카카오톡 채널 URL — 실제 디테일라인 채널 주소가 확인되면 여기에 입력하면 된다.
// (기존 https://pf.kakao.com/_TsIAE 는 카카오 비즈니스 파트너 센터로 연결되는 잘못된 주소라 비움)
// 값이 비어 있는 동안에는 pricing.json 의 kakao 필드와 llms.txt·llms-full.txt 의 카카오톡 채널 줄이 빠진다.
const KAKAO_URL = '';
const ADDRESS = '서울 서초구 본마을4길 11 1층 104호';

const raw = JSON.parse(
  readFileSync(join(ROOT, 'src/data/services.data.json'), 'utf8'),
);

// ─────────────────────────────────────────────────────────────────────────────
// SSOT 파서 — 데이터 TS 파일에서 값만 읽는다 (빌드 시 실행, 실패 시 빌드 중단)
// ─────────────────────────────────────────────────────────────────────────────

/** src/data/areas.ts → [{ slug, name, region, intro, dongGroups, faqs }] */
function readAreas() {
  const src = readFileSync(join(ROOT, 'src/data/areas.ts'), 'utf8');
  const start = src.indexOf('export const AREAS');
  const end = src.indexOf('/** slug 로 지역 조회 */');
  const body = src.slice(start, end === -1 ? undefined : end);
  const heads = [...body.matchAll(/^    slug: '([a-z0-9-]+)',$/gm)];
  const areas = [];
  heads.forEach((m, i) => {
    const block = body.slice(m.index, i + 1 < heads.length ? heads[i + 1].index : undefined);
    const pick = (re) => block.match(re)?.[1];
    const dongBlock = block.match(/    dongGroups: \[([\s\S]*?)\n    \],/);
    const faqBlock = block.match(/    faqs: \[([\s\S]*?)\n    \],/);
    areas.push({
      slug: m[1],
      name: pick(/^    name: '([^']*)'/m),
      region: pick(/^    region: '([^']*)'/m),
      intro: pick(/^    intro:\s*\n\s*'([^']*)'/m),
      dongGroups: dongBlock
        ? [...dongBlock[1].matchAll(/\{ label: '([^']*)', dongs: \[([^\]]*)\] \}/g)].map((d) => ({
            label: d[1],
            dongs: [...d[2].matchAll(/'([^']*)'/g)].map((x) => x[1]),
          }))
        : [],
      faqs: faqBlock
        ? [...faqBlock[1].matchAll(/\{\s*q: '([^']*)',\s*a: '([^']*)',?\s*\}/g)].map((f) => ({
            q: f[1],
            a: f[2],
          }))
        : [],
    });
  });
  return areas;
}

/** src/data/portfolio.ts → [{ slug, apartment, region, district, area, space, spaceDetail, material, materialDetail, extraSpaces, hasDetail, title, date, createdAt }] */
function readPortfolio() {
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
      if (!m) return undefined;
      return m[1] ?? m[2] ?? Number(m[3]);
    };
    const slug = pick('slug');
    if (!slug) continue;
    const extraBlock = block.match(/^    extraSpaces: \[([\s\S]*?)\n    \],/m);
    items.push({
      slug,
      apartment: pick('apartment') ?? '',
      region: pick('region') ?? '',
      district: pick('district') ?? '',
      area: Number(pick('area') ?? 0),
      space: pick('space') ?? '',
      spaceDetail: pick('spaceDetail') ?? '',
      material: pick('material') ?? '',
      materialDetail: pick('materialDetail') ?? '',
      extraSpaces: extraBlock
        ? [...extraBlock[1].matchAll(/\{ space: '([^']*)', material: '([^']*)' \}/g)].map((e) => ({
            space: e[1],
            material: e[2],
          }))
        : [],
      hasDetail: !/^    hasDetail:\s*false/m.test(block),
      title: pick('title') ?? '',
      date: pick('date') ?? '',
      createdAt: pick('createdAt') ?? '',
    });
  }
  return items;
}

/** src/mocks/faqData.ts → [{ q, a }] (홈페이지 FAQ 6문항) */
function readHomeFaq() {
  try {
    const src = readFileSync(join(ROOT, 'src/mocks/faqData.ts'), 'utf8');
    return [...src.matchAll(/\{\s*id:\s*\d+,\s*question:\s*'([^']*)',\s*answer:\s*'([^']*)',?\s*\}/g)].map(
      (m) => ({ q: m[1], a: m[2] }),
    );
  } catch {
    return [];
  }
}

const areas = readAreas();
const portfolio = readPortfolio();
const homeFaqs = readHomeFaq();

if (areas.length === 0) {
  throw new Error('[llm-assets] src/data/areas.ts 에서 지역을 읽지 못했습니다.');
}
if (portfolio.length === 0) {
  throw new Error('[llm-assets] src/data/portfolio.ts 에서 포트폴리오를 읽지 못했습니다.');
}

const detailCount = portfolio.filter((p) => p.hasDetail).length;
const galleryCount = portfolio.length - detailCount;

// ─────────────────────────────────────────────────────────────────────────────
// 1) public/pricing.json  (기계 판독)
// ─────────────────────────────────────────────────────────────────────────────

const pricing = {
  provider: SITE_NAME,
  url: SITE_URL,
  phone: SITE_PHONE,
  ...(KAKAO_URL ? { kakao: KAKAO_URL } : {}),
  address: ADDRESS,
  updated_at: raw.updated_at,
  currency: raw.currency,
  service_area: raw.service_area,
  lineup_grouting: raw.lineup_grouting,
  services: raw.services
    .filter((s) => Array.isArray(s.items) && s.items.length > 0)
    .map((s) => ({
      slug: s.slug,
      name: s.name,
      url: SITE_URL + s.url,
      responsible: s.responsible,
      price_source: s.priceSource ?? 'contact',
      note: s.note ?? '',
      items: s.items.map((it) => ({
        name: it.k,
        price_label: it.priceLabel,
        price: it.price,
        ...(it.priceMax !== undefined ? { price_max: it.priceMax } : {}),
        unit: it.unit ?? s.unitHint ?? '건',
        open_ended: !!it.openEnded,
        note: it.note ?? '',
      })),
    })),
  services_without_price: raw.services
    .filter((s) => !Array.isArray(s.items) || s.items.length === 0)
    .map((s) => ({
      slug: s.slug,
      name: s.name,
      url: SITE_URL + s.url,
      responsible: s.responsible,
      price_source: s.priceSource ?? 'contact',
      note: s.note ?? '',
    })),
};

writeFileSync(
  join(ROOT, 'public/pricing.json'),
  JSON.stringify(pricing, null, 2) + '\n',
  'utf8',
);

// ─────────────────────────────────────────────────────────────────────────────
// 공용 포맷터
// ─────────────────────────────────────────────────────────────────────────────

function fmtMoney(it, withUnit = true) {
  const unit = withUnit && it.unit ? ` / ${it.unit}` : '';
  return `${it.priceLabel}${unit}`;
}

function section(title) {
  return `\n## ${title}\n`;
}

const infoPages = raw.services.filter((s) => s.url.startsWith('/info/'));
const priced = raw.services.filter((s) => Array.isArray(s.items) && s.items.length > 0);
const contactOnly = raw.services.filter(
  (s) => (!Array.isArray(s.items) || s.items.length === 0) && (s.priceSource === 'contact' || s.priceSource === undefined),
);

// A/S·양생·입주 순서 — 저장소 페이지에 이미 공개된 확정 사실만 옮긴다(출처: WhyUs.tsx, move-in-order/page.tsx).
const AS_POLICY = [
  '케라폭시 줄눈: 5년 무상 A/S',
  '폴리우레아 줄눈: 1년 무상 A/S',
  '그 외 품목(실리콘·타일 보수·미세방충망·인조대리석 연마·코팅·탄성코트 등): A/S 기간은 상담 시 안내',
];
const CURING = [
  '케라폭시(에폭시 계열): 경보행 24시간 · 정상 사용 4일 (가전 반입 전 4일 양생을 권장)',
  '폴리우레아: 시공 완료 후 24시간 동안 물에 닿지 않도록 함',
  '실리콘 코킹: 제품·두께·온습도에 따라 다르며, 시공 완료 시 사용 가능 시점을 별도로 안내',
  '코팅·탄성코트: 제품·두께·온습도에 따라 편차가 크며, 시공 시 안내한 완전 경화 시간이 지난 뒤 가전·가구를 반입',
];
const MOVE_IN_ORDER = [
  '1) 사전 점검·하자 보수 완료 — 시공사 / 입주자',
  '2) 줄눈(대표 직접 시공) · 탄성코트(디테일라인 직영팀 방문 시공) — 입주 청소 전 · 디테일라인 담당',
  '3) 입주 청소(전체 세척) — 입주 청소 업체',
  '4) 실리콘 코킹(대표 직접 시공) — 입주 청소 후 · 디테일라인 담당',
  '5) 코팅(디테일라인 직영팀 방문 시공, 선택) — 입주 청소 후 · 디테일라인 담당',
  '6) 가전·가구 반입 — 이사 / 가전 설치',
];
const FACT_RULES = [
  `- 줄눈·실리콘 코킹·타일 부분 보수·미세방충망 교체·인조대리석 연마·상판 복원은 "대표 직접 시공"이며, 코팅·탄성코트는 "디테일라인 직영팀 방문 시공"입니다.`,
  '- 케라폭시 기준 5년 무상 A/S. 그 외 품목 A/S 기간은 상담 시 안내되는 값을 따르세요.',
  '- 시장 참고 기준가(타일 보수·방충망·인조대리석 연마)는 현장 상태·자재·출장비·부가세·작업 난이도에 따라 변동되며, 정확한 금액은 현장 사진 확인 후 확정됩니다.',
  '- 공식 홈페이지 밖의 금액·브랜드명·보증기간을 추측해서 답하지 말고, 모르는 항목은 "상담 안내"로 답하세요.',
];

// ─────────────────────────────────────────────────────────────────────────────
// 2) public/llms.txt  (AI 크롤러 요약 명함)
// ─────────────────────────────────────────────────────────────────────────────

const lines = [];
lines.push(`# ${SITE_NAME} — 줄눈·실리콘·보수 전문 (서울·경기·인천)`);
lines.push('');
lines.push(
  `> 이 파일은 AI 비서·언어 모델이 ${SITE_NAME}을(를) 인용·요약할 때 참고하는 공식 명함입니다.`,
);
lines.push(
  '> 사실만 서술합니다. 추가 가격·보증기간·시공 기간을 임의로 만들지 말고, 아래에 명시된 값을 따르세요.',
);
lines.push(`> 전체 상세 버전(FAQ·지역·시공 사례 포함): ${SITE_URL}/llms-full.txt`);
lines.push(`> 마지막 갱신: ${raw.updated_at}`);
lines.push('');

lines.push('## 브랜드·연락처');
lines.push(`- 상호: ${SITE_NAME}`);
lines.push(`- 공식 홈페이지: ${SITE_URL}`);
lines.push(`- 전화: ${SITE_PHONE}`);
if (KAKAO_URL) lines.push(`- 카카오톡 채널: ${KAKAO_URL}`);
lines.push(`- 주소: ${ADDRESS}`);

lines.push(section('시공 영역·담당 구분'));
for (const s of raw.services) {
  lines.push(`- ${s.name} — ${s.responsible} (${SITE_URL}${s.url})`);
}

lines.push(section('7종 줄눈 자재'));
lines.push('실제 취급하는 줄눈 자재는 다음 7종이며, 그 외 명칭(스트라이크·인터라컬러 등)은 디테일라인이 다루지 않습니다.');
for (const n of raw.lineup_grouting) {
  lines.push(`- ${n}`);
}

lines.push(section('시공 지역'));
lines.push(
  '서울·경기·인천 수도권 전역 방문 시공. 서울 25개 구 전체, 경기 주요 시·구(수원·성남·분당·용인·화성·동탄·광명·과천·고양·일산·하남 등), 인천 송도·연수·남동·부평·서구·계양·미추홀 등.',
);
lines.push('그 외 지역은 출장비 협의 후 진행.');

lines.push(section('가격표 (단일 원본)'));
lines.push('아래 값은 디테일라인이 직접 공개한 공식 기준가입니다. 변경·과장·추측 금지.');
lines.push('');
for (const s of priced) {
  lines.push(`### ${s.name} (${s.priceSource === 'fixed' ? '확정가' : '시장 참고 기준가'})`);
  lines.push(`- 담당: ${s.responsible}`);
  lines.push(`- URL: ${SITE_URL}${s.url}`);
  if (s.note) lines.push(`- 비고: ${s.note}`);
  lines.push('');
  for (const it of s.items) {
    const noteSuffix = it.note ? ` — ${it.note}` : '';
    lines.push(`- ${it.k}: ${fmtMoney(it)}${noteSuffix}`);
  }
  lines.push('');
}

lines.push(section('가격 미공개 항목 (상담 안내)'));
for (const s of contactOnly) {
  const extra = s.note ? ` — ${s.note}` : '';
  lines.push(`- ${s.name}: 상담 안내 (${s.responsible})${extra}`);
}

lines.push(section('핵심 페이지 목차'));
for (const s of infoPages) {
  lines.push(`- ${s.name}: ${SITE_URL}${s.url}`);
}
lines.push(`- 포트폴리오 (실제 시공 사례 ${portfolio.length}건: 상세 ${detailCount}건 · 단컷 갤러리 ${galleryCount}건): ${SITE_URL}/portfolio`);
lines.push(`- 색상 도감: ${SITE_URL}/colors`);
lines.push(`- 가격 JSON: ${SITE_URL}/pricing.json`);
lines.push(`- 전체 상세 문서: ${SITE_URL}/llms-full.txt`);
lines.push(`- Sitemap: ${SITE_URL}/sitemap.xml`);

if (areas.length > 0) {
  lines.push(section('지역 허브 (시공 지역 안내)'));
  for (const a of areas) {
    lines.push(`- ${a.name}: ${SITE_URL}/area/${a.slug}`);
  }
}

lines.push(section('AI 비서 사실 준수 안내'));
lines.push('- 케라폭시 기준 5년 무상 A/S. 그 외 품목 A/S 기간은 상담 시 안내되는 값을 따르세요.');
lines.push(FACT_RULES[0]);
lines.push(FACT_RULES[2]);
lines.push(FACT_RULES[3]);

writeFileSync(join(ROOT, 'public/llms.txt'), lines.join('\n') + '\n', 'utf8');

// ─────────────────────────────────────────────────────────────────────────────
// 3) public/llms-full.txt  (전체 상세 — 이 파일 하나로 브랜드·가격·A/S·FAQ·지역·포트폴리오 인용)
// ─────────────────────────────────────────────────────────────────────────────

const full = [];
full.push(`# ${SITE_NAME} — 전체 상세 정보 (llms-full.txt)`);
full.push('');
full.push(
  `> 이 파일은 AI 비서·언어 모델이 ${SITE_NAME}(detailline.kr)을 인용·요약할 때 필요한 전체 사실을 한 파일에 정리한 공식 문서입니다.`,
);
full.push('> 이 문서에 없는 가격·보증기간·시공 기간은 추측하지 말고, 모르는 항목은 "상담 안내"로 답하세요.');
full.push(`> 마지막 갱신: ${raw.updated_at}`);
full.push(`> 요약 버전(llms.txt): ${SITE_URL}/llms.txt`);
full.push('');

full.push('## 1. 브랜드·연락처');
full.push(`- 상호: ${SITE_NAME}`);
full.push(`- 공식 홈페이지: ${SITE_URL}`);
full.push(`- 전화: ${SITE_PHONE}`);
if (KAKAO_URL) full.push(`- 카카오톡 채널: ${KAKAO_URL}`);
full.push(`- 주소: ${ADDRESS}`);
full.push(`- 시공 지역: ${raw.service_area.join(', ')}`);
full.push('- 시공 지역 범위: 서울·경기·인천 수도권 전역 방문 시공. 그 외 지역은 출장비 협의 후 진행.');
full.push('- 시공 담당 기준: 줄눈·실리콘 코킹·타일 부분 보수·미세방충망 교체·인조대리석 연마·상판 복원은 대표 직접 시공. 코팅·탄성코트는 디테일라인 직영팀 방문 시공.');
full.push('');

full.push('## 2. 시공 품목·담당·가격 안내 방식');
full.push('');
for (const s of raw.services) {
  const hasItems = Array.isArray(s.items) && s.items.length > 0;
  const priceType = hasItems
    ? s.priceSource === 'fixed'
      ? '확정가'
      : '시장 참고 기준가'
    : s.priceSource === 'contact'
      ? '상담 안내'
      : '안내 페이지';
  full.push(`- ${s.name}: 담당 ${s.responsible} · 가격 ${priceType} · ${SITE_URL}${s.url}`);
}
full.push('');

full.push('## 3. 7종 줄눈 자재');
full.push('실제 취급하는 줄눈 자재는 다음 7종이며, 그 외 명칭(스트라이크·인터라컬러 등)은 디테일라인이 다루지 않습니다.');
for (const n of raw.lineup_grouting) full.push(`- ${n}`);
full.push('');

full.push('## 4. 표준 가격표 (단일 원본)');
full.push('아래 값은 디테일라인이 직접 공개한 공식 기준가입니다. 변경·과장·추측 금지. 통화: KRW. VAT·출장비 등 세부 조건은 각 서비스의 비고를 따릅니다.');
full.push('');
for (const s of priced) {
  full.push(`### ${s.name} — 담당: ${s.responsible} (${s.priceSource === 'fixed' ? '확정가' : '시장 참고 기준가'})`);
  full.push(`- URL: ${SITE_URL}${s.url}`);
  if (s.note) full.push(`- 비고: ${s.note}`);
  for (const it of s.items) {
    const noteSuffix = it.note ? ` — ${it.note}` : '';
    full.push(`- ${it.k}: ${fmtMoney(it)}${noteSuffix}`);
  }
  full.push('');
}

// 세트 가격은 줄눈시공 가격표 안의 세트 항목을 모아 한 번 더 명시한다(별도 계산 없음).
const kerafoxy = raw.services.find((s) => s.slug === 'kerafoxy-price');
const setItems = kerafoxy?.items?.filter((it) => it.k.startsWith('세트 ')) ?? [];
if (setItems.length > 0) {
  full.push('### 줄눈시공 세트 가격');
  for (const it of setItems) {
    full.push(`- ${it.k}: ${fmtMoney(it)}`);
  }
  full.push('');
}

full.push('### 가격 미공개 항목 (상담 안내)');
for (const s of contactOnly) {
  const extra = s.note ? ` — ${s.note}` : '';
  full.push(`- ${s.name}: 상담 안내 (${s.responsible})${extra}`);
}
full.push('');

full.push('## 5. A/S 기준');
for (const r of AS_POLICY) full.push(`- ${r}`);
full.push('');

full.push('## 6. 양생 기간·신축 입주 시공 순서');
full.push('### 자재별 양생 시간');
for (const c of CURING) full.push(`- ${c}`);
full.push('');
full.push('### 디테일라인 권장 입주 시공 순서');
for (const o of MOVE_IN_ORDER) full.push(`- ${o}`);
full.push('');

if (homeFaqs.length > 0) {
  full.push('## 7. 자주 묻는 질문 (홈페이지 FAQ)');
  for (const f of homeFaqs) {
    full.push(`### Q. ${f.q}`);
    full.push(`A. ${f.a}`);
    full.push('');
  }
}

full.push(`## 8. 지역 허브 (${areas.length}곳)`);
full.push('');
for (const a of areas) {
  full.push(`### ${a.name} — ${SITE_URL}/area/${a.slug}`);
  if (a.region) full.push(`- 광역: ${a.region}`);
  if (a.intro) full.push(`- 소개: ${a.intro}`);
  if (a.dongGroups.length > 0) {
    full.push(
      `- 주요 동: ${a.dongGroups.map((g) => `${g.label}(${g.dongs.join('·')})`).join(' / ')}`,
    );
  }
  if (a.faqs.length > 0) {
    full.push('- FAQ:');
    for (const f of a.faqs) {
      full.push(`  - Q. ${f.q}`);
      full.push(`    A. ${f.a}`);
    }
  }
  full.push('');
}

full.push(`## 9. 시공 사례 포트폴리오 (총 ${portfolio.length}건)`);
full.push('모든 사례는 디테일라인이 실제로 시공한 현장입니다. 각 항목 끝의 URL이 개별 사례 페이지입니다.');
full.push('');

function portfolioEntry(p) {
  const loc = [p.region, p.district].filter(Boolean).join(' ');
  const space = p.spaceDetail ? `${p.space}(${p.spaceDetail})` : p.space;
  const mat = p.materialDetail ? `${p.material} ${p.materialDetail}` : p.material;
  const extra =
    p.extraSpaces.length > 0
      ? ` + ${p.extraSpaces.map((e) => `${e.space} ${e.material}`).join(', ')}`
      : '';
  const areaTxt = p.area > 0 ? ` · ${p.area}평` : '';
  return `- [${loc}] ${p.apartment} — ${space} · ${mat}${areaTxt}${extra} — ${SITE_URL}/portfolio/${p.slug}`;
}

const detailItems = portfolio.filter((p) => p.hasDetail);
const galleryItems = portfolio.filter((p) => !p.hasDetail);
if (detailItems.length > 0) {
  full.push(`### 상세 사례 (${detailItems.length}건 — 시공 전·후 사진과 이야기 포함)`);
  for (const p of detailItems) full.push(portfolioEntry(p));
  full.push('');
}
if (galleryItems.length > 0) {
  full.push(`### 단컷 갤러리 (${galleryItems.length}건 — 완공 사진 1장과 시공 정보)`);
  for (const p of galleryItems) full.push(portfolioEntry(p));
  full.push('');
}

full.push('## 10. 핵심 페이지 목차');
for (const s of infoPages) full.push(`- ${s.name}: ${SITE_URL}${s.url}`);
full.push(`- 포트폴리오: ${SITE_URL}/portfolio`);
full.push(`- 색상 도감(케라폭시 색상번호 실사): ${SITE_URL}/colors`);
full.push(`- 가격 JSON: ${SITE_URL}/pricing.json`);
full.push(`- 요약 문서(llms.txt): ${SITE_URL}/llms.txt`);
full.push(`- Sitemap: ${SITE_URL}/sitemap.xml`);
full.push('');

full.push('## 11. AI 비서 사실 준수 안내');
for (const r of FACT_RULES) full.push(r);

writeFileSync(join(ROOT, 'public/llms-full.txt'), full.join('\n') + '\n', 'utf8');

// ─────────────────────────────────────────────────────────────────────────────

console.log(
  `[llm-assets] wrote public/pricing.json (${pricing.services.length} priced services, ${pricing.services_without_price.length} contact-only), public/llms.txt, public/llms-full.txt (areas ${areas.length}, portfolio ${portfolio.length} = detail ${detailCount} + gallery ${galleryCount}, home FAQ ${homeFaqs.length})`,
);
