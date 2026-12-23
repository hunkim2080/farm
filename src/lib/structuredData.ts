// JSON-LD 빌더 — 페이지 단위로 head에 주입할 schema.org 객체를 생성
import { SITE_NAME, SITE_URL } from './seo';

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': opts.url },
    image: opts.image,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { '@type': 'Organization', name: '디테일라인' },
    publisher: { '@type': 'Organization', name: '디테일라인' },
  };
}

/** 서비스(Service) JSON-LD — 특정 시공 영역을 schema.org/Service 로 노출
 *
 * priceRange: schema.org가 명시된 포맷을 요구하지 않는 자유 텍스트 (예: "₩30,000-₩350,000").
 * offers: schema.org/Offer 배열. 각 Offer는 name·price·priceCurrency·description 등을 가진다.
 *   가격이 정확한 단일 값이 아닌 "15만 원", "3만 원~" 같은 범위·기준가인 경우에도,
 *   price는 숫자(원 단위)로 쓰고 description에 조건을 서술한다.
 */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  serviceType: string;
  areaServed?: string[];
  priceRange?: string;
  priceCurrency?: string;
  offers?: Array<{
    name: string;
    price: number;
    description?: string;
  }>;
}) {
  const currency = opts.priceCurrency ?? 'KRW';
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    serviceType: opts.serviceType,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(opts.areaServed
      ? {
          areaServed: opts.areaServed.map((a) => ({
            '@type': 'AdministrativeArea',
            name: a,
          })),
        }
      : {}),
    ...(opts.priceRange ? { priceRange: opts.priceRange } : {}),
    ...(opts.offers && opts.offers.length > 0
      ? {
          offers: opts.offers.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            price: o.price,
            priceCurrency: currency,
            ...(o.description ? { description: o.description } : {}),
          })),
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** 목록 페이지(CollectionPage) — ItemList · BreadcrumbList와 @id로 연결 */
export function collectionPageJsonLd(opts: {
  url: string;
  name: string;
  description: string;
  itemListId?: string;
  breadcrumbId?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: 'ko-KR',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    ...(opts.breadcrumbId ? { breadcrumb: { '@id': opts.breadcrumbId } } : {}),
    ...(opts.itemListId ? { mainEntity: { '@id': opts.itemListId } } : {}),
  };
}

export type ItemListEntry = {
  name: string;
  url?: string;
  image?: string;
  region?: string;
  district?: string;
  material?: string;
  description?: string;
};

/** 사례 목록(ItemList) — 상세 페이지 URL이 있는 항목만 url을 포함 */
export function itemListJsonLd(opts: {
  id?: string;
  name: string;
  url: string;
  items: ItemListEntry[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    ...(opts.id ? { '@id': opts.id } : {}),
    name: opts.name,
    url: opts.url,
    numberOfItems: opts.items.length,
    itemListElement: opts.items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: it.name,
        ...(it.url ? { url: it.url } : {}),
        ...(it.image ? { image: it.image } : {}),
        ...(it.region || it.district
          ? {
              contentLocation: {
                '@type': 'Place',
                name: [it.region, it.district].filter(Boolean).join(' '),
              },
            }
          : {}),
        ...(it.material ? { material: it.material } : {}),
        ...(it.description ? { description: it.description } : {}),
      },
    })),
  };
}

/**
 * 페이지 unmount 시 자동 cleanup되는 JSON-LD <script>를 head에 주입.
 * useEffect 안에서 호출 후 반환 함수를 cleanup에 사용.
 */
export function injectJsonLd(id: string, data: object): () => void {
  // 이전 script가 남아 있다면 먼저 제거 (HMR 대응)
  document.getElementById(id)?.remove();

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);

  return () => {
    document.getElementById(id)?.remove();
  };
}
