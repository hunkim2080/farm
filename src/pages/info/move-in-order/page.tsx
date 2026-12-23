import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../../components/feature/Navbar';
import Footer from '../../../components/feature/Footer';
import { useSeo } from '../../../lib/useSeo';
import { articleJsonLd, breadcrumbJsonLd, injectJsonLd } from '../../../lib/structuredData';
import { SITE_URL, PAGE_META } from '../../../lib/seo';
import { Events } from '../../../lib/analytics';

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const HERO_META = [
  { k: '대상', v: '신축 입주', small: '사전점검 ~ 가전 반입' },
  { k: '핵심', v: '순서', small: '되돌리기 어려움' },
  { k: '디테일라인', v: '3·4·5단계', small: '줄눈·실리콘·코팅 전 공정' },
  { k: 'A/S', v: '5년', small: '케라폭시 기준' },
];

interface Step {
  n: string;
  title: string;
  body: string;
  note?: string;
  responsible: string;
}

// 디테일라인 범위: 3단계(줄눈 · 직영팀) / 4단계(실리콘 코킹 · 대표 직접 시공) / 5단계(코팅·탄성코트 · 직영팀 방문 시공).
// 입주 청소·사전 점검 등 디테일라인 범위 밖 공정의 세부 시간·방법은 담당 업체 기준.
// 문구는 "일반적으로 ~로 진행한다" 수준으로만 쓰고,
// 단정적 수치는 확인된 자재(케라폭시·폴리우레아)만 사용.
const STEPS: Step[] = [
  {
    n: '01',
    title: '사전 점검 · 하자 보수 완료',
    body: '시공사의 사전 점검 기간에 타일 깨짐·수전 누수·방수 불량 같은 하자를 접수해 보수가 끝난 상태를 만듭니다. 줄눈·실리콘·코팅은 타일과 수전이 제자리에 있고 방수가 정상이라는 전제에서 시작합니다.',
    responsible: '시공사 / 입주자',
  },
  {
    n: '02',
    title: '입주 청소 (전체 세척)',
    body: '전체 바닥·타일·창틀의 공사 먼지와 보양재 잔여물을 걷어냅니다. 줄눈 시공 전에 타일 표면이 깨끗해야 자재가 제대로 부착됩니다. 청소 전에 줄눈을 시공하면 청소 과정에서 미경화 줄눈이 오염되거나 긁힐 수 있습니다.',
    responsible: '입주 청소 업체',
  },
  {
    n: '03',
    title: '줄눈 시공',
    body: '타일 사이 줄눈을 공간별 자재로 시공합니다. 디테일라인 기준으로 화장실·욕실은 케라폭시(에폭시 계열), 베란다·현관·외부 공간은 폴리우레아를 적용합니다. 자재별 양생 시간은 아래 섹션 02에서 정리합니다.',
    note: '디테일라인 직영팀 시공',
    responsible: '디테일라인 직영팀',
  },
  {
    n: '04',
    title: '실리콘 코킹',
    body: '걸레받이·방 테두리·문틀·창틀·벽-바닥 코너, 수전·세면대·욕조·싱크대 주변 등 움직임이 있는 틈을 실리콘으로 마감합니다. 줄눈이 경화된 후에 진행해야 접합부가 깔끔하게 정리되며, 기존 실리콘은 완전히 제거한 뒤 재시공합니다. 상세 범위는 /info/silicone 페이지에 정리되어 있습니다.',
    note: '디테일라인 대표 직접 시공',
    responsible: '디테일라인 대표 직접 시공',
  },
  {
    n: '05',
    title: '코팅 · 탄성코트 (선택)',
    body: '코팅과 베란다 벽·천장 탄성코트는 줄눈·실리콘이 완전히 경화된 뒤에 시공하는 마감 공정입니다. 두 공정 모두 디테일라인 직영팀이 방문해 시공하며, 경화 시간·적용 범위는 제품별로 달라 시공 전 안내를 따릅니다.',
    note: '디테일라인 직영팀 방문 시공',
    responsible: '디테일라인 직영팀 (해당 시)',
  },
  {
    n: '06',
    title: '가전·가구 반입',
    body: '모든 습식 공정이 완전 경화된 뒤 냉장고·세탁기·침대·소파 등 대형 가전·가구를 반입합니다. 경화가 끝나지 않은 상태에서 가전을 설치하면 줄눈·실리콘이 눌리거나 긁혀 재시공으로 이어질 수 있습니다.',
    responsible: '이사 / 가전 설치',
  },
];

interface CuringItem {
  k: string;
  material: string;
  body: string;
}

// 수치는 운영 가이드·제조사 기준 상 디테일라인이 확인한 것만.
// 실리콘·코팅·탄성코트는 제품/온습도별 차이가 커 단정적 표현을 피하고 "제품별 상이 / 안내 기준" 으로만.
const CURING: CuringItem[] = [
  {
    k: 'CR · 01',
    material: '케라폭시 (에폭시 계열)',
    body: '경보행 24시간 · 정상 사용 4일. 가전 반입 전 4일 양생을 권장합니다.',
  },
  {
    k: 'CR · 02',
    material: '폴리우레아',
    body: '시공 완료 후 24시간 동안 물에 닿지 않도록 합니다. 베란다·현관 등 비수계 공간에 적용됩니다.',
  },
  {
    k: 'CR · 03',
    material: '실리콘 코킹',
    body: '제품·두께·온습도에 따라 다릅니다. 디테일라인은 시공 완료 시 사용 가능 시점을 별도로 안내하며, 그 시간까지는 해당 라인에 물·하중이 닿지 않도록 합니다.',
  },
  {
    k: 'CR · 04',
    material: '코팅 · 탄성코트',
    body: '제품·두께·온습도에 따라 편차가 큽니다. 디테일라인 직영팀이 시공 시 안내한 완전 경화 시간이 지난 뒤 가전·가구를 들이세요.',
  },
];

interface Mistake {
  k: string;
  title: string;
  body: string;
}

const MISTAKES: Mistake[] = [
  {
    k: 'MS · 01',
    title: '청소 전에 줄눈을 먼저',
    body: '먼지·보양재 잔여물이 남은 상태에서 줄눈을 시공하면 부착이 나빠지고, 이후 청소 중 긁힘·오염이 생깁니다.',
  },
  {
    k: 'MS · 02',
    title: '줄눈 양생 중 가전 반입',
    body: '케라폭시는 정상 사용까지 4일이 걸립니다. 그 전에 세탁기·냉장고 등을 올리면 눌림·긁힘으로 재시공이 필요해질 수 있습니다.',
  },
  {
    k: 'MS · 03',
    title: '줄눈·실리콘 순서를 뒤바꿈',
    body: '실리콘을 먼저 쏘고 그 위에 줄눈을 시공하면 경계가 지저분해지고 들뜸·곰팡이의 원인이 됩니다.',
  },
  {
    k: 'MS · 04',
    title: '코팅을 먼저 올리고 줄눈 시공',
    body: '코팅을 먼저 시공하면 줄눈 자재의 접착이 약해집니다. 코팅·탄성코트는 줄눈·실리콘이 완전히 경화된 뒤에 진행합니다.',
  },
];

interface RelatedItem {
  idx: string;
  href: string;
  title: string;
  desc: string;
}

const RELATED: RelatedItem[] = [
  {
    idx: 'No. 01 · Why',
    href: '/info/why-grout',
    title: '줄눈시공 하는 이유',
    desc: '신축이든 노후든 줄눈이 필수인 이유와 미루면 생기는 문제.',
  },
  {
    idx: 'No. 02 · Silicone',
    href: '/info/silicone',
    title: '실리콘 코킹 시공',
    desc: '걸레받이·방 테두리·욕실·주방 실리콘 재시공 — 대표 직접 시공.',
  },
  {
    idx: 'No. 03 · Kerapoxy',
    href: '/info/kerafoxy',
    title: '케라폭시 줄눈이란?',
    desc: '화장실·욕실에 쓰이는 에폭시 계열 줄눈재의 특징과 장점.',
  },
  {
    idx: 'No. 04 · Polyurea',
    href: '/info/polyurea',
    title: '폴리우레아 줄눈',
    desc: '베란다·외부 공간에 적용하는 폴리우레아 자재 안내.',
  },
  {
    idx: 'No. 05 · Pricing',
    href: '/info/kerafoxy-price',
    title: '줄눈시공 가격 안내',
    desc: '평형별 표준 단가와 신축/구축 분리 안내.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────────────────────────────────────

function SecHead({
  num,
  ko,
  en,
  title,
  lede,
}: {
  num: string;
  ko: string;
  en: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
}) {
  return (
    <div className="sec-head">
      <div className="sec-bar">
        <span className="sec-n">{num}</span>
        <span className="sec-rule"></span>
        <span className="sec-lbl">
          <span className="sec-ko">{ko}</span>
          <span className="sec-en">{en}</span>
        </span>
      </div>
      <div className="sec-body">
        <h2 className="sec-title">{title}</h2>
        {lede && <p className="sec-lede">{lede}</p>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function MoveInOrderPage() {
  const navigate = useNavigate();

  useSeo();

  useEffect(() => {
    const pathname = '/info/move-in-order';
    const meta = PAGE_META[pathname];
    const url = `${SITE_URL}${pathname}`;

    const cleanupArticle = injectJsonLd(
      'article-jsonld',
      articleJsonLd({
        title: meta.title,
        description: meta.description,
        url,
        image: `${SITE_URL}/og_banner.jpg`,
        datePublished: '2026-12-23',
        dateModified: '2026-12-23',
      })
    );

    const cleanupCrumb = injectJsonLd(
      'breadcrumb-jsonld',
      breadcrumbJsonLd([
        { name: '홈', url: SITE_URL },
        { name: '줄눈 정보', url: `${SITE_URL}/#info` },
        { name: '신축 입주 시공 순서', url },
      ])
    );

    return () => {
      cleanupArticle();
      cleanupCrumb();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const goQuote = () => {
    navigate('/#calc');
    setTimeout(() => {
      const el = document.querySelector('#calc');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <div className="page">
      <Navbar />

      {/* ===== Hero ===== */}
      <header className="hero" data-screen-label="Hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-eyebrow hero-eyebrow-light">Grout Knowledge · 06</div>
          <h1 className="hero-title">
            신축 입주 시공 순서<em>,</em>
            <br />한 번 틀리면 <em>다시</em>.
          </h1>
          <p className="hero-lede">
            입주 청소 → 줄눈 → 실리콘 → 코팅·탄성코트 → 가전 반입.<br />
            순서를 지키면 양생도 안전하고 재시공도 없습니다.
          </p>
          <ul className="hero-meta">
            {HERO_META.map((m) => (
              <li key={m.k}>
                <span className="hero-meta-k">{m.k}</span>
                <span className="hero-meta-v">
                  {m.v} <small>{m.small}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* ===== Breadcrumb ===== */}
      <nav className="crumb" aria-label="현재 위치">
        <div className="container crumb-inner">
          <Link to="/" className="crumb-item">홈</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-item">줄눈 정보</span>
          <span className="crumb-sep">/</span>
          <span className="crumb-here">신축 입주 시공 순서</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="mo-intro-grid">
            <h2 className="mo-intro-title">
              순서가 <em>곧 품질</em>입니다.
            </h2>
            <div className="mo-intro-body">
              <p>
                신축 입주 시 줄눈·실리콘·코팅·가전 설치는 <b>되돌리기 어려운 공정</b>입니다.
                한 번 앉힌 가전을 들어내고 바닥 줄눈을 다시 시공하면 비용이 두 배가 됩니다.
              </p>
              <p>
                디테일라인은 이 중 <b>줄눈 시공(3단계 · 직영팀)</b>, <b>실리콘 코킹(4단계 · 대표 직접 시공)</b>,
                <b> 코팅·탄성코트(5단계 · 직영팀 방문 시공)</b>까지 세 공정을 한 곳에서 진행합니다.
                덕분에 일정과 양생 시간이 어긋나지 않고, 공정 사이 사각지대가 줄어듭니다.
                아래 순서와 양생 시간은 디테일라인이 확인한 자재(케라폭시·폴리우레아) 기준입니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 Steps ===== */}
      <section className="section bg-paper" data-screen-label="01 Steps">
        <div className="container">
          <SecHead
            num="01"
            ko="표준 입주 시공 순서"
            en="6 Steps"
            title={
              <>
                여섯 단계,<br />
                <em>순서대로</em> 진행합니다.
              </>
            }
            lede="사전 점검 완료부터 가전 반입까지. 각 단계의 담당 주체와 핵심 포인트를 정리했습니다."
          />

          <ul className="mo-steps">
            {STEPS.map((s) => (
              <li key={s.n} className="mo-step-row">
                <span className="mo-step-n">{s.n}</span>
                <div className="mo-step-text">
                  <h3 className="mo-step-title">{s.title}</h3>
                  <p className="mo-step-body">{s.body}</p>
                  {s.note && <span className="mo-step-note">{s.note}</span>}
                </div>
                <div className="mo-step-resp">
                  <span className="mo-step-k">담당</span>
                  <span className="mo-step-v">{s.responsible}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 02 Curing time ===== */}
      <section className="section" data-screen-label="02 Curing">
        <div className="container">
          <SecHead
            num="02"
            ko="자재별 양생 시간"
            en="Curing"
            title={
              <>
                가전 반입 전,<br />
                <em>완전 경화</em>가 기준입니다.
              </>
            }
            lede="디테일라인이 확인한 자재의 양생 시간입니다. 실리콘·코팅·탄성코트는 제품·현장별 편차가 커 시공 완료 시 사용 가능 시점을 별도로 안내해 드립니다."
          />

          <div className="mo-cure-grid">
            {CURING.map((c) => (
              <article key={c.k} className="mo-cure-card">
                <span className="mo-cure-k">{c.k}</span>
                <h3 className="mo-cure-title">{c.material}</h3>
                <p className="mo-cure-body">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 03 Mistakes ===== */}
      <section className="section bg-paper" data-screen-label="03 Mistakes">
        <div className="container">
          <SecHead
            num="03"
            ko="자주 하는 실수"
            en="Common Mistakes"
            title={
              <>
                이 순서를 바꾸면,<br />
                <em>재시공</em>이 필요해집니다.
              </>
            }
            lede="현장에서 가장 자주 마주치는 네 가지 순서 실수와 그 결과."
          />

          <div className="mo-miss-grid">
            {MISTAKES.map((m) => (
              <article key={m.k} className="mo-miss-card">
                <span className="mo-miss-k">{m.k}</span>
                <h3 className="mo-miss-title">{m.title}</h3>
                <p className="mo-miss-body">{m.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 04 Related ===== */}
      <section className="section" data-screen-label="04 Related">
        <div className="container">
          <SecHead
            num="04"
            ko="관련 정보 더 보기"
            en="Related"
            title={
              <>
                입주 전에 함께 확인하면 좋은 <em>네 가지</em>.
              </>
            }
            lede="이유 · 자재 · 가격 — 줄눈 공정을 결정하기 전에 살펴보세요."
          />
          <div className="related-grid">
            {RELATED.map((r) => (
              <Link key={r.href} to={r.href} className="related-card">
                <span className="related-idx">{r.idx}</span>
                <h4 className="related-title">{r.title}</h4>
                <p className="related-desc">{r.desc}</p>
                <span className="related-more">
                  more <span className="related-arr">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Band ===== */}
      <section className="cta-band" data-screen-label="CTA Band">
        <div className="container cta-row">
          <div className="cta-text">
            <h3 className="cta-title">
              입주 일정이 <em>잡히셨나요</em>?
            </h3>
            <p className="cta-sub">
              입주 청소 일정과 맞춰 줄눈(직영팀)·실리콘 코킹(대표 직접 시공)·코팅·탄성코트(직영팀)까지 한 곳에서 날짜를 잡아 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담.
            </p>
          </div>
          <div className="cta-actions">
            <button type="button" className="btn btn-primary" onClick={goQuote}>
              무료 견적 받기 <span className="btn-arr">→</span>
            </button>
            <a
              href="tel:010-8005-6674"
              onClick={() => Events.phoneClick('info_cta')}
              className="btn btn-ghost"
            >
              전화 상담 010-8005-6674
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <style>{MO_CSS}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const MO_CSS = `
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리.
   이하 룰은 move-in-order 페이지 고유 (Intro·Steps·Curing·Mistakes). */

/* ===== Intro ===== */
.mo-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .mo-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.mo-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.mo-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.mo-intro-body p { margin: 0; }
.mo-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}

/* ===== Steps (editorial row list) ===== */
.mo-steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.mo-step-row {
  display: grid;
  grid-template-columns: 84px 1fr 200px;
  gap: 40px;
  align-items: start;
  padding: 32px 8px;
  border-bottom: 1px solid var(--line);
}
.mo-step-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 32px;
  color: var(--accent);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
  padding-top: 4px;
}
.mo-step-text { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.mo-step-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-step-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.mo-step-note {
  font-size: 11.5px;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--accent-deep);
  background: var(--bg);
  border: 1px solid var(--line-strong);
  padding: 4px 10px;
  display: inline-block;
  align-self: flex-start;
  margin-top: 4px;
}
.mo-step-resp {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  border-left: 1px solid var(--line);
  padding-left: 24px;
  padding-top: 4px;
}
.mo-step-k {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
}
.mo-step-v {
  font-family: 'Noto Serif KR', serif;
  font-size: 15px;
  font-weight: 500;
  color: var(--ink);
  letter-spacing: -0.005em;
  text-align: right;
  word-break: keep-all;
}
@media (max-width: 820px) {
  .mo-step-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 24px 4px;
  }
  .mo-step-n { font-size: 26px; padding-top: 0; }
  .mo-step-resp {
    flex-direction: row;
    align-items: baseline;
    gap: 10px;
    border-left: 0;
    padding-left: 0;
    padding-top: 8px;
    border-top: 1px dashed var(--line);
  }
  .mo-step-v { text-align: left; }
}

/* ===== Curing (4 cards) ===== */
.mo-cure-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 720px) {
  .mo-cure-grid { grid-template-columns: 1fr; }
}
.mo-cure-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.mo-cure-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.mo-cure-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-cure-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== Mistakes (4 cards) ===== */
.mo-miss-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 720px) {
  .mo-miss-grid { grid-template-columns: 1fr; }
}
.mo-miss-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all .25s ease;
}
.mo-miss-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-2px);
}
.mo-miss-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.mo-miss-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.mo-miss-body {
  font-size: 14px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`;
