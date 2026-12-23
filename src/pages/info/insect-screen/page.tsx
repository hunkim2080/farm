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

const SERVICE = getService('insect-screen')!;
const PRICES = getServiceItems('insect-screen');
const PRICE_RANGE = getPriceRange('insect-screen');
const OFFERS = getOffers('insect-screen');

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const HERO_META = [
  { k: '담당', v: '대표 직접', small: '미세방충망 교체' },
  { k: '범위', v: '미세방충망', small: '교체·시공 중심' },
  { k: '지역', v: '수도권 전역', small: '서울·경기·인천' },
  { k: '안내', v: '현장 사진', small: '확인 후 산정' },
];

interface Need {
  n: string;
  title: string;
  body: string;
}

const NEEDS: Need[] = [
  {
    n: '01',
    title: '찢어짐 · 구멍',
    body: '벌레·날벌레가 들어오기 시작하면 틀 안의 방충망이 이미 찢어져 있거나 구멍이 난 경우가 많습니다. 창문을 닫아도 틈이 생기면 교체가 답입니다.',
  },
  {
    n: '02',
    title: '노후·탄성 저하',
    body: '오래된 방충망은 UV·먼지로 섬유가 삭아 손으로 눌러 보면 쉽게 늘어나거나 찢어집니다. 환기 창이 많은 집은 체감 효과가 커집니다.',
  },
  {
    n: '03',
    title: '미세먼지·날벌레 유입',
    body: '일반 방충망보다 촘촘한 미세방충망으로 바꾸면 모기·날파리뿐 아니라 꽃가루·미세먼지의 유입도 눈에 띄게 줄어듭니다.',
  },
  {
    n: '04',
    title: '신축 입주 · 리모델링 준비',
    body: '입주·리모델링 시 창호 상태는 양호해도 방충망은 노후·오염이 심한 경우가 많습니다. 입주 청소·실리콘 코킹 일정에 맞춰 함께 교체하면 효율적입니다.',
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
    title: '현장 사진 · 치수 확인',
    body: '창틀 종류와 수량, 기존 방충망 상태를 사진으로 먼저 확인합니다. 미세방충망 교체 적합 여부와 대략적인 작업 범위를 이 단계에서 정합니다.',
  },
  {
    n: '02',
    title: '방충망 틀 분리',
    body: '창틀에서 방충망 프레임을 안전하게 분리합니다. 틀에 변형·파손이 있으면 사진 상담 시 함께 안내해 드립니다.',
  },
  {
    n: '03',
    title: '기존 망 · 고정재 제거',
    body: '찢어지거나 삭은 기존 망과 고정재를 완전히 제거하고 프레임을 정리합니다. 먼지·이물질이 남으면 새 망의 장력이 흐트러집니다.',
  },
  {
    n: '04',
    title: '미세방충망 재단 · 장력 정리',
    body: '창틀 치수에 맞게 미세방충망을 재단한 뒤 고정합니다. 전체적으로 장력이 균일해야 처지지 않고 벌레 유입도 차단됩니다.',
  },
  {
    n: '05',
    title: '프레임 설치 · 작동 확인',
    body: '프레임을 다시 창틀에 설치하고, 여닫는 동작·레일 접촉·수평을 확인합니다. 필요 시 간단한 조정으로 마감합니다.',
  },
];

interface Combo {
  k: string;
  title: string;
  body: string;
}

const COMBOS: Combo[] = [
  {
    k: 'CB · 01',
    title: '실리콘 코킹과 함께',
    body: '창틀 실리콘이 변색·갈라졌다면 방충망 교체와 함께 실리콘 재시공을 묶는 편이 한 번의 방문으로 끝나고 이후 유지관리가 쉽습니다.',
  },
  {
    k: 'CB · 02',
    title: '베란다 탄성코트와 함께',
    body: '베란다 벽·천장 탄성코트 일정이 있다면, 방충망 교체는 탄성코트 전에 끝내는 편이 보양·먼지 관리에 유리합니다.',
  },
  {
    k: 'CB · 03',
    title: '신축 입주 순서 맞추기',
    body: '입주 청소 → 줄눈 → 실리콘 · 방충망 → 코팅·탄성코트 → 가전 순서로 묶으면 공정 사이에 서로를 긁거나 더럽히는 일을 줄일 수 있습니다.',
  },
];

interface Faq {
  q: string;
  a: string;
}

const FAQS: Faq[] = [
  {
    q: '미세방충망 교체 비용은 얼마인가요?',
    a: '시장 참고 기준가는 다음과 같습니다. 소형 창(욕실·주방) 3만 원, 일반 방 창 4만 5천 원, 대형 창(거실·베란다) 7만 5천 원, 30평대 전체 7~8짝 42만 원 선입니다. 창틀 수·크기·기존 상태·출장비·부가세에 따라 변동할 수 있으며, 정확한 금액은 현장 사진 확인 후 확정 안내해 드립니다.',
  },
  {
    q: '미세방충망과 일반 방충망의 차이가 큰가요?',
    a: '미세방충망은 일반 방충망보다 촘촘한 구조로, 모기·날파리 같은 큰 벌레뿐 아니라 꽃가루·미세먼지의 유입을 줄이는 효과가 있습니다. 환기창이 많은 아파트·베란다·미세먼지에 민감한 가족에게 체감 차이가 큽니다.',
  },
  {
    q: '창문·창틀은 그대로 두고 방충망만 교체할 수 있나요?',
    a: '대부분 가능합니다. 창틀·창호의 구조에 큰 변형이 없다면 방충망 프레임만 분리해 미세방충망으로 교체합니다. 틀 자체에 뒤틀림·파손이 있다면 사진 상담 시 함께 안내해 드립니다.',
  },
  {
    q: '교체 후 벌레·먼지 유입이 완전히 사라지나요?',
    a: '방충망 자체는 유입을 줄이는 역할이고, 창틀 틈(실리콘 노후)이 함께 벌어져 있으면 유입은 계속됩니다. 창틀 실리콘이 변색·갈라진 경우 실리콘 코킹 재시공을 함께 권장하는 이유입니다.',
  },
  {
    q: '시공 비용은 얼마인가요?',
    a: '창틀 수·크기·기존 방충망 상태에 따라 차이가 커, 디테일라인은 현장 사진을 먼저 확인한 뒤 금액을 안내해 드립니다. 상담 시 사진 한두 장이면 정확한 산정이 가능합니다.',
  },
  {
    q: '어느 지역까지 방문 시공이 가능한가요?',
    a: '서울·경기·인천 수도권 전역이 기본 방문 지역입니다. 서울의 강남·서초·송파·마포, 경기의 성남·분당·수원·용인·화성·동탄 등 자주 시공하는 지역 외에도 수도권 내 대부분 지역에서 방문 시공이 가능하며, 그 외 지역은 출장비를 협의한 후 진행합니다.',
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
    desc: '창틀 실리콘 재시공을 방충망 교체와 함께.',
  },
  {
    idx: 'No. 02 · Move-in',
    href: '/info/move-in-order',
    title: '신축 입주 시공 순서',
    desc: '청소·줄눈·실리콘·방충망·코팅 순서 묶기.',
  },
  {
    idx: 'No. 03 · Portfolio',
    href: '/portfolio',
    title: '시공 사례 모음',
    desc: '디테일라인이 시공한 욕실·베란다·현관 결과.',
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

export default function InsectScreenPage() {
  const navigate = useNavigate();

  useSeo();

  useEffect(() => {
    const pathname = '/info/insect-screen';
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
        { name: '미세방충망 교체', url },
      ])
    );

    const cleanupService = injectJsonLd(
      'service-jsonld',
      serviceJsonLd({
        name: SERVICE.name,
        description:
          '아파트 베란다·거실·방 미세방충망 교체와 시공. 디테일라인 대표 직접 시공, 서울·경기·인천 수도권 전역. 창틀 실리콘 재시공·베란다 탄성코트·입주 공정과 묶어 진행 가능. 시장 참고 기준가 포함 — 현장 사진 확인 후 확정 안내.',
        url,
        serviceType: '미세방충망 교체 · 시공',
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
          <div className="hero-eyebrow hero-eyebrow-light">Grout Knowledge · 09</div>
          <h1 className="hero-title">
            촘촘하게,<em>조용히</em>.
            <br />미세방충망으로 바꿉니다.
          </h1>
          <p className="hero-lede">
            찢어진 방충망·노후 메시·미세먼지·날벌레 유입.<br />
            창틀 치수에 맞춰 미세방충망으로 교체해 드립니다.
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
          <span className="crumb-here">미세방충망 교체</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="is-intro-grid">
            <h2 className="is-intro-title">
              환기와 차단을<br />
              <em>동시에</em>.
            </h2>
            <div className="is-intro-body">
              <p>
                창문을 닫고 있어도 벌레·먼지가 들어오신다면, 대부분 원인은 <b>방충망의 미세한 찢어짐과 노후</b>입니다.
                일반 방충망보다 촘촘한 미세방충망으로 바꾸면 모기·날파리뿐 아니라 꽃가루·미세먼지 유입도 함께 줄어듭니다.
              </p>
              <p>
                디테일라인은 베란다·거실·방 창틀의 미세방충망 교체·시공에 집중합니다.
                작업은 <b>대표가 직접 방문 시공</b>하며, 창틀 치수를 맞춰 재단한 뒤 장력이 균일하도록 고정합니다.
                모헤어·롤러 등 세부 창호 수리는 현장 확인 시 범위를 함께 안내해 드립니다.
              </p>
              <p>
                비용은 창틀 수·크기·기존 방충망 상태에 따라 달라 사진 한두 장을 먼저 확인한 뒤 산정합니다.
                서울·경기·인천 수도권 전역에서 방문 시공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 Needs ===== */}
      <section className="section bg-paper" data-screen-label="01 Needs">
        <div className="container">
          <SecHead
            num="01"
            ko="교체가 필요한 상황"
            en="When to Replace"
            title={
              <>
                이런 상황이라면,<br />
                <em>지금</em> 교체 시점입니다.
              </>
            }
            lede="찢어짐·노후·미세먼지·입주 준비 — 교체를 결정하기 좋은 네 가지 신호."
          />

          <div className="is-need-grid">
            {NEEDS.map((n) => (
              <article key={n.n} className="is-need-card">
                <span className="is-need-n">{n.n}</span>
                <h3 className="is-need-title">{n.title}</h3>
                <p className="is-need-body">{n.body}</p>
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
            ko="교체 진행 흐름"
            en="Workflow"
            title={
              <>
                틀을 분리하고,<br />
                <em>치수대로</em> 다시 짭니다.
              </>
            }
            lede="수치(분·시간)는 창틀 수와 접근성에 따라 다르며, 사용 가능 시점은 작업 완료 시 별도로 안내합니다."
          />

          <ol className="is-flow">
            {FLOW.map((f) => (
              <li key={f.n} className="is-flow-row">
                <span className="is-flow-n">{f.n}</span>
                <div className="is-flow-text">
                  <h3 className="is-flow-title">{f.title}</h3>
                  <p className="is-flow-body">{f.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 03 Combos ===== */}
      <section className="section bg-paper" data-screen-label="03 Combos">
        <div className="container">
          <SecHead
            num="03"
            ko="함께 하면 좋은 공정"
            en="Bundling"
            title={
              <>
                한 번의 방문으로,<br />
                <em>여러 공정</em>을 묶어 끝.
              </>
            }
            lede="실리콘·탄성코트·입주 공정 사이에 방충망 교체를 끼워 넣으면 보양·먼지 관리가 쉬워집니다."
          />

          <div className="is-combo-grid">
            {COMBOS.map((c) => (
              <article key={c.k} className="is-combo-card">
                <span className="is-combo-k">{c.k}</span>
                <h3 className="is-combo-title">{c.title}</h3>
                <p className="is-combo-body">{c.body}</p>
              </article>
            ))}
          </div>

          <p className="is-combo-note">
            전체 흐름은{' '}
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

      {/* ===== 04 Prices ===== */}
      <section className="section" data-screen-label="04 Prices">
        <div className="container">
          <SecHead
            num="04"
            ko="미세방충망 참고 가격표"
            en="Reference Pricing"
            title={
              <>
                창 크기·수에 따른,<br />
                <em>시장 참고 기준가</em>입니다.
              </>
            }
            lede={SERVICE.note}
          />

          <div className="is-price-wrap">
            <table className="is-price-table">
              <thead>
                <tr>
                  <th scope="col">항목</th>
                  <th scope="col" className="is-price-th-num">기준가</th>
                  <th scope="col">단위</th>
                </tr>
              </thead>
              <tbody>
                {PRICES.map((p) => (
                  <tr key={p.k}>
                    <th scope="row" className="is-price-item">{p.k}</th>
                    <td className="is-price-value">{p.priceLabel}</td>
                    <td className="is-price-note">{p.unit ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ul className="is-price-cards" aria-hidden="true">
              {PRICES.map((p) => (
                <li key={p.k} className="is-price-card">
                  <h3 className="is-price-name">{p.k}</h3>
                  <p className="is-price-value">{p.priceLabel}</p>
                  {p.unit && <p className="is-price-note">단위 · {p.unit}</p>}
                </li>
              ))}
            </ul>
          </div>

          <p className="is-price-caveat">
            시장 참고 기준가이며, 창틀 수·크기·기존 상태·출장비·부가세에 따라 변동됩니다. 정확한 금액은 현장 사진 확인 후 확정 안내해 드립니다.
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
            lede="자주 시공하는 지역 중심으로 정리했습니다. 수도권 외 지역도 출장비를 협의한 후 진행 가능합니다."
          />

          <div className="is-region-grid">
            <div className="is-region-card">
              <span className="is-region-k">서울</span>
              <p className="is-region-body">
                강남 · 서초 · 송파 · 강동 · 마포 · 용산 · 성동 · 양천 · 영등포 · 종로 등.
                노후 아파트 방충망 교체부터 신축 미세방충망 시공까지 방문합니다.
              </p>
            </div>
            <div className="is-region-card">
              <span className="is-region-k">경기</span>
              <p className="is-region-body">
                성남 · 분당 · 수원 · 용인 · 화성 · 동탄 · 광명 · 과천 · 고양 · 일산 · 하남 등.
                신도시 신축 입주와 리모델링 모두 방문 시공 가능합니다.
              </p>
            </div>
            <div className="is-region-card">
              <span className="is-region-k">인천</span>
              <p className="is-region-body">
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
                미세방충망 교체 전에<br />
                <em>자주 받는 질문</em>입니다.
              </>
            }
            lede="참고 가격·창틀 교체 여부·사용 가능 시점 등 상담 전 자주 받는 질문입니다."
          />

          <dl className="is-faq">
            {FAQS.map((f, i) => (
              <div key={i} className="is-faq-row">
                <dt className="is-faq-q">
                  <span className="is-faq-mark">Q</span>
                  {f.q}
                </dt>
                <dd className="is-faq-a">
                  <span className="is-faq-mark is-faq-mark-a">A</span>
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
                미세방충망과 함께 보면 좋은 <em>세 가지</em>.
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
              방충망이 찢어지거나 노후되셨나요?
            </h3>
            <p className="cta-sub">
              창틀 수와 상태 사진이면 교체 범위·대략적 금액을 안내해 드립니다. 서울·경기·인천 수도권 전역 미세방충망 교체 상담.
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
            <a
              href={KAKAO_URL}
              target="_blank"
              rel="noreferrer nofollow"
              className="btn btn-ghost"
            >
              카카오톡 상담
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <style>{IS_CSS}</style>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────────────────────

const IS_CSS = `
.is-intro-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 72px; align-items: start; }
@media (max-width: 900px) { .is-intro-grid { grid-template-columns: 1fr; gap: 24px; } }
.is-intro-title { font-family: 'Noto Serif KR', serif; font-size: clamp(28px, 3.2vw, 40px); font-weight: 400; letter-spacing: -0.02em; line-height: 1.25; margin: 0; word-break: keep-all; }
.is-intro-body { font-size: 15.5px; color: var(--muted); line-height: 1.85; display: flex; flex-direction: column; gap: 18px; }
.is-intro-body p { margin: 0; }
.is-intro-body b { font-weight: 500; color: var(--ink-2); border-bottom: 1px solid var(--accent); padding-bottom: 1px; }

/* Needs */
.is-need-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; }
@media (max-width: 820px) { .is-need-grid { grid-template-columns: 1fr; } }
.is-need-card { background: var(--paper); border: 1px solid var(--line); padding: 26px 26px 24px; display: flex; flex-direction: column; gap: 10px; transition: all .25s ease; }
.is-need-card:hover { border-color: var(--line-strong); transform: translateY(-2px); }
.is-need-n { font-family: 'Noto Serif KR', serif; font-style: italic; font-size: 22px; color: var(--accent); line-height: 1; }
.is-need-title { font-family: 'Noto Serif KR', serif; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.35; }
.is-need-body { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin: 0; word-break: keep-all; }

/* Flow */
.is-flow { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.is-flow-row { display: grid; grid-template-columns: 84px 1fr; gap: 32px; align-items: start; padding: 28px 8px; border-bottom: 1px solid var(--line); }
.is-flow-n { font-family: 'Noto Serif KR', serif; font-style: italic; font-size: 28px; color: var(--accent); line-height: 1; padding-top: 4px; }
.is-flow-text { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.is-flow-title { font-family: 'Noto Serif KR', serif; font-size: 19px; font-weight: 500; letter-spacing: -0.01em; color: var(--ink); margin: 0; line-height: 1.35; }
.is-flow-body { font-size: 14.5px; line-height: 1.75; color: var(--muted); margin: 0; word-break: keep-all; }
@media (max-width: 720px) { .is-flow-row { grid-template-columns: 1fr; gap: 10px; padding: 22px 4px; } .is-flow-n { font-size: 24px; padding-top: 0; } }

/* Combos */
.is-combo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 820px) { .is-combo-grid { grid-template-columns: 1fr; } }
.is-combo-card { background: var(--paper); border: 1px solid var(--line); padding: 24px 22px; display: flex; flex-direction: column; gap: 8px; }
.is-combo-k { font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.is-combo-title { font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 500; letter-spacing: -0.005em; color: var(--ink); margin: 0; line-height: 1.35; }
.is-combo-body { font-size: 13.5px; line-height: 1.7; color: var(--muted); margin: 0; word-break: keep-all; }
.is-combo-note { margin: 24px 0 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); word-break: keep-all; }

/* Service area */
.is-region-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 820px) { .is-region-grid { grid-template-columns: 1fr; } }
.is-region-card { background: var(--paper); border: 1px solid var(--line); padding: 24px 22px; display: flex; flex-direction: column; gap: 10px; }
.is-region-k { font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.is-region-body { font-size: 13.5px; line-height: 1.7; color: var(--muted); margin: 0; word-break: keep-all; }

/* FAQ */
.is-faq { margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.is-faq-row { border-bottom: 1px solid var(--line); padding: 22px 4px 22px; display: flex; flex-direction: column; gap: 12px; }
.is-faq-q { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; font-family: 'Noto Serif KR', serif; font-size: 16.5px; font-weight: 500; color: var(--ink); letter-spacing: -0.005em; line-height: 1.45; word-break: keep-all; }
.is-faq-a { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; margin: 0; font-size: 14.5px; line-height: 1.75; color: var(--muted); word-break: keep-all; }
.is-faq-mark { font-family: 'Noto Serif KR', serif; font-style: italic; font-weight: 500; font-size: 15px; color: var(--accent); line-height: 1.45; }
.is-faq-mark-a { color: var(--muted-2); }

/* Price table */
.is-price-wrap { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--paper); }
.is-price-table { width: 100%; border-collapse: collapse; font-size: 14.5px; color: var(--ink); }
.is-price-table thead th { text-align: left; font-size: 10.5px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted-2); padding: 14px 16px; border-bottom: 1px solid var(--line); background: var(--bg); }
.is-price-th-num { text-align: right; }
.is-price-table tbody tr { border-bottom: 1px solid var(--line); }
.is-price-table tbody tr:last-child { border-bottom: 0; }
.is-price-table th[scope="row"] { font-weight: 500; text-align: left; padding: 18px 16px; vertical-align: middle; width: 55%; font-family: 'Noto Serif KR', serif; font-size: 16px; letter-spacing: -0.005em; color: var(--ink); line-height: 1.4; word-break: keep-all; }
.is-price-table td { padding: 18px 16px; vertical-align: middle; }
.is-price-value { text-align: right; font-family: 'Noto Serif KR', serif; font-size: 18px; font-weight: 500; color: var(--accent-deep); letter-spacing: -0.01em; white-space: nowrap; }
.is-price-note { color: var(--muted); font-size: 13px; line-height: 1.6; word-break: keep-all; }
.is-price-cards { display: none; list-style: none; margin: 0; padding: 0; }
@media (max-width: 720px) {
  .is-price-table { display: none; }
  .is-price-cards { display: flex; flex-direction: column; }
  .is-price-card { padding: 20px; border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 6px; }
  .is-price-card:last-child { border-bottom: 0; }
  .is-price-name { font-family: 'Noto Serif KR', serif; font-size: 16px; font-weight: 500; margin: 0; color: var(--ink); line-height: 1.4; word-break: keep-all; }
  .is-price-card .is-price-value { text-align: left; font-size: 20px; }
}
.is-price-caveat { margin: 24px 0 0; font-size: 13.5px; line-height: 1.7; color: var(--muted); word-break: keep-all; }
`;
