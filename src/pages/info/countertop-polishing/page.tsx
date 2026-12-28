import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../../components/feature/Navbar';
import Footer from '../../../components/feature/Footer';
import { useSeo } from '../../../lib/useSeo';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  injectJsonLd,
  serviceJsonLd,
} from '../../../lib/structuredData';
import { SITE_URL, PAGE_META, SITE_PHONE, KAKAO_URL } from '../../../lib/seo';
import { Events } from '../../../lib/analytics';
import { getService, getServiceItems, getPriceRange, getOffers } from '../../../data/services';

const SERVICE = getService('countertop-polishing')!;
const PRICES = getServiceItems('countertop-polishing');
const PRICE_RANGE = getPriceRange('countertop-polishing');
const OFFERS = getOffers('countertop-polishing');

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const HERO_META = [
  { k: '담당', v: '대표 직접', small: '연마·복원' },
  { k: '대상', v: '인조대리석', small: '상판 중심' },
  { k: '지역', v: '수도권 전역', small: '서울·경기·인천' },
  { k: '안내', v: '현장 사진', small: '확인 후 산정' },
];

interface Symptom {
  n: string;
  title: string;
  body: string;
}

const SYMPTOMS: Symptom[] = [
  {
    n: '01',
    title: '생활 스크래치 · 미세 흠집',
    body: '수세미·칼·냄비 바닥 등에 의해 상판 전면이 뿌옇게 보이는 상태. 대부분 단계별 연마로 광택 복원이 가능합니다.',
  },
  {
    n: '02',
    title: '광택 저하 · 뿌연 표면',
    body: '시간이 지나며 광이 죽어 전체적으로 무뎌진 느낌. 미세 흠집이 누적된 경우가 많아 연마로 광택을 다시 끌어올립니다.',
  },
  {
    n: '03',
    title: '얼룩 · 커피/김치물 자국',
    body: '커피·김치물·기름이 미세 흠집 틈으로 스며 노랗게 남는 얼룩. 연마로 표면 층을 걷어내면 얼룩이 사라지는 경우가 많습니다.',
  },
  {
    n: '04',
    title: '황변 · 변색',
    body: '햇빛·고온 노출로 넓은 범위가 누렇게 뜬 상태. 연마 깊이와 색 대비에 따라 효과가 달라 사진 상담 시 함께 안내해 드립니다.',
  },
];

interface DecisionRow {
  k: string;
  title: string;
  body: string;
}

const DECISION: DecisionRow[] = [
  {
    k: 'DC · 01',
    title: '연마 복원을 권장하는 경우',
    body: '생활 스크래치·광택 저하·표면 얼룩·국소 변색이 중심이고, 크랙·열변형이 깊지 않으며, 상판이 하부장에 정상 고정되어 있는 경우.',
  },
  {
    k: 'DC · 02',
    title: '교체(싱크대 리모델링)를 고려해야 하는 경우',
    body: '관통 크랙, 가스레인지·냄비 열로 인한 깊은 변형, 하부장 부풀음·누수로 인한 접착부 손상이 함께 있는 경우. 이때는 상판 교체·주방 리모델링 업체 영역입니다.',
  },
  {
    k: 'DC · 03',
    title: '디테일라인이 다루는 범위',
    body: '인조대리석 상판(싱크대·세면대 등) 생활 스크래치·광택 저하·얼룩·국소 변색의 연마 복원. 상판 자체 교체·석재(천연 대리석) 가공은 디테일라인이 다루는 범위가 아닙니다.',
  },
];

interface FlowStep {
  n: string;
  title: string;
  body: string;
}

const FLOW: FlowStep[] = [
  {
    n: '01',
    title: '현장 사진 · 상태 파악',
    body: '상판 전체 사진과 얼룩·스크래치 위치의 근접 사진을 받습니다. 복원 가능성·효과 범위를 이 단계에서 판단합니다.',
  },
  {
    n: '02',
    title: '주변 보양',
    body: '상판 주변 벽·싱크볼·수전·가전·바닥에 비산되는 미세 분진이 묻지 않도록 보양합니다. 주방은 생활 공간 바로 옆이라 보양이 중요합니다.',
  },
  {
    n: '03',
    title: '단계별 연마',
    body: '거친 입자부터 미세 입자까지 단계별 연마재로 표면 층을 고르게 걷어냅니다. 흠집·얼룩이 들어 있던 표면 층을 함께 제거하는 과정입니다.',
  },
  {
    n: '04',
    title: '광택 정리',
    body: '최종 입자에서 전체 광택을 균일하게 올려줍니다. 부분 복원이 아닌 상판 전체에 톤을 맞추는 단계입니다.',
  },
  {
    n: '05',
    title: '청소 · 마감 안내',
    body: '분진과 보양재를 걷어내고 상판을 깨끗이 정리합니다. 사용 가능 시점과 관리 방법(산성 세제·고열 노출 주의)을 시공 완료 시 함께 안내해 드립니다.',
  },
];

interface Bundle {
  k: string;
  title: string;
  body: string;
}

const BUNDLES: Bundle[] = [
  {
    k: 'BD · 01',
    title: '주방 싱크대 실리콘 재시공',
    body: '상판-벽 접합부 실리콘이 변색·갈라졌다면 연마와 함께 실리콘 재시공을 묶는 편이 효율적입니다. 분진·보양을 한 번만 해도 두 가지 공정이 끝납니다.',
  },
  {
    k: 'BD · 02',
    title: '세면대 상판 동반 작업',
    body: '욕실 세면대 인조대리석도 같은 원리로 연마 복원이 가능합니다. 주방 상판과 함께 묶으면 방문 횟수가 줄어 생활 불편이 적습니다.',
  },
  {
    k: 'BD · 03',
    title: '신축 입주 순서 맞추기',
    body: '줄눈(대표 직접 시공)·탄성코트(직영팀 방문 시공) → 입주 청소 → 실리콘 · 상판 연마(대표 직접 시공)·코팅(직영팀 방문 시공) → 가전 순서로 묶으면 상판 위에 올라오는 흠집·오염을 최소화할 수 있습니다.',
  },
];

interface Faq {
  q: string;
  a: string;
}

// 인조대리석 연마 Q&A — 디테일라인 GEO Q&A v1(2026-12-24) 반영. "출처/검증", "[검증 필요]" 메타는 화면·JSON-LD에 노출하지 않음.
const FAQS: Faq[] = [
  {
    q: '인조대리석 연마·상판 복원은 어떤 경우에 필요한가요?',
    a: '주방 싱크대 상판에 잔스크래치, 김칫국물·커피 이염, 뜨거운 냄비 변색, 광택 저하가 생겼을 때 교체 없이 복원하는 작업입니다. 인조대리석은 표면층을 얇게 갈아내는(샌딩/연마) 방식으로 오염과 흠집을 제거해 새것에 가깝게 되돌리며, 디테일라인에서는 대표가 직접 시공하여 상판 평탄도와 광택 균일도를 관리합니다. 상판 전체 교체 대비 비용과 공사 규모를 크게 줄일 수 있으며, 상판이 깊게 갈라진 크랙이나 내부까지 심하게 탄 그을음은 연마만으로 완전히 사라지지 않을 수 있습니다.',
  },
  {
    q: '인조대리석 상판의 김칫국물·커피 착색이 연마로 지워지나요?',
    a: '표면에 스며든 대부분의 생활 착색과 이염은 단계별 샌딩 연마로 제거할 수 있습니다. 인조대리석은 미세한 기공이 있어 장시간 방치된 색소 오염이 세제로 지워지지 않으며, 거친 사포에서 고운 사포로 단계별로 연마하며 착색층을 깎아내고 표면을 매끄럽게 다듬습니다. 작업 후 UV 코팅(참고가 28만 원부터)이나 발수 코팅을 병행하면 재오염 방지에 도움이 되며, 강력한 염색약이나 깊숙이 침투한 특수 화학 오염은 옅어질 수 있으나 미세한 흔적이 남을 수 있습니다.',
  },
  {
    q: '인조대리석 연마할 때 집에 분진(먼지)이 많이 날리지 않나요?',
    a: '집진기가 연결된 연마 장비와 주변 보양 작업을 병행하므로 먼지 날림을 최소화합니다. 연마 전 가스레인지/인덕션, 상하부장, 가전제품 주변을 비닐 커버링으로 보양하며, 다만 미세 분진이 완전히 0%는 아니므로 상판 위 식기류와 조미료는 미리 치워두는 것이 좋습니다. 주방 환기 구조나 현장 상태에 따라 작업 후 가벼운 물걸레 정리가 필요할 수 있습니다.',
  },
  {
    q: '천연대리석이나 엔지니어드스톤(칸스톤 등)도 같은 방식으로 연마하나요?',
    a: '아니요. 천연대리석·엔지니어드스톤은 경도와 성분이 인조대리석과 완전히 달라 일반 인조대리석 연마 방식을 적용하지 않습니다. 인조대리석(아크릴계)은 비교적 가공이 쉬워 샌딩 연마로 복원이 잘 되지만, 엔지니어드스톤(석영 함량이 높은 상판)은 매우 단단해 전용 장비와 별도 공법이 필요합니다. 문의 시 상판 재질과 사진을 먼저 확인해야 정확한 작업 가능 여부를 알 수 있으며, 재질 확인이 어려운 경우 현장 테스트가 필요할 수 있습니다.',
  },
  {
    q: '인조대리석 연마 후 광택은 얼마나 유지되며, 관리는 어떻게 해야 하나요?',
    a: '뜨거운 냄비 직접 접촉 금지, 오염물 즉시 닦기, 수세미 대신 부드러운 스펀지 사용을 지키면 깔끔한 상태를 오래 유지할 수 있습니다. 고온의 냄비나 프라이팬을 바로 올리면 변색과 열충격 크랙이 발생할 수 있으므로 반드시 냄비받침을 사용하세요. 김칫국물, 카레, 커피 등이 묻었을 때 바로 닦아내면 재착색을 크게 줄일 수 있으며, 상판 위에서 직접 칼질을 하면 깊은 스크래치가 생깁니다. 사용 빈도와 관리 습관에 따라 재연마·코팅 주기는 가정마다 다릅니다.',
  },
  {
    q: '주방 상판 크랙(금 감)이나 깨짐도 보수할 수 있나요?',
    a: '상판 상태에 따라 접합·메움 보수 후 연마 마감을 진행할 수 있으나, 구조적 처짐이 원인이라면 하부장 보강이 선행되어야 합니다. 가스레인지·인덕션 타공 모서리는 열팽창과 하중으로 크랙이 자주 생기는 부위이며, 보수 시 최대한 유사한 색상의 접착제를 사용해 메운 뒤 주변을 평탄하게 연마합니다. 크랙 보수 추가 참고가는 개소당 18만 원이며(현장 사진 확인 후 확정), 보수 부위는 기존 상판과 미세한 색상·무늬 차이가 보일 수 있습니다.',
  },
  {
    q: '인조대리석 연마와 싱크대 실리콘 재시공을 같이 맡길 수 있나요?',
    a: '네, 두 품목 모두 디테일라인 대표가 직접 시공하므로 연마 후 주방 싱크대 상판 실리콘(참고가 15만 원)까지 한 번에 마감할 수 있습니다. 연마 작업 시 기존 노후 실리콘 주변까지 깔끔하게 정리한 뒤 새 실리콘으로 마감하면 완성도가 높아지며, 한 번의 방문으로 주방 상판 전체의 미관과 위생을 동시에 개선할 수 있습니다. 일정 및 현장 상태에 따라 작업 범위와 최종 견적은 사전 안내합니다.',
  },
  {
    q: '인조대리석 연마·코팅 비용은 어떻게 산정되나요?',
    a: '상판 형태(일자형/ㄱ자/ㄷ자), 길이, 오염 및 스크래치 정도, 코팅 추가 여부에 따라 산정되며, 공표 참고가는 일자형 주방 연마·광택 18만 원, ㄱ자형 25만 원, ㄷ자형·아일랜드 35만 원, 연마 + UV 코팅 28만 원부터, 크랙 보수 추가 개소당 18만 원입니다. 위 금액은 인조대리석 기준 시장 참고 기준가이며, 상판 길이·형태·연마 깊이·부가세에 따라 변동합니다. 아일랜드 식탁 포함 여부와 싱크볼 주변 오염도에 따라 작업량이 달라지며, 주방 전체 사진과 대략적인 평형·구조를 보내주시면 빠르게 안내받을 수 있습니다. 심한 크랙 보수나 싱크볼 교체 등이 동반될 경우 별도 비용이 발생하며, 정확한 금액은 현장 사진 확인 후 확정 안내합니다.',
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
    idx: 'No. 01 · Silicone',
    href: '/info/silicone',
    title: '실리콘 코킹 시공',
    desc: '주방 상판 연마와 함께 상판-벽 실리콘을 재시공.',
  },
  {
    idx: 'No. 02 · Move-in',
    href: '/info/move-in-order',
    title: '신축 입주 시공 순서',
    desc: '청소·줄눈·실리콘·상판 연마·코팅 묶기.',
  },
  {
    idx: 'No. 03 · Portfolio',
    href: '/portfolio',
    title: '시공 사례 모음',
    desc: '디테일라인이 시공한 욕실·주방 결과.',
  },
];

const SERVICE_AREAS = ['서울특별시', '경기도', '인천광역시'];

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

export default function CountertopPolishingPage() {
  const navigate = useNavigate();

  useSeo();

  useEffect(() => {
    const pathname = '/info/countertop-polishing';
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
        { name: '인조대리석 연마·상판 복원', url },
      ])
    );

    const cleanupService = injectJsonLd(
      'service-jsonld',
      serviceJsonLd({
        name: SERVICE.name,
        description:
          '주방 싱크대·세면대 등 인조대리석 상판의 생활 스크래치·광택 저하·얼룩·국소 변색 연마 복원. 디테일라인 대표 직접 시공, 서울·경기·인천 수도권 전역. 시장 참고 기준가(인조대리석 기준) 포함 — 현장 사진 확인 후 확정 안내.',
        url,
        serviceType: '인조대리석 연마 · 상판 복원',
        areaServed: SERVICE_AREAS,
        priceRange: PRICE_RANGE,
        offers: OFFERS,
      })
    );

    const cleanupFaq = injectJsonLd(
      'faq-jsonld',
      faqJsonLd(FAQS.map((f) => ({ q: f.q, a: f.a })))
    );

    return () => {
      cleanupArticle();
      cleanupCrumb();
      cleanupService();
      cleanupFaq();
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
          <div className="hero-eyebrow hero-eyebrow-light">Grout Knowledge · 10</div>
          <h1 className="hero-title">
            상판을 교체하기 전에<em>,</em>
            <br /><em>연마 복원</em>부터.
          </h1>
          <p className="hero-lede">
            주방 싱크대·세면대 인조대리석 생활 스크래치·광택 저하·얼룩.<br />
            표면을 다듬어 광택을 되살립니다.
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
          <span className="crumb-here">인조대리석 연마·상판 복원</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="ct-intro-grid">
            <h2 className="ct-intro-title">
              교체 전에,<br /><em>표면만</em> 다시 다듬습니다.
            </h2>
            <div className="ct-intro-body">
              <p>
                인조대리석은 사용 특성상 <b>표면에 미세 흠집·얼룩·광택 저하</b>가 쌓이기 쉽습니다.
                깊이 들어간 변형이 아니라면, 상판을 교체하지 않고 표면 층을 단계별로 연마해 광택을 되살리는 것이
                비용·생활 불편 모두 유리합니다.
              </p>
              <p>
                디테일라인은 <b>주방 싱크대·세면대 등 인조대리석 상판 연마 복원</b>을 다룹니다. 작업은
                대표가 직접 방문 시공하며, 상판 전체를 균일하게 다듬어 톤을 맞춥니다. 상판 교체·주방 전체
                리모델링·석재(천연 대리석) 가공은 디테일라인이 다루는 범위가 아닙니다.
              </p>
              <p>
                비용은 상판 길이·형태·연마 깊이·동반 공정 여부에 따라 달라 사진 한두 장을 먼저 확인한 뒤 산정합니다.
                서울·경기·인천 수도권 전역에서 방문 시공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 Symptoms ===== */}
      <section className="section bg-paper" data-screen-label="01 Symptoms">
        <div className="container">
          <SecHead
            num="01"
            ko="복원 가능한 증상"
            en="Symptoms"
            title={
              <>
                이런 증상이라면,<br />
                <em>연마 복원</em>이 가능합니다.
              </>
            }
            lede="깊이 들어가지 않은 표면 층의 문제들을 중심으로 다룹니다."
          />

          <div className="ct-sym-grid">
            {SYMPTOMS.map((s) => (
              <article key={s.n} className="ct-sym-card">
                <span className="ct-sym-n">{s.n}</span>
                <h3 className="ct-sym-title">{s.title}</h3>
                <p className="ct-sym-body">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 Decision ===== */}
      <section className="section" data-screen-label="02 Decision">
        <div className="container">
          <SecHead
            num="02"
            ko="연마 복원 vs 교체 판단"
            en="Polish or Replace"
            title={
              <>
                어디까지 다듬고,<br />
                <em>어디부터 교체</em>인지.
              </>
            }
            lede="깊은 크랙·열변형·하부장 부풀음 등은 연마로 다루지 않습니다. 사진 상담 시 함께 짚어드립니다."
          />

          <ul className="ct-decision">
            {DECISION.map((d) => (
              <li key={d.k} className="ct-decision-row">
                <span className="ct-decision-k">{d.k}</span>
                <div className="ct-decision-text">
                  <h3 className="ct-decision-title">{d.title}</h3>
                  <p className="ct-decision-body">{d.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== 03 Flow ===== */}
      <section className="section bg-paper" data-screen-label="03 Flow">
        <div className="container">
          <SecHead
            num="03"
            ko="작업 흐름"
            en="Workflow"
            title={
              <>
                보양 → 연마 → 광택.<br />
                <em>전체를 균일하게</em> 맞춥니다.
              </>
            }
            lede="수치(분·시간)는 상판 상태·크기에 따라 달라지며, 사용 가능 시점은 작업 완료 시 별도로 안내합니다."
          />

          <ol className="ct-flow">
            {FLOW.map((f) => (
              <li key={f.n} className="ct-flow-row">
                <span className="ct-flow-n">{f.n}</span>
                <div className="ct-flow-text">
                  <h3 className="ct-flow-title">{f.title}</h3>
                  <p className="ct-flow-body">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 04 Prices ===== */}
      <section className="section" data-screen-label="04 Prices">
        <div className="container">
          <SecHead
            num="04"
            ko="인조대리석 연마 참고 가격표"
            en="Reference Pricing"
            title={
              <>
                주방 형태별,<br />
                <em>시장 참고 기준가</em>입니다.
              </>
            }
            lede={SERVICE.note}
          />

          <div className="ct-price-wrap">
            <table className="ct-price-table">
              <thead>
                <tr>
                  <th scope="col">항목</th>
                  <th scope="col" className="ct-price-th-num">기준가</th>
                  <th scope="col">단위</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.k}>
                    <th scope="row" className="ct-price-item">{p.k}</th>
                    <td className="ct-price-value">{p.priceLabel}</td>
                    <td className="ct-price-note">{p.unit ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="ct-price-cards" aria-hidden="true">
              {PRICES.map((p) => (
                <li key={p.k} className="ct-price-card">
                  <h3 className="ct-price-name">{p.k}</h3>
                  <p className="ct-price-value">{p.priceLabel}</p>
                  {p.unit && <p className="ct-price-note">단위 · {p.unit}</p>}
                </li>
              ))}
            </ul>
          </div>

          <p className="ct-price-caveat">
            시장 참고 기준가(인조대리석 기준)이며, 상판 길이·형태·연마 깊이·동반 공정·출장비·부가세에 따라 변동됩니다. 정확한 금액은 현장 사진 확인 후 확정 안내해 드립니다.
          </p>
        </div>
      </section>

      {/* ===== 05 Bundles ===== */}
      <section className="section bg-paper" data-screen-label="05 Bundles">
        <div className="container">
          <SecHead
            num="05"
            ko="함께 하면 좋은 공정"
            en="Bundling"
            title={
              <>
                한 번의 방문으로,<br />
                <em>주방을</em> 정리합니다.
              </>
            }
            lede="실리콘 재시공·세면대 상판·입주 공정과 묶으면 분진·보양을 한 번에 끝낼 수 있습니다."
          />

          <div className="ct-bundle-grid">
            {BUNDLES.map((b) => (
              <article key={b.k} className="ct-bundle-card">
                <span className="ct-bundle-k">{b.k}</span>
                <h3 className="ct-bundle-title">{b.title}</h3>
                <p className="ct-bundle-body">{b.body}</p>
              </article>
            ))}
          </div>

          <p className="ct-bundle-note">
            입주 전체 흐름은{' '}
            <Link
              to="/info/move-in-order"
              className="text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              신축 입주 시공 순서 가이드 →
            </Link>
            에서 확인하실 수 있습니다.
          </p>
        </div>
      </section>

      {/* ===== 06 Service Area ===== */}
      <section className="section" data-screen-label="06 Service Area">
        <div className="container">
          <SecHead
            num="06"
            ko="시공 가능 지역"
            en="Service Area"
            title={
              <>
                서울·경기·인천<br />
                <em>수도권 전역</em> 방문 시공.
              </>
            }
            lede="자주 시공하는 지역을 중심으로 정리했습니다. 수도권 외 지역도 출장비를 협의한 후 진행 가능합니다."
          />

          <div className="ct-region-grid">
            <div className="ct-region-card">
              <span className="ct-region-k">서울</span>
              <p className="ct-region-body">
                강남 · 서초 · 송파 · 강동 · 마포 · 용산 · 성동 · 양천 · 영등포 · 종로 등.
                구축 주방 상판 복원부터 신축 입주 상판 관리까지 방문 시공합니다.
              </p>
            </div>
            <div className="ct-region-card">
              <span className="ct-region-k">경기</span>
              <p className="ct-region-body">
                성남 · 분당 · 수원 · 용인 · 화성 · 동탄 · 광명 · 과천 · 고양 · 일산 · 하남 등.
                신도시 주방 상판 연마 수요가 많은 지역입니다.
              </p>
            </div>
            <div className="ct-region-card">
              <span className="ct-region-k">인천</span>
              <p className="ct-region-body">
                송도 · 연수구 · 남동구 등. 신축 아파트와 리모델링 현장 모두
                방문 시공이 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 07 FAQ ===== */}
      <section className="section bg-paper" data-screen-label="07 FAQ">
        <div className="container">
          <SecHead
            num="07"
            ko="자주 묻는 질문"
            en="FAQ"
            title={
              <>
                상판 연마 전에<br />
                <em>자주 받는 질문</em>입니다.
              </>
            }
            lede="참고 가격·연마 vs 교체·동반 공정 등 상담 전 자주 받는 질문입니다."
          />

          <dl className="ct-faq">
            {FAQS.map((f, i) => (
              <div key={i} className="ct-faq-row">
                <dt className="ct-faq-q">
                  <span className="ct-faq-mark">Q</span>
                  {f.q}
                </dt>
                <dd className="ct-faq-a">
                  <span className="ct-faq-mark ct-faq-mark-a">A</span>
                  <span>{f.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== 08 Related ===== */}
      <section className="section" data-screen-label="08 Related">
        <div className="container">
          <SecHead
            num="08"
            ko="관련 정보 더 보기"
            en="Related"
            title={
              <>
                상판 연마와 함께 보면 좋은 <em>세 가지</em>.
              </>
            }
            lede="실리콘 · 입주 순서 · 시공 사례 — 함께 묶어 계획해 보세요."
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
              상판이 뿌옇거나 얼룩지셨나요?
            </h3>
            <p className="cta-sub">
              상판 전체·얼룩 근접 사진이면 복원 가능 여부와 대략적 금액을 안내해 드립니다. 서울·경기·인천 수도권 전역 인조대리석 연마 복원 상담.
            </p>
          </div>
          <div className="cta-actions">
            <button type="button" className="btn btn-primary" onClick={goQuote}>
              무료 견적 받기 <span className="btn-arr">→</span>
            </button>
            <a
              href={`tel:${SITE_PHONE}`}
              onClick={() => Events.phoneClick('info_cta')}
              className="btn btn-ghost"
            >
              전화 상담 {SITE_PHONE}
            </a>
            {/* 카카오톡 상담 버튼 — 기존 https://pf.kakao.com/_TsIAE 는 카카오 비즈니스 파트너 센터로 연결되는 잘못된 URL이라 숨김.
                seo.ts 의 KAKAO_URL 에 실제 디테일라인 채널 URL 을 넣으면 자동으로 다시 노출된다. */}
            {KAKAO_URL && (
              <a
                href={KAKAO_URL}
                target="_blank"
                rel="noreferrer nofollow"
                className="btn btn-ghost"
              >
                카카오톡 상담
              </a>
            )}
          </div>
        </div>
      </section>

      <Footer />

      <style>{CT_CSS}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const CT_CSS = `
.ct-intro-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 72px; align-items: start; }
@media (max-width: 900px) { .ct-intro-grid { grid-template-columns: 1fr; gap: 24px; } }
.ct-intro-title { font-family: 'Noto Serif KR', serif; font-size: clamp(28px, 3.2vw, 40px); font-weight: 400; letter-spacing: -0.02em; line-height: 1.25; margin: 0; word-break: keep-all; }
.ct-intro-body { font-size: 15.5px; color: var(--muted); line-height: 1.85; display: flex; flex-direction: column; gap: 18px; }
.ct-intro-body p { margin: 0; }
.ct-intro-body b { font-weight: 500; color: var(--ink-2); border-bottom: 1px solid var(--accent); padding-bottom: 1px; }

/* Symptoms */
.ct-sym-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
@media (max-width: 820px) { .ct-sym-grid { grid-template-columns: 1fr; } }
.ct-sym-card { background: var(--paper); border: 1px solid var(--line); padding: 26px 26px 24px; display: flex; flex-direction: column; gap: 10px; transition: all .25s ease; }
.ct-sym-card:hover { border-color: var(--line-strong); transform: translateY(-2px); }
.ct-sym-n { font-family: 'Noto Serif KR', serif; font-style: italic; font-size: 22px; color: var(--accent); line-height: 1; }
.ct-sym-title { font-family: 'Noto Serif KR', serif; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.35; }
.ct-sym-body { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin: 0; word-break: keep-all; }

/* Decision */
.ct-decision { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.ct-decision-row { display: grid; grid-template-columns: 100px 1fr; gap: 32px; align-items: start; padding: 26px 8px; border-bottom: 1px solid var(--line); }
.ct-decision-k { font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); padding-top: 4px; }
.ct-decision-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ct-decision-title { font-family: 'Noto Serif KR', serif; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.35; }
.ct-decision-body { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin: 0; word-break: keep-all; }
@media (max-width: 720px) { .ct-decision-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; } }

/* Flow */
.ct-flow { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.ct-flow-row { display: grid; grid-template-columns: 84px 1fr; gap: 32px; align-items: start; padding: 28px 8px; border-bottom: 1px solid var(--line); }
.ct-flow-n { font-family: 'Noto Serif KR', serif; font-style: italic; font-size: 28px; color: var(--accent); line-height: 1; padding-top: 4px; }
.ct-flow-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ct-flow-title { font-family: 'Noto Serif KR', serif; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.35; }
.ct-flow-body { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin: 0; word-break: keep-all; }
@media (max-width: 720px) { .ct-flow-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; } .ct-flow-n { font-size: 24px; padding-top: 0; } }

/* Bundles */
.ct-bundle-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 820px) { .ct-bundle-grid { grid-template-columns: 1fr; } }
.ct-bundle-card { background: var(--paper); border: 1px solid var(--line); padding: 24px 22px; display: flex; flex-direction: column; gap: 8px; }
.ct-bundle-k { font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.ct-bundle-title { font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 500; letter-spacing: -0.005em; color: var(--ink); margin: 0; line-height: 1.35; }
.ct-bundle-body { font-size: 13.5px; line-height: 1.7; color: var(--muted); margin: 0; word-break: keep-all; }
.ct-bundle-note { margin: 24px 0 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); word-break: keep-all; }

/* Service area */
.ct-region-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 820px) { .ct-region-grid { grid-template-columns: 1fr; } }
.ct-region-card { background: var(--paper); border: 1px solid var(--line); padding: 24px 22px; display: flex; flex-direction: column; gap: 10px; }
.ct-region-k { font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.ct-region-body { font-size: 13.5px; line-height: 1.7; color: var(--muted); margin: 0; word-break: keep-all; }

/* FAQ */
.ct-faq { margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.ct-faq-row { border-bottom: 1px solid var(--line); padding: 22px 4px 22px; display: flex; flex-direction: column; gap: 12px; }
.ct-faq-q { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; font-family: 'Noto Serif KR', serif; font-size: 16.5px; font-weight: 500; color: var(--ink); letter-spacing: -0.005em; line-height: 1.45; word-break: keep-all; }
.ct-faq-a { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; margin: 0; font-size: 14.5px; line-height: 1.75; color: var(--muted); word-break: keep-all; }
.ct-faq-mark { font-family: 'Noto Serif KR', serif; font-style: italic; font-weight: 500; font-size: 15px; color: var(--accent); line-height: 1.45; }
.ct-faq-mark-a { color: var(--muted-2); }

/* Price table */
.ct-price-wrap { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--paper); }
.ct-price-table { width: 100%; border-collapse: collapse; font-size: 14.5px; color: var(--ink); }
.ct-price-table thead th { text-align: left; font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted-2); padding: 14px 16px; border-bottom: 1px solid var(--line); background: var(--bg); }
.ct-price-th-num { text-align: right; }
.ct-price-table tbody tr { border-bottom: 1px solid var(--line); }
.ct-price-table tbody tr:last-child { border-bottom: 0; }
.ct-price-table th[scope="row"] { font-weight: 500; text-align: left; padding: 18px 16px; vertical-align: middle; width: 55%; font-family: 'Noto Serif KR', serif; font-size: 16px; letter-spacing: -0.005em; color: var(--ink); line-height: 1.4; word-break: keep-all; }
.ct-price-table td { padding: 18px 16px; vertical-align: middle; }
.ct-price-value { text-align: right; font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 500; color: var(--accent-deep); letter-spacing: -0.01em; white-space: nowrap; }
.ct-price-note { color: var(--muted); font-size: 13px; line-height: 1.6; word-break: keep-all; }
.ct-price-cards { display: none; list-style: none; margin: 0; padding: 0; }
@media (max-width: 720px) {
  .ct-price-table { display: none; }
  .ct-price-cards { display: flex; flex-direction: column; }
  .ct-price-card { padding: 20px; border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 6px; }
  .ct-price-card:last-child { border-bottom: 0; }
  .ct-price-name { font-family: 'Noto Serif KR', serif; font-size: 16px; font-weight: 500; margin: 0; color: var(--ink); line-height: 1.4; word-break: keep-all; }
  .ct-price-card .ct-price-value { text-align: left; font-size: 20px; }
}
.ct-price-caveat { margin: 24px 0 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); word-break: keep-all; }
`;
