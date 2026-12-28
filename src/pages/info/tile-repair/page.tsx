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

// 가격·담당은 services.data.json(SSOT)에서 가져옵니다. 숫자 변경은 그 파일에서만.
const SERVICE = getService('tile-repair')!;
const PRICES = getServiceItems('tile-repair');
const PRICE_RANGE = getPriceRange('tile-repair');
const OFFERS = getOffers('tile-repair');

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const HERO_META = [
  { k: '담당', v: '대표 직접', small: '타일 보수' },
  { k: '범위', v: '부분 보수 중심', small: '전체 교체 아님' },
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
    title: '타일 크랙(금)',
    body: '사용 중 충격·구조 수축으로 타일 면에 금이 간 경우입니다. 한두 장에 국한되면 해당 장만 부분 교체로 처리하는 경우가 많습니다.',
  },
  {
    n: '02',
    title: '깨짐 · 모서리 파손',
    body: '물건을 떨어뜨렸거나 걸레받이·문틀 모서리의 타일이 깨진 경우. 바탕이 멀쩡하면 깨진 장만 들어내고 같은 규격으로 교체합니다.',
  },
  {
    n: '03',
    title: '들뜸 · 공명음',
    body: '타일을 두드렸을 때 다른 부분과 소리가 다르거나 미세하게 솟은 경우입니다. 방치하면 떨어지므로 해당 장을 재부착·재시공합니다.',
  },
  {
    n: '04',
    title: '줄눈 깨짐 동반',
    body: '타일 보수와 함께 기존 줄눈이 망가진 경우, 줄눈시공을 함께 진행하면 마감이 깔끔하게 유지됩니다.',
  },
];

interface DecisionRow {
  k: string;
  title: string;
  body: string;
}

const DECISION: DecisionRow[] = [
  {
    k: 'PR · 01',
    title: '부분 보수를 권장하는 경우',
    body: '피해 타일이 1~수장이고, 주변 타일·바탕·방수층이 멀쩡하며, 동일 규격의 여유 타일이 있거나 유사 타일 확보가 가능한 경우.',
  },
  {
    k: 'PR · 02',
    title: '전체 교체(욕실 리모델링)로 넘어가야 하는 경우',
    body: '타일 들뜸이 넓은 범위에서 확인되거나, 방수층 손상·누수가 의심되거나, 동일 규격 확보가 불가능해 색차가 크게 날 수밖에 없는 경우.',
  },
  {
    k: 'PR · 03',
    title: '디테일라인이 다루는 범위',
    body: '욕실·화장실·베란다·현관 등의 부분 보수와 그에 따른 줄눈·실리콘 재시공. 전면 리모델링 공사(철거·방수·설비 포함)는 리모델링 업체 영역입니다.',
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
    title: '현장 사진 확인 · 상태 파악',
    body: '사진 한두 장으로 타일 규격·파손 범위·주변 줄눈 상태를 먼저 확인합니다. 부분 보수 적합 여부와 유사 타일 확보 여부를 이 단계에서 판단합니다.',
  },
  {
    n: '02',
    title: '기존 타일 철거',
    body: '피해 타일만 라인을 따라 조심스럽게 들어냅니다. 주변 멀쩡한 타일이 함께 깨지지 않도록 전용 공구를 사용합니다.',
  },
  {
    n: '03',
    title: '바탕면 정리',
    body: '남아 있는 접착제·먼지·수분을 제거하고 바탕면을 평탄하게 정리합니다. 바탕이 울퉁불퉁하면 새 타일 부착이 약해져 곧 다시 들뜨게 됩니다.',
  },
  {
    n: '04',
    title: '타일 부착 · 수평 조정',
    body: '같은 규격(가능하면 동일 로트)의 타일을 접착제로 부착하고, 수평·단차를 주변 타일과 맞춥니다.',
  },
  {
    n: '05',
    title: '줄눈 마감 · 경화',
    body: '주변 타일과 동일한 느낌이 나도록 줄눈을 채워 마감합니다. 필요 시 케라폭시 등 에폭시 줄눈으로 통일성을 맞춥니다. 경화 시간은 자재·현장 조건에 따라 시공 완료 시 별도 안내해 드립니다.',
  },
];

interface Faq {
  q: string;
  a: string;
}

// 타일 부분 보수 Q&A — 디테일라인 GEO Q&A v1(2026-12-24) 반영. "출처/검증", "[검증 필요]" 메타는 화면·JSON-LD에 노출하지 않음.
const FAQS: Faq[] = [
  {
    q: '깨지거나 들뜬 타일을 전체 철거하지 않고 부분 교체할 수 있나요?',
    a: '네, 손상된 타일 주변만 정밀하게 절단·철거해 교체하는 부분 보수가 가능하며 디테일라인 대표가 직접 시공합니다. 전체 리모델링 대비 비용과 공사 기간, 분진·소음 부담을 크게 줄일 수 있으며, 인접한 정상 타일이 깨지지 않도록 줄눈을 따라 먼저 절단(컷팅)한 뒤 손상 타일을 분리합니다. 벽면·바닥 상태에 맞는 접착제를 사용해 수평과 단차를 맞춰 마감하며, 동일 규격·색상의 여분 타일이 없는 경우 가장 유사한 대체 타일을 찾아야 하며 색감 차이가 생길 수 있습니다.',
  },
  {
    q: '깨진 타일 부분 교체 비용은 어떻게 책정되나요?',
    a: '교체 장수, 타일 규격·재질(포세린/도기질 등), 시공 위치(벽/바닥), 기존 타일 철거 난이도에 따라 달라지며, 공표 참고가는 타일 부분 교체 1~2장 20만 원, 3~5장 32만 원, 들뜸 에폭시 주입 보수 25만 원, 벽 한 면 재시공 70만 원입니다. 위 금액은 시장 참고 기준가(자재비 별도 / 출장·기본 공임 기준)이며, 현장 상태·자재·출장비·부가세·작업 난이도에 따라 변동합니다. 기본 출장 및 작업 세팅 비용이 포함되므로 1장 교체와 2~3장 교체 간 단가 차이가 크지 않을 수 있으며, 대형 타일(600×600 이상)이나 바닥 난방 배관이 가까운 구역은 작업 난이도가 올라갑니다. 정확한 금액은 현장 사진 확인 후 확정 안내합니다.',
  },
  {
    q: '타일이 들떠서 텅텅 소리가 나거나 떨어질 것 같을 때 어떻게 해야 하나요?',
    a: '안전사고(낙하·파손) 위험이 있으므로 즉시 사용을 자제하고 압착·재부착 또는 부분 교체 점검을 받아야 합니다. 욕실 벽타일이 들뜬 상태로 방치되면 연쇄 탈락으로 이어질 수 있으며, 기존 타일이 깨지지 않고 멀쩡하다면 배면 정리 후 재부착하거나 들뜸 에폭시 주입 보수(참고가 25만 원, 현장 사진 확인 후 확정)를 검토할 수 있습니다. 여러 장이 동시에 들뜬 경우 단순 접착 불량인지 배면 습기·구조 문제인지 확인이 필요하며, 욕실 방수층 손상이나 구조적 균열이 동반된 경우 부분 보수만으로 재발을 막기 어렵습니다.',
  },
  {
    q: '여분 타일이 없어도 부분 보수가 가능한가요?',
    a: '관리실 확인 또는 유사 타일 매칭으로 진행할 수 있으나, 100% 동일한 색상·패턴을 찾지 못할 수 있습니다. 아파트의 경우 단지 관리사무소나 하자보수 센터에 동일 모델 여분 타일이 남아 있는 경우가 많으며, 단종된 타일은 크기와 표면 질감(유광/무광)이 가장 비슷한 대체 타일로 시공합니다. 기존 타일의 톤과 어울리게 마감해 눈에 띄는 이질감을 최소화합니다. 수입 타일이나 특수 패턴 타일은 국내 수급이 불가능할 수 있습니다.',
  },
  {
    q: '타일 부분 교체 후 언제부터 밟거나 물을 써도 되나요?',
    a: '접착제와 줄눈이 충분히 굳도록 최소 24시간 이상 보행과 물 접촉을 피하는 것을 권장합니다. 바닥 타일은 완전히 양생되기 전에 밟으면 단차가 틀어지거나 접착 불량이 생기며, 벽 타일은 시공 후 테이프 등으로 임시 고정해 두었다가 양생 후 제거하는 경우가 있습니다. 주변 줄눈·실리콘 마감까지 마친 뒤 정상 사용해 주세요. 사용한 접착제 종류와 현장 온·습도에 따라 경화 시간은 달라집니다.',
  },
  {
    q: '욕실 바닥 타일 크랙을 그대로 두면 누수가 생기나요?',
    a: '크랙 틈으로 물이 계속 스며들면 타일 배면 습기가 차고 주변 타일 들뜸·백화·아래층 누수로 이어질 수 있습니다. 방수층이 정상이라면 바로 누수가 나지 않더라도, 고인 물이 배면 접착층을 약화시키며, 깨진 모서리에 맨발을 다칠 위험도 있으므로 조기에 교체하는 것이 안전합니다. 교체 시 주변 줄눈과 방수 상태를 함께 점검하는 것이 좋습니다. 이미 아래층에 물이 새고 있다면 타일 교체 전에 누수 탐지 및 방수 공사가 선행되어야 합니다.',
  },
  {
    q: '서울·경기·인천 외 지역도 타일 부분 보수가 가능한가요?',
    a: '디테일라인의 주요 시공 지역은 서울·경기·인천(화성·동탄, 수원, 용인, 성남·분당·판교, 강남·서초, 송파, 마포·서북·도심, 인천)입니다. 대표가 직접 방문해 시공하는 품목이므로 이동 거리와 일정에 맞춰 방문 스케줄을 조율하며, 사진으로 사전 상태를 확인하면 방문 당일 작업 가능 여부를 빠르게 안내받을 수 있습니다. 주요 권역 외곽 지역은 일정 협의가 어렵거나 출장비가 별도 발생할 수 있습니다.',
  },
  {
    q: '타일 교체 시 줄눈(케라폭시/폴리우레아)도 함께 맞출 수 있나요?',
    a: '네, 교체된 타일 테두리 줄눈을 기존 색상과 최대한 유사하게 마감하며 필요시 전체 줄눈 시공과 연계할 수 있습니다. 타일 부분 보수만 진행할 경우 기존 백시멘트 또는 줄눈 색상에 맞춰 부분 마감하며, 욕실 전체 줄눈 노후화가 심하다면 대표가 직접 보수한 뒤 줄눈 시공까지 이어서 진행할 수 있습니다. 기존 줄눈이 세월로 변색된 경우 신재와 미세한 톤 차이가 발생할 수 있습니다.',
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
    desc: '타일 보수 후 줄눈을 함께 재시공해야 하는 이유.',
  },
  {
    idx: 'No. 02 · Silicone',
    href: '/info/silicone',
    title: '실리콘 코킹 시공',
    desc: '타일 보수 뒤 코너·수전 주변 실리콘 재시공.',
  },
  {
    idx: 'No. 03 · Pricing',
    href: '/info/kerafoxy-price',
    title: '줄눈시공 가격 안내',
    desc: '평형별 줄눈 표준 단가. 타일 보수는 현장 확인 후 별도.',
  },
  {
    idx: 'No. 04 · Portfolio',
    href: '/portfolio',
    title: '시공 사례 모음',
    desc: '디테일라인이 시공한 욕실·베란다·현관·주방 결과.',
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

export default function TileRepairPage() {
  const navigate = useNavigate();

  useSeo();

  useEffect(() => {
    const pathname = '/info/tile-repair';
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
        { name: '타일 부분 보수', url },
      ])
    );

    const cleanupService = injectJsonLd(
      'service-jsonld',
      serviceJsonLd({
        name: SERVICE.name,
        description:
          '욕실·화장실·베란다·현관 깨짐·크랙·들뜸 타일 부분 교체·보수와 주변 줄눈 재시공. 디테일라인 대표 직접 시공, 서울·경기·인천 수도권 전역. 시장 참고 기준가 포함 — 자재비 별도, 현장 사진 확인 후 확정 안내.',
        url,
        serviceType: '타일 부분 보수 · 교체',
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
          <div className="hero-eyebrow hero-eyebrow-light">Grout Knowledge · 08</div>
          <h1 className="hero-title">
            깨진 한 장 때문에<em>,</em>
            <br />전체를 뜯지 않아도 됩니다.
          </h1>
          <p className="hero-lede">
            욕실·화장실·베란다·현관의 깨짐·크랙·들뜸 타일.<br />
            피해 부위만 들어내 부분 보수하고, 줄눈까지 함께 마감합니다.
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
          <span className="crumb-here">타일 부분 보수</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="tr-intro-grid">
            <h2 className="tr-intro-title">
              전체 리모델링 전,<br /><em>부분 보수</em>부터 보세요.
            </h2>
            <div className="tr-intro-body">
              <p>
                타일 한두 장이 깨졌다고 해서 욕실 전체를 뜯어야 하는 경우는 많지 않습니다.
                <b>주변 타일·바탕·방수층이 멀쩡하다면</b>, 피해 부위만 들어내 같은 규격의 타일로 부분 교체하는 것이
                비용·시간·생활 불편 모두 유리합니다.
              </p>
              <p>
                디테일라인은 부분 보수와 함께, 그 주변에서 함께 틀어지는{' '}
                <b>줄눈·실리콘 재시공</b>을 한 번에 마감합니다. 전면 리모델링(철거·방수·설비)은
                리모델링 업체의 영역이며, 디테일라인이 다루는 범위가 아닙니다.
              </p>
              <p>
                비용은 타일 규격·파손 범위·동일 규격 확보 여부에 따라 차이가 커, 사진 한두 장을
                먼저 확인한 뒤 안내해 드립니다. 서울·경기·인천 수도권 전역에서 방문 시공합니다.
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
            ko="보수 가능한 증상"
            en="Symptoms"
            title={
              <>
                이런 증상이라면,<br />
                <em>부분 보수</em>로 해결됩니다.
              </>
            }
            lede="주변 타일·바탕이 멀쩡한 상태에서 특정 장의 문제만 있는 경우를 중심으로 다룹니다."
          />

          <div className="tr-sym-grid">
            {SYMPTOMS.map((s) => (
              <article key={s.n} className="tr-sym-card">
                <span className="tr-sym-n">{s.n}</span>
                <h3 className="tr-sym-title">{s.title}</h3>
                <p className="tr-sym-body">{s.body}</p>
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
            ko="부분 보수 vs 전체 교체 판단"
            en="Partial or Full"
            title={
              <>
                어디까지 손댈지,<br />
                <em>기준</em>을 알려드립니다.
              </>
            }
            lede="현장 사진으로 먼저 범위를 가늠한 뒤, 상담 시 구체적인 판단 기준을 함께 짚어드립니다."
          />

          <ul className="tr-decision">
            {DECISION.map((d) => (
              <li key={d.k} className="tr-decision-row">
                <span className="tr-decision-k">{d.k}</span>
                <div className="tr-decision-text">
                  <h3 className="tr-decision-title">{d.title}</h3>
                  <p className="tr-decision-body">{d.body}</p>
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
            ko="시공 흐름"
            en="Workflow"
            title={
              <>
                조심스럽게 들어내고,<br />
                <em>깔끔하게 마감</em>합니다.
              </>
            }
            lede="수치(분·시간)는 자재·현장 조건에 따라 달라지며, 사용 가능 시점은 시공 완료 시 별도로 안내해 드립니다."
          />

          <ol className="tr-flow">
            {FLOW.map((f) => (
              <li key={f.n} className="tr-flow-row">
                <span className="tr-flow-n">{f.n}</span>
                <div className="tr-flow-text">
                  <h3 className="tr-flow-title">{f.title}</h3>
                  <p className="tr-flow-body">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="tr-flow-note">
            줄눈·실리콘을 함께 보실 분은{' '}
            <Link
              to="/info/silicone"
              className="text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              실리콘 코킹 시공 →
            </Link>
            과{' '}
            <Link
              to="/info/kerafoxy-price"
              className="text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              줄눈 가격 안내 →
            </Link>
            도 함께 확인해 보세요.
          </p>
        </div>
      </section>

      {/* ===== 04 Prices ===== */}
      <section className="section" data-screen-label="04 Prices">
        <div className="container">
          <SecHead
            num="04"
            ko="타일 부분 보수 참고 가격표"
            en="Reference Pricing"
            title={
              <>
                자재비 별도,<br />
                <em>출장·기본 공임</em> 기준가입니다.
              </>
            }
            lede={SERVICE.note}
          />

          <div className="tr-price-wrap">
            <table className="tr-price-table">
              <thead>
                <tr>
                  <th scope="col">항목</th>
                  <th scope="col" className="tr-price-th-num">기준가</th>
                  <th scope="col">단위</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.k}>
                    <th scope="row" className="tr-price-item">{p.k}</th>
                    <td className="tr-price-value">{p.priceLabel}</td>
                    <td className="tr-price-note">{p.unit ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="tr-price-cards" aria-hidden="true">
              {PRICES.map((p) => (
                <li key={p.k} className="tr-price-card">
                  <h3 className="tr-price-name">{p.k}</h3>
                  <p className="tr-price-value">{p.priceLabel}</p>
                  {p.unit && <p className="tr-price-note">단위 · {p.unit}</p>}
                </li>
              ))}
            </ul>
          </div>

          <p className="tr-price-caveat">
            시장 참고 기준가이며, 현장 상태·자재·출장비·부가세·작업 난이도에 따라 변동됩니다. 정확한 금액은 현장 사진 확인 후 확정 안내해 드립니다.
          </p>
        </div>
      </section>

      {/* ===== 05 Service Area ===== */}
      <section className="section bg-paper" data-screen-label="05 Service Area">
        <div className="container">
          <SecHead
            num="05"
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

          <div className="tr-region-grid">
            <div className="tr-region-card">
              <span className="tr-region-k">서울</span>
              <p className="tr-region-body">
                강남 · 서초 · 송파 · 강동 · 마포 · 용산 · 성동 · 양천 · 영등포 · 종로 등.
                노후 아파트 타일 부분 교체부터 신축 보수까지 방문 시공합니다.
              </p>
            </div>
            <div className="tr-region-card">
              <span className="tr-region-k">경기</span>
              <p className="tr-region-body">
                성남 · 분당 · 수원 · 용인 · 화성 · 동탄 · 광명 · 과천 · 고양 · 일산 · 하남 등.
                신도시·구축 모두 방문 시공 가능합니다.
              </p>
            </div>
            <div className="tr-region-card">
              <span className="tr-region-k">인천</span>
              <p className="tr-region-body">
                송도 · 연수구 · 남동구 등. 신축 아파트와 리모델링 현장 모두
                방문 시공이 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 06 FAQ ===== */}
      <section className="section" data-screen-label="06 FAQ">
        <div className="container">
          <SecHead
            num="06"
            ko="자주 묻는 질문"
            en="FAQ"
            title={
              <>
                타일 부분 보수 전에<br />
                <em>자주 받는 질문</em>입니다.
              </>
            }
            lede="참고 가격·부분 보수 범위·동반 공정 등 상담 전 자주 받는 질문입니다."
          />

          <dl className="tr-faq">
            {FAQS.map((f, i) => (
              <div key={i} className="tr-faq-row">
                <dt className="tr-faq-q">
                  <span className="tr-faq-mark">Q</span>
                  {f.q}
                </dt>
                <dd className="tr-faq-a">
                  <span className="tr-faq-mark tr-faq-mark-a">A</span>
                  <span>{f.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== 07 Related ===== */}
      <section className="section bg-paper" data-screen-label="07 Related">
        <div className="container">
          <SecHead
            num="07"
            ko="관련 정보 더 보기"
            en="Related"
            title={
              <>
                타일 보수와 함께 보면 좋은 <em>네 가지</em>.
              </>
            }
            lede="줄눈 · 실리콘 · 가격 · 사례 — 함께 보시면 결정이 쉬워집니다."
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
              타일이 깨지거나 들뜨셨나요?
            </h3>
            <p className="cta-sub">
              사진 한두 장이면 부분 보수 가능 여부와 대략적인 안내가 가능합니다. 서울·경기·인천 수도권 전역 방문 시공 상담.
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

      <style>{TR_CSS}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const TR_CSS = `
/* page/container/section/hero/eyebrow/sec-/crumb/btn/cta-band/related는 글로벌(src/index.css) 처리. */

/* ===== Intro ===== */
.tr-intro-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 72px;
  align-items: start;
}
@media (max-width: 900px) {
  .tr-intro-grid { grid-template-columns: 1fr; gap: 24px; }
}
.tr-intro-title {
  font-family: 'Noto Serif KR', serif;
  font-size: clamp(28px, 3.2vw, 40px);
  font-weight: 400;
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0;
  word-break: keep-all;
}
.tr-intro-body {
  font-size: 15.5px;
  color: var(--muted);
  line-height: 1.85;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.tr-intro-body p { margin: 0; }
.tr-intro-body b {
  font-weight: 500;
  color: var(--ink-2);
  border-bottom: 1px solid var(--accent);
  padding-bottom: 1px;
}

/* ===== Symptoms (4 cards) ===== */
.tr-sym-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
}
@media (max-width: 820px) {
  .tr-sym-grid { grid-template-columns: 1fr; }
}
.tr-sym-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: all .25s ease;
}
.tr-sym-card:hover { border-color: var(--line-strong); transform: translateY(-2px); }
.tr-sym-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 22px;
  color: var(--accent);
  font-weight: 400;
  line-height: 1;
}
.tr-sym-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.tr-sym-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== Decision (editorial row list) ===== */
.tr-decision {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.tr-decision-row {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 32px;
  align-items: start;
  padding: 26px 8px;
  border-bottom: 1px solid var(--line);
}
.tr-decision-k {
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
  padding-top: 4px;
}
.tr-decision-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.tr-decision-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.tr-decision-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
@media (max-width: 720px) {
  .tr-decision-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; }
}

/* ===== Flow ===== */
.tr-flow {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.tr-flow-row {
  display: grid;
  grid-template-columns: 84px 1fr;
  gap: 32px;
  align-items: start;
  padding: 28px 8px;
  border-bottom: 1px solid var(--line);
}
.tr-flow-n {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-size: 28px;
  color: var(--accent);
  font-weight: 400;
  line-height: 1;
  padding-top: 4px;
}
.tr-flow-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.tr-flow-title {
  font-family: 'Noto Serif KR', serif;
  font-size: 19px;
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
  margin: 0;
  line-height: 1.35;
}
.tr-flow-body {
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}
@media (max-width: 720px) {
  .tr-flow-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; }
  .tr-flow-n { font-size: 24px; padding-top: 0; }
}
.tr-flow-note {
  margin: 28px 0 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  word-break: keep-all;
}

/* ===== Service Area ===== */
.tr-region-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
@media (max-width: 820px) { .tr-region-grid { grid-template-columns: 1fr; } }
.tr-region-card {
  background: var(--paper);
  border: 1px solid var(--line);
  padding: 24px 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.tr-region-k {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent);
}
.tr-region-body {
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0;
  word-break: keep-all;
}

/* ===== FAQ ===== */
.tr-faq {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.tr-faq-row {
  border-bottom: 1px solid var(--line);
  padding: 22px 4px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.tr-faq-q {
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
.tr-faq-a {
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
.tr-faq-mark {
  font-family: 'Noto Serif KR', serif;
  font-style: italic;
  font-weight: 500;
  font-size: 15px;
  color: var(--accent);
  line-height: 1.45;
}
.tr-faq-mark-a { color: var(--muted-2); }

/* ===== Price table ===== */
.tr-price-wrap { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--paper); }
.tr-price-table { width: 100%; border-collapse: collapse; font-size: 14.5px; color: var(--ink); }
.tr-price-table thead th { text-align: left; font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted-2); padding: 14px 16px; border-bottom: 1px solid var(--line); background: var(--bg); }
.tr-price-th-num { text-align: right; }
.tr-price-table tbody tr { border-bottom: 1px solid var(--line); }
.tr-price-table tbody tr:last-child { border-bottom: 0; }
.tr-price-table th[scope="row"] { font-weight: 500; text-align: left; padding: 18px 16px; vertical-align: middle; width: 55%; font-family: 'Noto Serif KR', serif; font-size: 16px; letter-spacing: -0.005em; color: var(--ink); line-height: 1.4; word-break: keep-all; }
.tr-price-table td { padding: 18px 16px; vertical-align: middle; }
.tr-price-item { font-family: 'Noto Serif KR', serif; font-size: 16px; }
.tr-price-value { text-align: right; font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 500; color: var(--accent-deep); letter-spacing: -0.01em; white-space: nowrap; }
.tr-price-note { color: var(--muted); font-size: 13px; line-height: 1.6; word-break: keep-all; }
.tr-price-cards { display: none; list-style: none; margin: 0; padding: 0; }
@media (max-width: 720px) {
  .tr-price-table { display: none; }
  .tr-price-cards { display: flex; flex-direction: column; }
  .tr-price-card { padding: 20px; border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 6px; }
  .tr-price-card:last-child { border-bottom: 0; }
  .tr-price-name { font-family: 'Noto Serif KR', serif; font-size: 16px; font-weight: 500; margin: 0; color: var(--ink); line-height: 1.4; word-break: keep-all; }
  .tr-price-card .tr-price-value { text-align: left; font-size: 20px; }
}
.tr-price-caveat { margin: 24px 0 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); word-break: keep-all; }
`;
