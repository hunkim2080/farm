// /colors 색상번호 실사 도감용 집계 — src/data/portfolio.ts의 실제 시공 사례만으로 그룹을 만든다.
// (데이터에 없는 색상번호·가짜 헥스 스와치·추정 조색 설명을 만들지 않는다.)
import {
  PORTFOLIO_ITEMS,
  SPACES,
  type Material,
  type PortfolioItem,
} from './portfolio';

export type ColorGroup = {
  /** 앵커 id (예: color-110) */
  id: string;
  material: Material;
  /** 정규화된 색상번호/명칭 (예: 110번, 라이트그레이, 바이오 코킹) */
  code: string;
  /** 실제 materialDetail 표기에서 뽑은 부제 (예: 맨해튼, 미디엄 그레이). 없으면 '' */
  subtitle: string;
  /** 실제 materialDetail 표기 목록 (중복 제거) */
  names: string[];
  /** 그룹 사례 수 */
  count: number;
  /** 실제 사례의 space 중복 제거 (SPACES 순서) */
  spaces: string[];
  /** 해당 색상 사례 — 최신 시공일순 */
  items: PortfolioItem[];
};

const MATERIAL_ORDER: Record<Material, number> = { 케라폭시: 0, 폴리우레아: 1, 실리콘: 2 };
const MATERIAL_SLUG: Record<Material, string> = { 케라폭시: 'kerafoxy', 폴리우레아: 'polyurea', 실리콘: 'silicone' };

/** '112번 미디엄 그레이' → { code: '112번', name: '미디엄 그레이' } / '라이트그레이' → { code: '라이트그레이', name: '' } */
function normalizeMaterialDetail(raw: string): { code: string; name: string } {
  const trimmed = raw.trim();
  const num = trimmed.match(/^(\d+번)\s*(.*)$/);
  if (num) return { code: num[1], name: num[2].trim() };
  return { code: trimmed, name: '' };
}

/** 시공일(단컷은 없을 수 있음 → createdAt) 최신순 */
function sortItems(items: PortfolioItem[]): PortfolioItem[] {
  const day = (p: PortfolioItem) => ('date' in p && p.date ? p.date : p.createdAt.slice(0, 10));
  return [...items].sort((a, b) => day(b).localeCompare(day(a)) || a.slug.localeCompare(b.slug));
}

function buildColorGroups(items: PortfolioItem[]): ColorGroup[] {
  const map = new Map<
    string,
    { material: Material; code: string; names: Set<string>; items: PortfolioItem[] }
  >();

  for (const item of items) {
    const detail = item.materialDetail?.trim();
    if (!detail) continue;
    const { code, name } = normalizeMaterialDetail(detail);
    const key = `${item.material}|${code}`;
    const bucket =
      map.get(key) ?? { material: item.material, code, names: new Set<string>(), items: [] };
    if (name) bucket.names.add(name);
    bucket.items.push(item);
    map.set(key, bucket);
  }

  const groups = [...map.values()].map((bucket) => {
    const num = bucket.code.match(/^(\d+)번$/);
    return {
      bucket,
      names: [...bucket.names],
      spaces: SPACES.filter((s) => bucket.items.some((it) => it.space === s)),
      numValue: num ? Number(num[1]) : Number.POSITIVE_INFINITY,
    };
  });

  // 자재 순(케라폭시 → 폴리우레아 → 실리콘) → 사례 많은 순 → 색상번호 오름차순
  groups.sort((a, b) => {
    const ma = MATERIAL_ORDER[a.bucket.material];
    const mb = MATERIAL_ORDER[b.bucket.material];
    if (ma !== mb) return ma - mb;
    if (b.bucket.items.length !== a.bucket.items.length) {
      return b.bucket.items.length - a.bucket.items.length;
    }
    if (a.numValue !== b.numValue) return a.numValue - b.numValue;
    return a.bucket.code.localeCompare(b.bucket.code, 'ko');
  });

  const seqByMaterial: Partial<Record<Material, number>> = {};
  return groups.map(({ bucket, names, spaces, numValue }) => {
    let id: string;
    if (bucket.material === '케라폭시' && Number.isFinite(numValue)) {
      id = `color-${numValue}`;
    } else {
      const seq = (seqByMaterial[bucket.material] = (seqByMaterial[bucket.material] ?? 0) + 1);
      id = `color-${MATERIAL_SLUG[bucket.material]}-${seq}`;
    }
    return {
      id,
      material: bucket.material,
      code: bucket.code,
      subtitle: names.join(' · '),
      names,
      count: bucket.items.length,
      spaces,
      items: sortItems(bucket.items),
    };
  });
}

/** 색상번호·명칭별 그룹 전체 (materialDetail 보유 사례 전수) */
export const COLOR_GROUPS: ColorGroup[] = buildColorGroups(PORTFOLIO_ITEMS);
/** 케라폭시 숫자 색상번호 그룹 */
export const COLOR_KERAFOXY_GROUPS: ColorGroup[] = COLOR_GROUPS.filter((g) => g.material === '케라폭시');
/** 폴리우레아·실리콘 등 색상명 그룹 */
export const COLOR_NAME_GROUPS: ColorGroup[] = COLOR_GROUPS.filter((g) => g.material !== '케라폭시');
/** 색상 그룹에 담긴 전체 사례 (그룹 순서 유지, 중복 없음) */
export const COLOR_ITEMS: PortfolioItem[] = COLOR_GROUPS.flatMap((g) => g.items);
/** 색상 그룹에 담긴 사례 수 */
export const COLOR_ITEM_COUNT: number = COLOR_ITEMS.length;
/** 색상 그룹 사례에 등장한 시공 공간 (SPACES 순서) */
export const COLOR_SPACES: string[] = SPACES.filter((s) => COLOR_GROUPS.some((g) => g.spaces.includes(s)));
