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

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const HERO_META = [
  { k: '담당', v: '대표 직접', small: '실리콘 코킹' },
  { k: '범위', v: '걸레받이·방·욕실·주방', small: '전 공간' },
  { k: '지역', v: '수도권 전역', small: '서울·경기·인천' },
  { k: '보수', v: '제거 후 재시공', small: '덧방 지양' },
];

interface Area {
  n: string;
  title: string;
  body: string;
  points: string[];
}

// 각 섹션은 실리콘 재시공·보수의 실제 현장 문제를 서술.
// 과장된 수치·보장 기간·가격은 넣지 않는다 (상담 시 안내 원칙).
const AREAS: Area[] = [
  {
    n: '01',
    title: '걸레받이 실리콘',
    body: '걸레받이와 바닥(마루·장판) 사이 틈은 집이 안착하면서 벌어지기 쉽고, 생활 먼지·곰팡이가 가장 먼저 모이는 지점입니다. 수축·들뜸·균열이 시작되면 재시공을 권장합니다.',
    points: [
      '걸레받이-마루·장판 틈 벌어짐·수축',
      '먼지·벌레 유입을 막는 마감 복원',
      '들뜸·갈라짐 발생 구간 재시공',
    ],
  },
  {
    n: '02',
    title: '방 테두리 · 문틀 · 창틀 실리콘',
    body: '방 테두리, 몰딩-벽, 문틀·창틀 둘레의 실리콘은 자외선·온습도 변화로 수축·변색이 가장 빨리 나타나는 구간입니다. 균열·갈라짐이 보이면 기존 실리콘을 제거하고 재시공해야 마감이 깔끔하게 유지됩니다.',
    points: [
      '방 테두리·몰딩-벽 균열 보수',
      '문틀·창틀 둘레 갈라짐·변색',
      '단순 덧방 대신 기존 제거 후 재시공',
    ],
  },
  {
    n: '03',
    title: '실리콘 균열·들뜸·갈라짐 보수',
    body: '시간이 지난 실리콘은 건조·수축으로 터지거나 벽·바닥에서 떨어집니다. 그 위에 새 실리콘을 덧방하면 수일 내 다시 벌어지는 경우가 많아, 기존 실리콘을 완전히 제거한 뒤 표면을 정리하고 재시공합니다.',
    points: [
      '건조·수축으로 터진 라인 제거',
      '표면 건조·이물질 제거 후 재시공',
      '덧방 시 접합부 들뜸·곰팡이 재발 주의',
    ],
  },
  {
    n: '04',
    title: '욕실·주방 실리콘 코킹',
    body: '욕실 벽-바닥 코너, 세면대·욕조·변기 밑, 주방 싱크대·상판-벽 접합부는 물·세제·열이 집중되어 실리콘 곰팡이와 변색이 가장 잘 생기는 구간입니다. 곰팡이 스민 실리콘은 세척이 아니라 제거·재시공이 원칙입니다.',
    points: [
      '벽-바닥 코너 곰팡이·흑변',
      '세면대·욕조·변기 주변 밀착 재시공',
      '주방 싱크대·상판-벽 접합부 보수',
    ],
  },
];

interface Flow {
  n: string;
  title: string;
  body: string;
}

// 시공 흐름 — 수치(분·시간)는 제품·온습도 편차가 크므로 "시공 시 안내 기준"으로만.
const FLOW: Flow[] = [
  {
    n: '01',
    title: '현장 확인 · 상태 파악',
    body: '실리콘이 벌어진 범위, 곰팡이 여부, 걸레받이·몰딩·타일 상태를 함께 확인합니다. 덧방으로 가능한지, 전체 제거 후 재시공이 필요한지 이 단계에서 판단합니다.',
  },
  {
    n: '02',
    title: '기존 실리콘 제거',
    body: '커터·전용 공구로 기존 실리콘을 라인째 떼어냅니다. 남은 잔여물이 있으면 새 실리콘의 접착이 약해져 들뜸·곰팡이가 재발하므로, 바닥면·벽면 모두 깨끗이 긁어냅니다.',
  },
  {
    n: '03',
    title: '표면 건조 · 먼지 정리',
    body: '물기·먼지·세제 잔여물을 제거하고 표면이 완전히 건조된 상태에서 다음 단계로 넘어갑니다. 특히 욕실·주방은 환기 후 건조를 기다리는 과정이 중요합니다.',
  },
  {
    n: '04',
    title: '테이핑 · 코킹 라인 잡기',
    body: '마감 라인을 바르게 유지하기 위해 양쪽에 마스킹 테이프로 라인을 잡은 뒤, 일정한 폭으로 실리콘을 주입합니다.',
  },
  {
    n: '05',
    title: '마감 · 테이프 제거 · 경화',
    body: '전용 헤라로 라인을 정리하고 테이프를 즉시 걷어낸 뒤 경화 시간을 둡니다. 경화 시간은 제품·온습도에 따라 다르며, 시공 시 사용 가능 시점을 별도로 안내해 드립니다.',
  },
];

interface PriceRow {
  k: string;
  item: string;
  price: string;
  note?: string;
  // 구조화 데이터(Offer)에 쓰는 대표 가격(원 단위, 정수).
  // "~" / "평당" 같은 변동 요소는 note로 구분한다.
  offerPrice: number;
  offerDescription: string;
}

// 상훈님 지정 기준가. 기존 실리콘 완전 제거·표면 정리·대표 직접 시공 포함.
// 현장 상태·길이·난이도·출장비에 따라 변동. 부가세·장비비 별도 여부는 상담 시 안내.
// 임의로 숫자를 바꾸지 말 것.
const PRICES: PriceRow[] = [
  {
    k: 'PR · 01',
    item: '욕조 테두리 교체시공',
    price: '15만 원',
    note: '기존 제거·재시공 기준',
    offerPrice: 150000,
    offerDescription: '욕조 테두리 교체시공 — 기존 제거·재시공 기준',
  },
  {
    k: 'PR · 02',
    item: '샤워부스 테두리',
    price: '7만 원',
    offerPrice: 70000,
    offerDescription: '샤워부스 테두리 실리콘 코킹',
  },
  {
    k: 'PR · 03',
    item: '주방 싱크대 상판',
    price: '15만 원',
    note: '상판 길이·형태에 따라 상담',
    offerPrice: 150000,
    offerDescription: '주방 싱크대 상판 실리콘 — 길이·형태에 따라 상담',
  },
  {
    k: 'PR · 04',
    item: '욕실 전체 1개소',
    price: '20만 원',
    offerPrice: 200000,
    offerDescription: '욕실 전체 1개소 실리콘 재시공',
  },
  {
    k: 'PR · 05',
    item: '욕실 전체 2개소',
    price: '35만 원',
    offerPrice: 350000,
    offerDescription: '욕실 전체 2개소 실리콘 재시공',
  },
  {
    k: 'PR · 06',
    item: '실내 창틀',
    price: '3만 원 ~',
    note: '창문별·현장 확인',
    offerPrice: 30000,
    offerDescription: '실내 창틀 실리콘 — 창문별·현장 확인 후 산정',
  },
  {
    k: 'PR · 07',
    item: '걸레받이 재시공',
    price: '평당 1.2 ~ 1.5만 원',
    note: '길이·마감 상태에 따라 상담',
    offerPrice: 12000,
    offerDescription: '걸레받이 재시공 — 평당 12,000 ~ 15,000원',
  },
  {
    k: 'PR · 08',
    item: '외부 창틀 누수 코킹',
    price: '25만 원 ~',
    note: '장비 별도',
    offerPrice: 250000,
    offerDescription: '외부 창틀 누수 코킹 — 장비 별도',
  },
];

const PRICE_RANGE = '₩30,000 ~ ₩350,000';

interface Faq {
  q: string;
  a: string;
}

// 실리콘 Q&A — 디테일라인 GEO Q&A v1(2026-12-24) 반영. "출처/검증", "[검증 필요]" 메타는 화면·JSON-LD에 노출하지 않음.
const FAQS: Faq[] = [
  {
    q: '디테일라인에서 실리콘 코킹은 누가 시공하며, 비용은 얼마인가요?',
    a: '실리콘 코킹은 디테일라인 대표가 직접 시공하며, 부위별 참고가는 욕조 테두리 15만 원, 샤워부스 테두리 7만 원, 주방 싱크대 상판 15만 원(길이·형태에 따라 상담)입니다. 욕실 전체 1개소 20만 원 / 2개소 35만 원, 실내 창틀 3만 원부터 / 걸레받이 재시공 평당 1.2~1.5만 원, 외부 창틀 누수 코킹 25만 원부터(장비 별도) 선입니다. 기존 실리콘 상태, 오염도, 시공 길이, 외부 작업 장비(로프/스카이 등) 필요 여부에 따라 최종 견적은 달라집니다.',
  },
  {
    q: '동탄 걸레받이 실리콘 보수나 재시공을 맡기면 어떻게 진행되나요?',
    a: '디테일라인(대표 직접 시공)은 동탄을 포함한 화성·수원·용인 등 서울·경기·인천 지역에서 기존 들뜬 실리콘을 제거한 뒤 재시공합니다. 걸레받이 실리콘 참고가는 평당 1.2~1.5만 원이며, 기존 실리콘이 갈라지거나 틈이 벌어진 상태에서 덧바르면 금방 다시 떨어지므로 1차 제거 후 작업합니다. 바닥재(마루·장판)와 걸레받이 색상에 맞춰 실리콘 컬러를 조율해 이질감을 줄입니다. 가구(붙박이장·냉장고·소파 등)로 막힌 구간은 이동이 불가능할 경우 시공 범위에서 제외될 수 있습니다.',
  },
  {
    q: '욕조나 샤워부스 실리콘에 곰팡이가 심한데, 제거하고 새로 쏘면 해결되나요?',
    a: '기존 곰팡이 실리콘을 완전히 제거한 뒤 바이오(항균) 실리콘으로 재시공하면 깔끔하게 복원됩니다. 실리콘 내부까지 깊이 번진 검은 곰팡이는 락스나 세제로도 완전히 지워지지 않습니다. 욕조 테두리는 참고가 15만 원, 샤워부스 테두리는 7만 원, 욕실 전체(1개소)는 20만 원 기준이며, 제거 후 습기가 남아 있으면 접착력이 떨어지므로 건조 과정을 거쳐 시공합니다. 욕조 자체가 흔들리거나 하부 방수 문제가 있는 경우 실리콘만으로 누수를 막을 수 없습니다.',
  },
  {
    q: '주방 싱크대 상판 실리콘 재시공 비용과 주의할 점은 무엇인가요?',
    a: '주방 싱크대 상판 실리콘 참고가는 15만 원이며, 상판과 벽체(타일) 사이의 오염·습기를 완전히 제거한 뒤 시공해야 합니다. 싱크대는 기름때와 음식물 물기가 자주 닿아 실리콘 변색·박리가 잦은 구역이며, 기존 실리콘 제거 후 유분기와 물기를 깨끗이 닦아내야 새 실리콘이 오래 유지됩니다. 실리콘이 완전히 마르기 전까지는 개수대 주변 물 사용을 피하는 것이 좋습니다. 주방 상판 자체가 내려앉았거나 벽체와 간격이 과도하게 벌어진 경우 별도 보강이 필요할 수 있습니다.',
  },
  {
    q: '실내 창틀 실리콘과 외부 창틀 누수 코킹의 차이는 무엇인가요?',
    a: '실내 창틀(참고가 3만 원부터)은 마감·단열·미관 위주이며, 외부 창틀 누수 코킹(참고가 25만 원부터, 장비 별도)은 빗물 유입 차단이 목적입니다. 빗물이 벽을 타고 실내로 들어오는 누수 현상은 대부분 외부 창틀 균열에서 시작되므로 외부 코킹이 핵심이며, 외벽 작업은 날씨(비·강풍)의 영향을 크게 받으며 층수와 구조에 따라 로프나 스카이 장비가 필요할 수 있습니다. 실내외 동시 점검을 통해 누수 원인과 실내 마감 상태를 함께 파악하는 것이 효과적입니다. 외벽 콘크리트 크랙이나 샷시 프레임 자체 결함으로 인한 누수는 코킹만으로 해결되지 않을 수 있습니다.',
  },
  {
    q: '기존 실리콘 위에 그냥 덧방(덧씌우기)하면 안 되나요?',
    a: '기존 실리콘이 오염·노후화된 상태에서 덧방하면 접착력이 떨어져 쉽게 들뜨고 내부 곰팡이가 다시 번집니다. 실리콘은 경화된 실리콘 표면 위에서 접착력이 현저히 낮아지며, 겉만 덮어두면 보이지 않는 안쪽에서 수분이 고이고 곰팡이가 계속 증식합니다. 디테일라인은 재시공 시 기존 실리콘을 깔끔하게 제거한 뒤 새로 충진하는 것을 원칙으로 합니다. 특수 마감재가 손상될 우려가 큰 일부 구간은 현장 확인 후 작업 방식을 협의합니다.',
  },
  {
    q: '실리콘 코킹 후 언제부터 물을 쓰거나 창문을 열어도 되나요?',
    a: '시공 후 표면이 마르는 데는 수 시간이 걸리지만, 안정적인 경화를 위해 최소 24시간 이상 물 접촉과 강한 충격을 피하는 것이 좋습니다. 욕실이나 싱크대는 경화 전 물이 닿으면 표면이 울거나 접착력이 약해질 수 있으며, 실내 창틀은 시공 직후 창문을 세게 여닫지 않도록 주의해 주세요. 시공 중·직후 적당한 환기를 유지하면 경화와 냄새 배출에 도움이 됩니다. 기온이 낮거나 습도가 높은 환경에서는 경화 시간이 더 늘어날 수 있습니다.',
  },
  {
    q: '방 테두리(몰딩·마루) 실리콘이 벌어지는 이유는 무엇인가요?',
    a: '계절별 온도·습도 변화에 따른 자재의 수축·팽창과 건물 미세 움직임이 가장 흔한 원인입니다. 특히 겨울철 난방 시 실내 공기가 건조해지면서 목재 걸레받이와 마루가 수축해 틈이 벌어지며, 탄성이 유지되는 전용 실리콘으로 재시공하면 외관이 깔끔해지고 먼지·벌레 유입을 줄일 수 있습니다. 디테일라인은 대표가 직접 시공하여 마감 라인의 균일도를 유지합니다. 바닥 침수나 마루 본체 변형이 원인인 경우 실리콘 보수만으로 근본 해결이 어렵습니다.',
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
    idx: 'No. 01 · Move-in',
    href: '/info/move-in-order',
    title: '신축 입주 시공 순서',
    desc: '청소·줄눈·실리콘·코팅·탄성코트·가전 반입의 표준 순서.',
  },
  {
    idx: 'No. 02 · Why',
    href: '/info/why-grout',
    title: '줄눈시공 하는 이유',
    desc: '위생·미관·방수·비용 — 줄눈과 실리콘이 함께 필요한 이유.',
  },
  {
    idx: 'No. 03 · Pricing',
    href: '/info/kerafoxy-price',
    title: '줄눈시공 가격 안내',
    desc: '평형별 표준 단가. 실리콘 코킹은 현장 확인 후 별도 안내.',
  },
  {
    idx: 'No. 04 · Portfolio',
    href: '/portfolio',
    title: '시공 사례 모음',
    desc: '디테일라인이 시공한 욕실·베란다·현관·주방 실제 결과.',
  },
];

const SERVICE_AREAS = [
  '서울특별시',
  '경기도',
  '인천광역시',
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

export default function SiliconePage() {
  const navigate = useNavigate();

  useSeo();

  useEffect(() => {
    const pathname = '/info/silicone';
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
        { name: '실리콘 코킹 시공', url },
      ])
    );

    const cleanupService = injectJsonLd(
      'service-jsonld',
      serviceJsonLd({
        name: '실리콘 코킹 시공',
        description:
          '걸레받이·방 테두리·문틀·창틀·욕실·주방 실리콘 코킹 재시공과 균열·들뜸 보수. 디테일라인 대표 직접 시공, 서울·경기·인천 수도권 전역. 기존 실리콘 완전 제거·표면 정리·재시공 기준 참고 가격 범위 안내.',
        url,
        serviceType: '실리콘 코킹 · 재시공',
        areaServed: SERVICE_AREAS,
        priceRange: PRICE_RANGE,
        offers: PRICES.map((p) => ({
          name: p.item,
          price: p.offerPrice,
          description: p.offerDescription,
        })),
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
          <div className="hero-eyebrow hero-eyebrow-light">Grout Knowledge · 07</div>
          <h1 className="hero-title">
            걸레받이부터 욕실까지<em>,</em>
            <br />실리콘은 <em>대표가 직접</em>.
          </h1>
          <p className="hero-lede">
            걸레받이 · 방 테두리 · 문틀 · 창틀 · 욕실 · 주방.<br />
            수축·균열·곰팡이로 벌어진 실리콘을 제거하고 다시 쏩니다.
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
          <span className="crumb-here">실리콘 코킹 시공</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="sc-intro-grid">
            <h2 className="sc-intro-title">
              실리콘 코킹은<br /><em>대표가 직접</em> 합니다.
            </h2>
            <div className="sc-intro-body">
              <p>
                디테일라인은 줄눈 시공(3단계)은 <b>직영팀</b>이, 실리콘 코킹(4단계)은 <b>대표가 직접</b>,
                코팅·탄성코트(5단계)는 다시 <b>직영팀이 방문 시공</b>합니다. 세 공정 모두 한 곳에서
                일정을 맞춰 진행할 수 있어, 양생 시간과 순서가 어긋나는 일이 적습니다.
              </p>
              <p>
                실리콘은 건조·수축·자외선 때문에 시간이 지나면 벌어지고 변색됩니다. 그 위에
                덧방을 하면 들뜸과 곰팡이가 더 빨리 돌아오기 때문에, 디테일라인은{' '}
                <b>기존 실리콘을 완전히 제거한 뒤 표면을 정리하고 재시공</b>하는 것을 원칙으로 합니다.
              </p>
              <p>
                서울·경기·인천 수도권 전역에서 방문 시공하며, 강남·서초·송파·마포·성남·분당·수원·용인·화성·동탄 등에서
                자주 시공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 Areas ===== */}
      <section className="section bg-paper" data-screen-label="01 Areas">
        <div className="container">
          <SecHead
            num="01"
            ko="실리콘 시공 범위"
            en="Where We Work"
            title={
              <>
                어느 공간이든,<br />
                실리콘이 있다면 <em>재시공 가능</em>합니다.
              </>
            }
            lede="걸레받이 · 방 테두리 · 문틀·창틀 · 욕실·주방까지. 현장 상태에 맞춰 범위를 정합니다."
          />

          <div className="sc-area-grid">
            {AREAS.map((a) => (
              <article key={a.n} className="sc-area-card">
                <span className="sc-area-n">{a.n}</span>
                <h3 className="sc-area-title">{a.title}</h3>
                <p className="sc-area-body">{a.body}</p>
                <ul className="sc-area-points">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 Flow ===== */}
      <section className="section" data-screen-label="02 Flow">
        <div className="container">
          <SecHead
            num="02"
            ko="시공 흐름 · 주의사항"
            en="Workflow"
            title={
              <>
                덧방 대신,<br />
                <em>제거 → 정리 → 재시공</em>.
              </>
            }
            lede="수치(분·시간)는 제품·온습도에 따라 다르므로, 사용 가능 시점은 시공 완료 시 별도로 안내해 드립니다."
          />

          <ol className="sc-flow">
            {FLOW.map((f) => (
              <li key={f.n} className="sc-flow-row">
                <span className="sc-flow-n">{f.n}</span>
                <div className="sc-flow-text">
                  <h3 className="sc-flow-title">{f.title}</h3>
                  <p className="sc-flow-body">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="sc-flow-note">
            신축 입주 일정이 있다면{' '}
            <Link
              to="/info/move-in-order"
              className="text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              신축 입주 시공 순서 가이드 →
            </Link>
            에서 청소·줄눈·실리콘·코팅·탄성코트·가전 순서를 함께 확인해 보세요.
          </p>
        </div>
      </section>

      {/* ===== 03 Prices ===== */}
      <section className="section bg-paper" data-screen-label="03 Prices">
        <div className="container">
          <SecHead
            num="03"
            ko="실리콘 시공 참고 가격표"
            en="Reference Pricing"
            title={
              <>
                덧방 최저가가 아닌,<br />
                <em>제거·정리·재시공</em> 기준입니다.
              </>
            }
            lede="기존 실리콘 완전 제거 · 표면 정리 · 대표 직접 시공 포함 기준가입니다. 현장 상태·길이·난이도·출장비에 따라 변동할 수 있으며, 부가세·장비비 별도 여부는 상담 시 안내해 드립니다."
          />

          <div className="sc-price-wrap">
            <table className="sc-price-table">
              <thead>
                <tr>
                  <th scope="col">항목</th>
                  <th scope="col" className="sc-price-th-num">기준가</th>
                  <th scope="col">비고</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.k}>
                    <th scope="row" className="sc-price-item">
                      <span className="sc-price-k">{p.k}</span>
                      <span className="sc-price-name">{p.item}</span>
                    </th>
                    <td className="sc-price-value">{p.price}</td>
                    <td className="sc-price-note">{p.note ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <ul className="sc-price-cards" aria-hidden="true">
              {PRICES.map((p) => (
                <li key={p.k} className="sc-price-card">
                  <span className="sc-price-k">{p.k}</span>
                  <h3 className="sc-price-name">{p.item}</h3>
                  <p className="sc-price-value">{p.price}</p>
                  {p.note && <p className="sc-price-note">{p.note}</p>}
                </li>
              ))}
            </ul>
          </div>

          <p className="sc-price-caveat">
            위 금액은 최소 출장·완전 제거를 포함한 재시공 기준이며, 단순 덧방 최저가와는 작업 범위가 다릅니다. 현장 사진 한두 장이면 정확한 산정이 가능합니다.
          </p>
        </div>
      </section>

      {/* ===== 04 Service Area ===== */}
      <section className="section" data-screen-label="04 Service Area">
        <div className="container">
          <SecHead
            num="04"
            ko="시공 가능 지역"
            en="Service Area"
            title={
              <>
                서울·경기·인천<br />
                <em>수도권 전역</em> 방문 시공.
              </>
            }
            lede="자주 시공하는 지역을 중심으로 정리했습니다. 수도권 외 지역도 출장비를 협의한 후 진행할 수 있습니다."
          />

          <div className="sc-region-grid">
            <div className="sc-region-card">
              <span className="sc-region-k">서울</span>
              <p className="sc-region-body">
                강남 · 서초 · 송파 · 강동 · 마포 · 용산 · 성동 · 양천 · 영등포 · 종로 등.
                노후 아파트 보수부터 신축 입주 실리콘 코킹까지 폭넓게 시공합니다.
              </p>
            </div>
            <div className="sc-region-card">
              <span className="sc-region-k">경기</span>
              <p className="sc-region-body">
                성남 · 분당 · 수원 · 용인 · 화성 · 동탄 · 광명 · 과천 · 고양 · 일산 · 하남 등.
                신도시 신축 입주와 리모델링 실리콘 재시공 수요가 많은 지역입니다.
              </p>
            </div>
            <div className="sc-region-card">
              <span className="sc-region-k">인천</span>
              <p className="sc-region-body">
                송도 · 연수구 · 남동구 등. 신축 아파트 단지와 리모델링 현장 모두
                방문 시공이 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 05 FAQ ===== */}
      <section className="section bg-paper" data-screen-label="05 FAQ">
        <div className="container">
          <SecHead
            num="05"
            ko="자주 묻는 질문"
            en="FAQ"
            title={
              <>
                실리콘 시공 전에<br />
                <em>자주 받는 질문</em>입니다.
              </>
            }
            lede="참고 가격·덧방 금지 원칙·곰팡이 재시공·사용 가능 시점 등 상담 전에 자주 받는 질문입니다."
          />

          <dl className="sc-faq">
            {FAQS.map((f, i) => (
              <div key={i} className="sc-faq-row">
                <dt className="sc-faq-q">
                  <span className="sc-faq-mark">Q</span>
                  {f.q}
                </dt>
                <dd className="sc-faq-a">
                  <span className="sc-faq-mark sc-faq-mark-a">A</span>
                  <span>{f.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== 06 Related ===== */}
      <section className="section" data-screen-label="06 Related">
        <div className="container">
          <SecHead
            num="06"
            ko="관련 정보 더 보기"
            en="Related"
            title={
              <>
                줄눈과 실리콘을 함께 볼 수 있는 <em>네 가지</em>.
              </>
            }
            lede="입주 순서 · 줄눈 이유 · 가격 · 시공 사례 — 함께 보시면 결정이 쉬워집니다."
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
              걸레받이·방 테두리·욕실 실리콘이 <em>벌어지셨나요</em>?
            </h3>
            <p className="cta-sub">
              사진 한두 장이면 현장을 보지 않아도 상태 파악과 대략적인 안내가 가능합니다. 서울·경기·인천 수도권 전역 실리콘 코킹 방문 시공 상담.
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

      <style>{SC_CSS}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const SC_CSS = `
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리.
   이하 룰은 silicone 페이지 고유. */

/* ===== Intro ===== */
.sc-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .sc-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.sc-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.sc-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.sc-intro-body p { margin: 0; }
.sc-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}

/* ===== Areas (4 cards) ===== */
.sc-area-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 820px) {
  .sc-area-grid { grid-template-columns: 1fr; }
}
.sc-area-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 28px 28px 26px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all .25s ease;
}
.sc-area-card:hover {
  border-color: var(--line-strong);
  transform: translateY(-2px);
}
.sc-area-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 22px;
  color: var(--accent);
  font-weight: 400;
  letter-spacing: -0.01em;
  line-height: 1;
}
.sc-area-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
  word-break: keep-all;
}
.sc-area-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
.sc-area-points {
  list-style: none;
  margin: 8px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border-top: 1px dashed var(--line);
  padding-top: 12px;
}
.sc-area-points li {
  font-size: 13px;
  line-height: 1.55;
  color: var(--ink-2);
  padding-left: 14px;
  position: relative;
  word-break: keep-all;
}
.sc-area-points li::before {
  content: '·';
  position: absolute;
  left: 2px;
  top: -2px;
  color: var(--accent);
  font-weight: 700;
}

/* ===== Flow (ordered steps) ===== */
.sc-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.sc-flow-row {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 32px;
  align-items: start;
  padding: 28px 8px;
  border-bottom: 1px solid var(--line);
}
.sc-flow-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 28px;
  color: var(--accent);
  font-weight: 400;
  line-height: 1;
  padding-top: 4px;
}
.sc-flow-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.sc-flow-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.sc-flow-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
@media (max-width: 720px) {
  .sc-flow-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; }
  .sc-flow-n { font-size: 24px; padding-top: 0; }
}
.sc-flow-note {
  margin: 28px 0 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  word-break: keep-all;
}

/* ===== Price table ===== */
.sc-price-wrap {
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}
.sc-price-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  color: var(--ink);
}
.sc-price-table thead th {
  text-align: left;
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-2);
  padding: 14px 16px;
  border-bottom: 1px solid var(--line);
  background: var(--bg);
}
.sc-price-th-num { text-align: right; }
.sc-price-table tbody tr {
  border-bottom: 1px solid var(--line);
}
.sc-price-table tbody tr:last-child { border-bottom: 0; }
.sc-price-table th[scope="row"] {
  font-weight: 500;
  text-align: left;
  padding: 18px 16px;
  vertical-align: middle;
  width: 44%;
}
.sc-price-table td { padding: 18px 16px; vertical-align: middle; }
.sc-price-item { display: flex; flex-direction: column; gap: 4px; }
.sc-price-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.sc-price-name {
  font-family: 'Noto Serif KR', serif;
  font-size: 16px;
  font-weight: 500;
  letter-spacing: -0.005em;
  color: var(--ink);
  line-height: 1.4;
  word-break: keep-all;
}
.sc-price-value {
  text-align: right;
  font-family: 'Noto Serif KR', serif;
  font-size: 18px;
  font-weight: 500;
  color: var(--accent-deep);
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.sc-price-note {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
  word-break: keep-all;
}
/* 모바일: 테이블 숨기고 카드 리스트로 */
.sc-price-cards {
  display: none;
  list-style: none;
  margin: 0;
  padding: 0;
}
@media (max-width: 720px) {
  .sc-price-table { display: none; }
  .sc-price-cards {
    display: flex;
    flex-direction: column;
  }
  .sc-price-card {
    padding: 20px 20px;
    border-bottom: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .sc-price-card:last-child { border-bottom: 0; }
  .sc-price-card .sc-price-value {
    text-align: left;
    font-size: 20px;
  }
}
.sc-price-caveat {
  margin: 24px 0 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  word-break: keep-all;
}

/* ===== Service Area (3 cards) ===== */
.sc-region-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
@media (max-width: 820px) {
  .sc-region-grid { grid-template-columns: 1fr; }
}
.sc-region-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 24px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sc-region-k {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.sc-region-body {
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== FAQ ===== */
.sc-faq {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.sc-faq-row {
  border-bottom: 1px solid var(--line);
  padding: 22px 4px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.sc-faq-q {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 10px;
  align-items: start;
  font-family: 'Noto Serif KR', serif;
  font-size: 16.5px;
  font-weight: 500;
  color: var(--ink);
  letter-spacing: -0.005em;
  line-height: 1.45;
  word-break: keep-all;
}
.sc-faq-a {
  display: grid;
  grid-template-columns: 24px 1fr;
  gap: 10px;
  align-items: start;
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  word-break: keep-all;
}
.sc-faq-mark {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 15px;
  color: var(--accent);
  line-height: 1.45;
}
.sc-faq-mark-a { color: var(--muted-2); }

/* related/cta-band/btn은 글로벌(src/index.css) 처리 */
`;
