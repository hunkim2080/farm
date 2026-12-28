import { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import NotFound from '../NotFound';
import PortfolioCard from '../portfolio/PortfolioCard';
import { useSeo } from '../../lib/useSeo';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  injectJsonLd,
  serviceJsonLd,
} from '../../lib/structuredData';
import { SITE_URL, SITE_PHONE, KAKAO_URL } from '../../lib/seo';
import { Events } from '../../lib/analytics';
import { getArea, getAreaPortfolio } from '../../data/areas';
import { CATALOG, getServiceItems } from '../../data/services';

const SERVICE_AREAS = ['서울특별시', '경기도', '인천광역시'];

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

export default function AreaHubPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const area = slug ? getArea(slug) : undefined;

  useSeo();

  // 매칭된 포트폴리오 (최신순 6건). 매칭 0건이면 "인근 수도권 실제 시공 사례"로 대체 표시.
  const matched = useMemo(() => (area ? getAreaPortfolio(area) : []), [area]);
  const fallbackNearby = useMemo(() => {
    if (!area || matched.length > 0) return [];
    // 매칭 0건이면 같은 광역의 최근 사례 3건
    return [];
  }, [area, matched]);

  useEffect(() => {
    if (!area) return;
    const pathname = `/area/${area.slug}`;
    const url = `${SITE_URL}${pathname}`;
    const title = `${area.name} 줄눈·실리콘·보수 전문 — 디테일라인`;
    const description = `${area.name} 지역 줄눈시공·실리콘 코킹·타일 부분 보수·미세방충망·인조대리석 연마·코팅·탄성코트. 대표 직접 시공(코팅·탄성코트는 디테일라인 직영팀 방문 시공). ${area.intro}`;

    const cleanupArticle = injectJsonLd(
      'article-jsonld',
      articleJsonLd({
        title,
        description,
        url,
        image: `${SITE_URL}/og_banner.jpg`,
        datePublished: '2026-12-23',
        dateModified: '2026-12-23',
      }),
    );
    const cleanupCrumb = injectJsonLd(
      'breadcrumb-jsonld',
      breadcrumbJsonLd([
        { name: '홈', url: SITE_URL },
        { name: '시공 지역 안내', url: `${SITE_URL}/#info` },
        { name: `${area.name} 시공 안내`, url },
      ]),
    );
    const cleanupService = injectJsonLd(
      'service-jsonld',
      serviceJsonLd({
        name: `${area.name} 줄눈·실리콘·보수 시공`,
        description,
        url,
        serviceType: '줄눈·실리콘·타일 보수·미세방충망·상판 연마·코팅',
        areaServed: SERVICE_AREAS,
      }),
    );
    const cleanupFaq = injectJsonLd(
      'faq-jsonld',
      faqJsonLd(area.faqs.map((f) => ({ q: f.q, a: f.a }))),
    );
    return () => {
      cleanupArticle();
      cleanupCrumb();
      cleanupService();
      cleanupFaq();
    };
  }, [area]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!area) {
    return <NotFound />;
  }

  const goQuote = () => {
    navigate('/#calc');
    setTimeout(() => {
      const el = document.querySelector('#calc');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  // 전 품목 (가격 없이 안내용 링크만)
  const servicesToShow = CATALOG.services.filter((s) => s.url.startsWith('/info/'));
  const pricedExamples = ['kerafoxy-price', 'silicone', 'tile-repair', 'insect-screen', 'countertop-polishing'];

  const topPortfolio = matched.slice(0, 6);
  const portfolioSectionLabel = matched.length === 0
    ? '인근 수도권 실제 시공 사례 (해당 지역 매칭 없음)'
    : `${area.name} 지역 실제 시공 사례 (${matched.length}건)`;

  return (
    <div className="page">
      <Navbar />

      {/* ===== Hero ===== */}
      <header className="hero" data-screen-label="Hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-eyebrow hero-eyebrow-light">Service Area · {area.region}</div>
          <h1 className="hero-title">
            {area.name}<em>,</em>
            <br />한 곳에서 <em>원스톱</em>으로.
          </h1>
          <p className="hero-lede">
            줄눈 · 실리콘 · 타일 보수 · 방충망 · 상판 연마 · 코팅 · 탄성코트.<br />
            대표가 직접 시공하고, 코팅·탄성코트는 디테일라인 직영팀이 방문합니다.
          </p>
          <ul className="hero-meta">
            <li>
              <span className="hero-meta-k">광역</span>
              <span className="hero-meta-v">{area.region} <small>수도권</small></span>
            </li>
            <li>
              <span className="hero-meta-k">실제 사례</span>
              <span className="hero-meta-v">{matched.length} <small>건 매칭</small></span>
            </li>
            <li>
              <span className="hero-meta-k">담당</span>
              <span className="hero-meta-v">원스톱 <small>7개 시공</small></span>
            </li>
            <li>
              <span className="hero-meta-k">A/S</span>
              <span className="hero-meta-v">5년 <small>케라폭시 기준</small></span>
            </li>
          </ul>
        </div>
      </header>

      {/* ===== Breadcrumb ===== */}
      <nav className="crumb" aria-label="현재 위치">
        <div className="container crumb-inner">
          <Link to="/" className="crumb-item">홈</Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-item">시공 지역 안내</span>
          <span className="crumb-sep">/</span>
          <span className="crumb-here">{area.name}</span>
        </div>
      </nav>

      {/* ===== Intro ===== */}
      <section className="section" data-screen-label="Intro">
        <div className="container">
          <div className="ah-intro-grid">
            <h2 className="ah-intro-title">
              {area.name} 생활권에서<br /><em>실제로</em> 받는 요청.
            </h2>
            <div className="ah-intro-body">
              <p>{area.intro}</p>
              <p>
                담당 구분은 어디서나 같습니다. <b>줄눈·실리콘·타일 보수·방충망·상판 연마는 대표가 직접 시공</b>,
                <b> 코팅·탄성코트는 직영팀이 방문</b>합니다. 아래 "주요 동"과 "매칭된 실제 시공 사례"를 함께 확인해 보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 01 Major dongs ===== */}
      <section className="section bg-paper" data-screen-label="01 Dongs">
        <div className="container">
          <SecHead
            num="01"
            ko="주요 생활권 · 동 안내"
            en="Neighborhoods"
            title={
              <>
                {area.name} 안의<br /><em>자주 가는 생활권</em>.
              </>
            }
            lede="단지 밀집도·생활권 특성을 고려해 그룹별로 묶어 두었습니다. 그 외 동 지역도 수도권 내라면 방문 시공 가능합니다."
          />

          <div className="ah-dong-grid">
            {area.dongGroups.map((g) => (
              <article key={g.label} className="ah-dong-card">
                <span className="ah-dong-k">{g.label}</span>
                <p className="ah-dong-body">{g.dongs.join(' · ')}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 02 Services (SSOT) ===== */}
      <section className="section" data-screen-label="02 Services">
        <div className="container">
          <SecHead
            num="02"
            ko="한 곳에서 가능한 시공"
            en="What We Do Here"
            title={
              <>
                줄눈부터 코팅까지,<br />
                <em>원스톱</em>으로 묶어 진행합니다.
              </>
            }
            lede="가격은 각 안내 페이지의 기준가(확정가·시장 참고가)를 참고해 주세요. 현장 상태에 따라 사진 확인 후 확정 안내합니다."
          />

          <div className="ah-svc-grid">
            {servicesToShow.map((s) => {
              const priced = pricedExamples.includes(s.slug) && getServiceItems(s.slug).length > 0;
              return (
                <Link key={s.slug} to={s.url} className="ah-svc-card">
                  <span className="ah-svc-name">{s.name}</span>
                  <span className="ah-svc-resp">{s.responsible}</span>
                  <span className={`ah-svc-flag ${priced ? 'on' : ''}`}>
                    {priced ? '가격표 공개' : '상담 안내'}
                  </span>
                  <span className="ah-svc-arr">→</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== 03 Portfolio (auto-match) ===== */}
      <section className="section bg-paper" data-screen-label="03 Portfolio">
        <div className="container">
          <SecHead
            num="03"
            ko={portfolioSectionLabel}
            en="Work in This Area"
            title={
              matched.length > 0 ? (
                <>
                  {area.name} 안에서 <em>실제로</em> 시공한 결과.
                </>
              ) : (
                <>
                  해당 지역 매칭 사례는 <em>아직 없습니다</em>.
                </>
              )
            }
            lede={
              matched.length > 0
                ? '포트폴리오에서 이 지역 키워드와 자동 매칭된 결과입니다. 모두 디테일라인이 직접 시공했습니다.'
                : '이 지역의 실제 시공 사례가 포트폴리오에 아직 등록되지 않았습니다. 수도권 전역의 동급 생활권 사례는 포트폴리오에서 확인하실 수 있습니다.'
            }
          />

          {topPortfolio.length > 0 ? (
            <>
              <div className="ah-port-grid">
                {topPortfolio.map((item) => (
                  <PortfolioCard key={item.slug} item={item} />
                ))}
              </div>
              {matched.length > topPortfolio.length && (
                <p className="ah-port-more">
                  <Link to="/portfolio" className="underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors">
                    전체 포트폴리오에서 더 보기 →
                  </Link>
                </p>
              )}
            </>
          ) : (
            <p className="ah-port-more">
              <Link to="/portfolio" className="underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors">
                수도권 전역 시공 사례 보기 →
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* ===== 04 FAQ ===== */}
      <section className="section" data-screen-label="04 FAQ">
        <div className="container">
          <SecHead
            num="04"
            ko={`${area.name} 지역 자주 묻는 질문`}
            en="Area FAQ"
            title={<>이 지역에서 자주 받는 <em>세 가지 질문</em>.</>}
            lede="지역별 접근성·공정 묶음 등 상담 전 자주 받는 질문입니다."
          />

          <dl className="ah-faq">
            {area.faqs.map((f, i) => (
              <div key={i} className="ah-faq-row">
                <dt className="ah-faq-q">
                  <span className="ah-faq-mark">Q</span>
                  {f.q}
                </dt>
                <dd className="ah-faq-a">
                  <span className="ah-faq-mark ah-faq-mark-a">A</span>
                  <span>{f.a}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-band" data-screen-label="CTA Band">
        <div className="container cta-row">
          <div className="cta-text">
            <h3 className="cta-title">
              {area.name}에서 <em>상담을 원하시나요</em>?
            </h3>
            <p className="cta-sub">
              사진 한두 장이면 방문 전에 범위와 금액을 안내해 드립니다. 서울·경기·인천 수도권 전역 원스톱 시공 상담.
            </p>
          </div>
          <div className="cta-actions">
            <button type="button" className="btn btn-primary" onClick={goQuote}>
              무료 견적 받기 <span className="btn-arr">→</span>
            </button>
            <a
              href={`tel:${SITE_PHONE}`}
              onClick={() => Events.phoneClick('area_cta')}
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

      <style>{AH_CSS}</style>
    </div>
  );
}

const AH_CSS = `
.ah-intro-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 72px; align-items: start; }
@media (max-width: 900px) { .ah-intro-grid { grid-template-columns: 1fr; gap: 24px; } }
.ah-intro-title { font-family: 'Noto Serif KR', serif; font-size: clamp(28px, 3.2vw, 40px); font-weight: 400; letter-spacing: -0.02em; line-height: 1.25; margin: 0; word-break: keep-all; }
.ah-intro-body { font-size: 15.5px; color: var(--muted); line-height: 1.85; display: flex; flex-direction: column; gap: 18px; }
.ah-intro-body p { margin: 0; }
.ah-intro-body b { font-weight: 500; color: var(--ink-2); border-bottom: 1px solid var(--accent); padding-bottom: 1px; }

/* Dongs */
.ah-dong-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
@media (max-width: 820px) { .ah-dong-grid { grid-template-columns: 1fr; } }
.ah-dong-card { background: var(--paper); border: 1px solid var(--line); padding: 22px 22px 20px; display: flex; flex-direction: column; gap: 10px; }
.ah-dong-k { font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--accent); }
.ah-dong-body { font-family: 'Noto Serif KR', serif; font-size: 15px; line-height: 1.7; color: var(--ink); margin: 0; word-break: keep-all; }

/* Services */
.ah-svc-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
@media (max-width: 720px) { .ah-svc-grid { grid-template-columns: 1fr; } }
.ah-svc-card { position: relative; display: grid; grid-template-columns: 1fr auto auto; gap: 12px; align-items: center; padding: 18px 22px; background: var(--paper); border: 1px solid var(--line); transition: all .25s ease; color: var(--ink); text-decoration: none; }
.ah-svc-card:hover { border-color: var(--line-strong); transform: translateY(-1px); }
.ah-svc-name { font-family: 'Noto Serif KR', serif; font-size: 16px; font-weight: 500; color: var(--ink); }
.ah-svc-resp { font-size: 11.5px; letter-spacing: 0.05em; color: var(--muted-2); }
.ah-svc-flag { font-size: 10.5px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--muted-2); padding: 3px 8px; border: 1px solid var(--line-strong); border-radius: 999px; }
.ah-svc-flag.on { color: var(--accent); border-color: var(--accent); }
.ah-svc-arr { color: var(--muted-2); grid-column: 2; display: none; }

/* Portfolio */
.ah-port-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 900px) { .ah-port-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px) { .ah-port-grid { grid-template-columns: 1fr; } }
.ah-port-more { margin: 28px 0 0; font-size: 14px; color: var(--muted); }

/* FAQ */
.ah-faq { margin: 0; padding: 0; display: flex; flex-direction: column; border-top: 1px solid var(--line); }
.ah-faq-row { border-bottom: 1px solid var(--line); padding: 22px 4px; display: flex; flex-direction: column; gap: 12px; }
.ah-faq-q { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; font-family: 'Noto Serif KR', serif; font-size: 16.5px; font-weight: 500; color: var(--ink); letter-spacing: -0.005em; line-height: 1.45; word-break: keep-all; }
.ah-faq-a { display: grid; grid-template-columns: 24px 1fr; gap: 10px; align-items: start; margin: 0; font-size: 14.5px; line-height: 1.75; color: var(--muted); word-break: keep-all; }
.ah-faq-mark { font-family: 'Noto Serif KR', serif; font-style: italic; font-weight: 500; font-size: 15px; color: var(--accent); line-height: 1.45; }
.ah-faq-mark-a { color: var(--muted-2); }
`;
