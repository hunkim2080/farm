import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import FloatingCTA from '../../components/feature/FloatingCTA';
import PortfolioCard from '../portfolio/PortfolioCard';
import { useSeo } from '../../lib/useSeo';
import { PAGE_META, SITE_PHONE, SITE_URL } from '../../lib/seo';
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  itemListJsonLd,
  injectJsonLd,
} from '../../lib/structuredData';
import { Events } from '../../lib/analytics';
import { getCardImages } from '../../data/portfolio';
import {
  COLOR_GROUPS,
  COLOR_ITEM_COUNT,
  COLOR_KERAFOXY_GROUPS,
  COLOR_NAME_GROUPS,
  COLOR_SPACES,
  type ColorGroup,
} from '../../data/colors';

const COLOR_TIPS = [
  {
    k: '촬영 환경에 따라 발색이 다르게 보일 수 있습니다',
    v: '아래 사진은 실제 시공 완료 현장을 촬영한 것이지만, 조명과 촬영 각도, 타일의 광택·질감, 화면 설정에 따라 보이는 색이 달라질 수 있습니다.',
  },
  {
    k: '현장 실물 색상 샘플로 대조하세요',
    v: '같은 색상번호라도 타일 색과 공간의 조명에 따라 체감이 달라지므로, 시공 전 현장 실물 색상 샘플로 확인하시길 권장합니다.',
  },
  {
    k: '색상번호와 시공 공간을 함께 확인하세요',
    v: '이 도감은 디테일라인 실제 시공 기록의 자재·색상번호·공간 정보만으로 정리했습니다. 케라폭시는 시공 후 5년, 폴리우레아는 1년 무상 A/S 기준입니다.',
  },
];

export default function ColorsPage() {
  useSeo();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // /colors 구조화 데이터: CollectionPage + BreadcrumbList(홈 > 색상 도감) + ItemList(색상번호 보유 전수)
  useEffect(() => {
    const pathname = '/colors';
    const meta = PAGE_META[pathname];
    const url = `${SITE_URL}${pathname}`;
    const itemListId = `${url}#itemlist`;
    const breadcrumbId = `${url}#breadcrumb`;

    const cleanupCollection = injectJsonLd(
      'colors-collection-jsonld',
      collectionPageJsonLd({
        url,
        name: meta.title,
        description: meta.description,
        itemListId,
        breadcrumbId,
      })
    );

    const cleanupCrumb = injectJsonLd('colors-breadcrumb-jsonld', {
      '@id': breadcrumbId,
      ...breadcrumbJsonLd([
        { name: '홈', url: `${SITE_URL}/` },
        { name: '색상 도감', url },
      ]),
    });

    const cleanupList = injectJsonLd(
      'colors-itemlist-jsonld',
      itemListJsonLd({
        id: itemListId,
        name: '케라폭시 줄눈 색상번호 실사 도감',
        url,
        items: COLOR_GROUPS.flatMap((group) =>
          group.items.map((item) => {
            const { main } = getCardImages(item);
            return {
              name: `${item.apartment} ${item.space}${item.spaceDetail ? ` ${item.spaceDetail}` : ''} ${item.material} ${item.materialDetail} 줄눈시공`.replace(/\s+/g, ' ').trim(),
              url: `${SITE_URL}/portfolio/${item.slug}`,
              image: main ? `${SITE_URL}${main.src}` : undefined,
              region: item.region,
              district: item.district || undefined,
              material: `${item.material} ${item.materialDetail ?? ''}`.trim(),
              description: 'description' in item ? item.description : undefined,
            };
          })
        ),
      })
    );

    return () => {
      cleanupCollection();
      cleanupCrumb();
      cleanupList();
    };
  }, []);

  const kerafoxyCodes = COLOR_KERAFOXY_GROUPS.map((g) => g.code).join(' · ');

  return (
    <div className="page min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* ===== Hero ===== */}
      <header className="hero" data-screen-label="Hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-eyebrow hero-eyebrow-light">Color Catalog</div>
          <h1 className="hero-title">케라폭시 줄눈 색상번호 실사 도감</h1>
          <p className="hero-lede">
            디테일라인이 실제 시공을 마친 현장 사진으로 케라폭시 줄눈 색상번호별 발색을 비교해 보세요.
            <br />
            실제 시공에 사용된 {kerafoxyCodes} 등 색상번호별 사례를 모았습니다.
          </p>
          <ul className="hero-meta">
            <li>
              <span className="hero-meta-k">색상번호</span>
              <span className="hero-meta-v">
                {COLOR_KERAFOXY_GROUPS.length}종 <small>케라폭시 기준</small>
              </span>
            </li>
            <li>
              <span className="hero-meta-k">실사 사례</span>
              <span className="hero-meta-v">
                {COLOR_ITEM_COUNT}건 <small>실제 시공 완료</small>
              </span>
            </li>
            <li>
              <span className="hero-meta-k">시공 공간</span>
              <span className="hero-meta-v">
                {COLOR_SPACES.length}종 <small>{COLOR_SPACES.join(' · ')}</small>
              </span>
            </li>
            <li>
              <span className="hero-meta-k">A/S</span>
              <span className="hero-meta-v">
                5년 · 1년 <small>케라폭시 · 폴리우레아</small>
              </span>
            </li>
          </ul>
        </div>
      </header>

      {/* ===== Breadcrumb ===== */}
      <nav className="crumb" aria-label="현재 위치">
        <div className="container crumb-inner">
          <Link to="/" className="crumb-item">
            홈
          </Link>
          <span className="crumb-sep">/</span>
          <span className="crumb-here">색상 도감</span>
        </div>
      </nav>

      {/* ===== 빠른 점프 칩 ===== */}
      <section id="color-jump" className="border-b border-[var(--line)] bg-[var(--paper)]">
        <div className="px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto py-5">
          <nav aria-label="색상번호 빠른 이동" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-medium tracking-[0.16em] uppercase text-[var(--muted-2)]">
              Jump to
            </span>
            <a
              href="#colors-list"
              className="inline-flex h-9 items-center rounded-full border border-[var(--ink)] bg-[var(--ink)] px-4 text-[13px] text-[var(--paper)] transition-colors hover:border-[var(--accent-deep)] hover:bg-[var(--accent-deep)]"
            >
              전체
            </a>
            {COLOR_GROUPS.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex h-9 items-center rounded-full border border-[var(--line)] bg-[var(--paper)] px-4 text-[13px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] hover:bg-[var(--bg-2)]"
              >
                {g.material === '케라폭시' ? g.code : `${g.material} ${g.code}`}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ===== 색상번호별 사례 (초기 HTML에 전수 노출) ===== */}
      <main className="pb-24">
        <div id="colors-list" className="px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto scroll-mt-[110px] md:scroll-mt-[130px]">
          {/* 케라폭시 색상번호 */}
          <div className="pt-12 md:pt-16">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 border-b border-[var(--line)]">
              <div>
                <div className="eyebrow">Kerafoxy · Color Code</div>
                <h2
                  className="mt-3 mb-0 text-[clamp(28px,3.4vw,44px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep"
                  style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 400 }}
                >
                  케라폭시 색상번호별 실사 사례
                </h2>
              </div>
              <p className="m-0 max-w-[48ch] text-[14.5px] leading-[1.75] text-[var(--muted)] break-keep">
                실제 시공 완료 사진과 시공 기록을 기준으로 색상번호별 사례를 모았습니다. 위 색상번호를 누르면 해당 사례 위치로 바로 이동합니다.
              </p>
            </div>
            {COLOR_KERAFOXY_GROUPS.map((group) => (
              <ColorGroupSection key={group.id} group={group} />
            ))}
          </div>

          {/* 폴리우레아 · 실리콘 (색상명 그룹) */}
          {COLOR_NAME_GROUPS.length > 0 && (
            <div className="mt-6 pt-12 md:pt-16 border-t-2 border-[var(--line-strong)]">
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 pb-8 border-b border-[var(--line)]">
                <div>
                  <div className="eyebrow">Polyurea · Silicone</div>
                  <h2
                    className="mt-3 mb-0 text-[clamp(28px,3.4vw,44px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep"
                    style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 400 }}
                  >
                    폴리우레아 · 실리콘 색상
                  </h2>
                </div>
                <p className="m-0 max-w-[48ch] text-[14.5px] leading-[1.75] text-[var(--muted)] break-keep">
                  색상번호가 아닌 색상명으로 기록된 폴리우레아·실리콘 시공 사례입니다.
                </p>
              </div>
              {COLOR_NAME_GROUPS.map((group) => (
                <ColorGroupSection key={group.id} group={group} />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ===== 색상 선택 팁 + 내부 링크 ===== */}
      <section className="border-t border-[var(--line)] bg-[var(--paper)] py-14 md:py-16" data-screen-label="Color Tips">
        <div className="px-6 md:px-12 lg:px-20 max-w-[1360px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-16">
            <div>
              <div className="eyebrow">Before You Choose</div>
              <h2
                className="mt-3 mb-0 text-[clamp(26px,3vw,38px)] leading-[1.3] tracking-[-0.015em] text-[var(--ink)] break-keep"
                style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 400 }}
              >
                색상 선택 팁
              </h2>
              <p className="mt-4 mb-0 text-[14px] leading-[1.8] text-[var(--muted)] break-keep">
                색상번호별 실제 시공 사례를 비교하실 때 아래 내용을 함께 확인해 주세요.
              </p>
            </div>
            <ol className="list-none p-0 m-0 space-y-5">
              {COLOR_TIPS.map((tip, i) => (
                <li key={tip.k} className="flex gap-4 border-b border-[var(--line)] pb-5 last:border-b-0 last:pb-0">
                  <span
                    className="shrink-0 text-[18px] leading-[1.5] text-[var(--accent)]"
                    style={{ fontFamily: "'Noto Serif KR', serif", fontStyle: 'italic' }}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <div>
                    <p className="m-0 text-[15px] font-medium text-[var(--ink)] break-keep">{tip.k}</p>
                    <p className="mt-1.5 mb-0 text-[14px] leading-[1.8] text-[var(--muted)] break-keep">{tip.v}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--line)] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px]">
            <Link
              to="/info/kerafoxy-product"
              className="inline-flex items-center gap-1.5 text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              케라폭시 제품 라인업 · 색상 가이드 <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-1.5 text-[var(--ink)] underline decoration-[var(--line-strong)] underline-offset-4 hover:text-[var(--accent)] transition-colors"
            >
              전체 시공 사례 보기 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CTA Band ===== */}
      <section className="cta-band" data-screen-label="CTA Band">
        <div className="container cta-row">
          <div className="cta-text">
            <h3 className="cta-title">
              어떤 색상번호가 우리 집 타일과 <em>잘 어울릴지</em> 고민되신다면?
            </h3>
            <p className="cta-sub">
              공간 사진 한 장만 보내주시면 실제 시공 사례를 바탕으로 어울리는 색상번호를 안내해 드립니다. 서울·경기·인천 줄눈시공 무료 견적 상담.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/#calc" className="btn btn-primary">
              무료 견적 받기 <span className="btn-arr">→</span>
            </Link>
            <a
              href={`tel:${SITE_PHONE}`}
              onClick={() => Events.phoneClick('info_cta')}
              className="btn btn-ghost"
            >
              전화 상담 {SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      <FloatingCTA />
      <Footer />
    </div>
  );
}

// ─── 색상 그룹 섹션 ───
function ColorGroupSection({ group }: { group: ColorGroup }) {
  return (
    <section
      id={group.id}
      aria-labelledby={`${group.id}-title`}
      className="scroll-mt-[120px] md:scroll-mt-[140px] py-12 md:py-14 border-b border-[var(--line)] last:border-b-0"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-8">
        <div>
          <div className="eyebrow">{group.material}</div>
          <h3
            id={`${group.id}-title`}
            className="mt-2 mb-0 text-[clamp(26px,3vw,40px)] leading-[1.2] tracking-[-0.015em] text-[var(--ink)] break-keep"
            style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 400 }}
          >
            {group.material} {group.code}
            {group.subtitle && (
              <span className="ml-2.5 text-[0.52em] tracking-[0.01em] text-[var(--muted)]">
                {group.subtitle}
              </span>
            )}
          </h3>
          <p className="mt-2.5 mb-0 text-[13px] text-[var(--muted)]">
            실제 시공 <strong className="font-medium text-[var(--ink)]">{group.count}건</strong>
          </p>
        </div>
        <ul
          className="flex flex-wrap gap-1.5 list-none p-0 m-0"
          aria-label={`${group.material} ${group.code} 시공 공간`}
        >
          {group.spaces.map((space) => (
            <li
              key={space}
              className="px-3 py-1.5 rounded-full border border-[var(--line)] bg-[var(--paper)] text-[12px] text-[var(--ink-2)]"
            >
              {space}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {group.items.map((item) => (
          <PortfolioCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
