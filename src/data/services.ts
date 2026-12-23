// 디테일라인 전 품목·담당·가격 단일 원본(SSOT)
//
// 모든 가격·품목 데이터는 src/data/services.data.json 한 곳에서 관리합니다.
// 페이지·JSON-LD·llms.txt·pricing.json 모두 이 원본을 참조하도록 작성해 주세요.
// 이 파일은 타입 정의와 조회 헬퍼만 제공합니다.
//
// 새 가격·항목 추가: services.data.json 만 수정 → `npm run build` 시 자동으로
// public/llms.txt·public/pricing.json 이 재생성됩니다(scripts/generate-llm-assets.mjs).

import raw from './services.data.json';

export type PriceItem = {
  /** 항목 이름(리스트 키) */
  k: string;
  /** 사람이 보는 가격 문자열 (예: "20만 원", "3만 원 ~", "평당 1.2 ~ 1.5만 원") */
  priceLabel: string;
  /** 기계 판독용 대표 금액 (원 단위, 정수) */
  price: number;
  /** 범위 상한이 있는 경우 (예: 평당 1.2~1.5만 원) */
  priceMax?: number;
  /** 단위 (건, 창, 개소, 세트, 평 등) */
  unit?: string;
  /** 비고 */
  note?: string;
  /** "~" 표기(최소가) 여부 */
  openEnded?: boolean;
};

export type PriceSource = 'fixed' | 'reference' | 'contact';

export type Service = {
  slug: string;
  name: string;
  shortName?: string;
  url: string;
  responsible: string;
  priceSource?: PriceSource;
  unitHint?: string;
  note?: string;
  items?: PriceItem[];
};

export type ServicesCatalog = {
  updated_at: string;
  currency: string;
  service_area: string[];
  lineup_grouting: string[];
  services: Service[];
};

export const CATALOG = raw as ServicesCatalog;

/** slug 로 서비스 조회 */
export function getService(slug: string): Service | undefined {
  return CATALOG.services.find((s) => s.slug === slug);
}

/** slug 의 가격 아이템 배열 (없으면 빈 배열) */
export function getServiceItems(slug: string): PriceItem[] {
  return getService(slug)?.items ?? [];
}

/** 원화 금액을 "₩30,000" 형태로 포매팅 */
function formatKrw(n: number): string {
  return '₩' + n.toLocaleString('ko-KR');
}

/**
 * JSON-LD Service.priceRange 용 문자열 생성.
 * 예: "₩30,000 ~ ₩420,000"
 */
export function getPriceRange(slug: string): string | undefined {
  const items = getServiceItems(slug);
  if (items.length === 0) return undefined;
  const mins = items.map((i) => i.price);
  const maxs = items.map((i) => i.priceMax ?? i.price);
  const min = Math.min(...mins);
  const max = Math.max(...maxs);
  if (min === max) return formatKrw(min);
  return `${formatKrw(min)} ~ ${formatKrw(max)}`;
}

/**
 * JSON-LD Service.offers 배열 생성.
 * serviceJsonLd 의 offers 파라미터에 바로 넘길 수 있는 형태.
 */
export function getOffers(slug: string) {
  return getServiceItems(slug).map((it) => ({
    name: it.k,
    price: it.price,
    description:
      (it.unit ? `${it.priceLabel} (${it.unit})` : it.priceLabel) +
      (it.note ? ` · ${it.note}` : ''),
  }));
}
