// ─────────────────────────────────────────────────────────────────────────────
// 포트폴리오 데이터 모델 (v2)
//
// 운영 정책:
//   - 신규 사례 추가 시 PORTFOLIO_ITEMS 배열에 객체 push
//   - 사진은 public/portfolio/{slug}/ 경로에 저장 (정적 자산)
//   - 본문(title·description·body)은 AI 자동 생성 + 사람 검수
//   - 메타(slug·apartment·region·district·area·space·material·duration·date)는 사람이 직접 입력
//
// 지역 정책 (v2 §2 R1~R4):
//   - Region = 광역 4종 (서울/경기/인천/기타)
//   - district = 자유 입력 string. 표기 표준은 구·시 단위 (예: '강남구', '성남시 분당구')
//   - 슬러그에 region 영문 포함 (seoul-..., gyeonggi-..., incheon-...)
//
// A/S: 디테일라인 기본 5년 무상 (브랜드 사실, design_guide §08)
// ─────────────────────────────────────────────────────────────────────────────

export type Space = '화장실' | '욕실' | '베란다' | '현관' | '거실' | '주방' | '세탁실' | '수영장' | '목욕탕';
export type Material = '케라폭시' | '폴리우레아' | '실리콘';
export type Region = '서울' | '경기' | '인천' | '기타';

export const SPACES: readonly Space[] = ['화장실', '욕실', '베란다', '현관', '거실', '주방', '세탁실', '수영장', '목욕탕'] as const;
export const REGIONS: readonly Region[] = ['서울', '경기', '인천', '기타'] as const;
export const MATERIALS: readonly Material[] = ['케라폭시', '폴리우레아', '실리콘'] as const;

export type PortfolioImage = {
  src: string;
  alt: string;
  type: 'after-main' | 'after' | 'before';
};

// 긴 글(디아트식 에세이) 섹션 — PDP 하단 '시공 이야기'에 렌더 (선택)
export type StorySection = { heading: string; text: string };

// 공간·자재 페어 — PDP rows에서 한 줄씩 노출 (가변).
// 자재 매칭 관례:
//   - 습식(화장실/욕실/외부화장실) → 케라폭시(에폭시 계열)
//   - 건식(거실/현관/베란다)         → 폴리우레아
//   강제 규칙이 아닌 운영 가이드. 실제 시공 결과대로 입력.
export type SpaceMaterial = {
  space: Space;
  spaceDetail?: string;
  material: Material;
  materialDetail?: string;
};

// 공통 메타 — 상세 사례(detail)와 단컷 갤러리(gallery) 모두 사용
export type PortfolioItemBase = {
  // ── 메타 (사람 직접 입력) ──
  slug: string;
  apartment: string;
  region: Region;
  district: string;        // v2: 자유 입력. 예: '강남구', '성남시 분당구'
  area: number;            // 평 (미상이면 0 — 카드에서 숨김)
  areaSqm?: number;        // m² (선택)
  // 주력 공간·자재 (필터·카드·title·슬러그 SEO 키워드 기준 단일)
  space: Space;
  spaceDetail?: string;
  material: Material;
  materialDetail?: string;
  // 추가 공간·자재 (PDP rows에서 주력과 함께 한 줄씩 노출).
  // 기본 비움. 한 사례에서 화장실+거실 등 여러 공간 시공 시 push.
  extraSpaces?: SpaceMaterial[];
  asPeriod: string;        // '5년' (케라폭시) | '1년' (폴리우레아) | '케라폭시 5년 · 폴리우레아 1년' (혼합)
  // false = 전·후 상세 세트가 없는 단컷 사례(대표 사진 1장 + 메타데이터, 개별 사례 페이지 제공). 생략 시 true.
  hasDetail?: boolean;

  // ── 사진 ──
  images: PortfolioImage[];

  // ── 자동 ──
  createdAt: string;
  featured?: boolean;
};

// 상세 사례 — Before/After 세트 + 상세 페이지(PDP) 콘텐츠 보유
export type PortfolioDetailItem = PortfolioItemBase & {
  hasDetail?: true;
  duration: string;
  date: string;            // YYYY-MM-DD
  title: string;
  description: string;
  excerpt: string;
  body: {
    beforeText: string;
    afterText: string;
  };
  // 시공 이야기 (선택) — 문단은 빈 줄(\n\n)로 구분
  story?: StorySection[];
};

// 단컷 갤러리 — After 대표 사진 1장만 있는 사례(hasDetail: false). 개별 단지 페이지(/portfolio/:slug)에서 사례 뷰로 렌더
export type PortfolioGalleryItem = PortfolioItemBase & {
  hasDetail: false;
  date?: string;           // 정렬용 시공일자 (미상이면 생략 → 목록 뒤쪽 배치)
  duration?: string;
};

export type PortfolioItem = PortfolioDetailItem | PortfolioGalleryItem;

// 사례 카탈로그 — 신규 사례는 배열 끝에 push
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    slug: 'seoul-yangcheon-mokdong-daerim-bathroom-34py',
    apartment: '목동대림아파트',
    region: '서울',
    district: '양천구',
    area: 34, // TODO: 정확한 평수 확인 필요 (목동대림 대표 평형 추정)
    space: '화장실',
    spaceDetail: '바닥 + 샤워공간 벽',
    material: '케라폭시',
    duration: '1일',
    date: '2024-08-15',
    asPeriod: '5년',
    images: [
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_01.jpg', alt: '서울 양천구 목동대림아파트 화장실 줄눈시공 시공 전 — 체크무늬 타일 바닥', type: 'before' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_02.jpg', alt: '목동대림아파트 화장실 줄눈 변색·곰팡이 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_03.jpg', alt: '목동대림아파트 화장실 샤워공간 줄눈 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/before_04.jpg', alt: '목동대림아파트 화장실 코너 줄눈 시공 전 디테일', type: 'before' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after-main.jpg', alt: '서울 양천구 목동대림아파트 화장실 케라폭시 줄눈시공 시공 후 대표', type: 'after-main' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_01.jpg', alt: '목동대림아파트 화장실 바닥 케라폭시 줄눈 디테일', type: 'after' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_02.jpg', alt: '목동대림아파트 화장실 샤워공간 벽 케라폭시 줄눈 마감', type: 'after' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_03.jpg', alt: '목동대림아파트 화장실 코너 케라폭시 줄눈 마감', type: 'after' },
      { src: '/portfolio/seoul-yangcheon-mokdong-daerim-bathroom-34py/after_04.jpg', alt: '목동대림아파트 화장실 줄눈선 균일 마감 디테일', type: 'after' },
    ],
    title: '목동대림아파트 화장실 케라폭시 줄눈시공 사례 | 디테일라인',
    description: '서울 양천구 목동 대림아파트 화장실 케라폭시 줄눈시공 사례. 바닥 + 샤워공간 벽 시공, 체크무늬 타일 패턴 살리는 균일한 줄눈 마감. 시공 후 케라폭시 5년 무상 A/S.',
    excerpt: '베이지·화이트 체크무늬 타일 화장실의 줄눈을 케라폭시로 정리한 사례.',
    body: {
      beforeText:
        '서울 양천구 목동 대림아파트 화장실은 베이지와 화이트의 체크무늬 타일로 마감되어 있었습니다. 사용 연한이 누적되며 줄눈선이 누렇게 변색되고 샤워공간 주변과 코너 부분에는 곰팡이가 자리잡아 일반 세제로는 회복이 어려운 상태였습니다. 타일 자체의 손상은 없어 리모델링 대신 줄눈만 교체하여 위생과 미관을 회복하길 원하셨습니다.',
      afterText:
        '바닥 전체와 샤워공간 벽에 케라폭시 줄눈을 시공해 줄눈선을 균일하게 정리했습니다. 화이트와 베이지 타일 사이의 줄눈이 깨끗하게 살아나면서 체크무늬 패턴이 더 또렷하게 표현되었고, 샤워공간의 위생 환경도 함께 회복되었습니다. 케라폭시의 항균 성분으로 향후 5~10년간 곰팡이 재발 걱정 없이 유지가 가능합니다. 시공 후 4일이 지나면 정상 사용이 가능하며, 디테일라인은 시공 후 케라폭시 5년 무상 A/S를 보장합니다.',
    },
    createdAt: '2024-08-15T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangdong-heritage-xi-bathroom-33py',
    apartment: '강동헤리티지자이',
    region: '서울',
    district: '강동구',
    area: 33, // TODO: 정확한 평수 확인 필요
    space: '화장실',
    spaceDetail: '전체',
    material: '케라폭시',
    extraSpaces: [
      { space: '현관', material: '폴리우레아' },
      { space: '베란다', material: '폴리우레아' },
      { space: '세탁실', material: '폴리우레아' },
    ],
    duration: '1일',
    date: '2024-06-29',
    asPeriod: '케라폭시 5년 · 폴리우레아 1년',
    images: [
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_01.jpg', alt: '서울 강동구 강동헤리티지자이 화장실 줄눈시공 시공 전', type: 'before' },
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_02.jpg', alt: '강동헤리티지자이 화장실 줄눈 변색·곰팡이 상태', type: 'before' },
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/before_03.jpg', alt: '강동헤리티지자이 현관·베란다 줄눈 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_01.jpg', alt: '서울 강동구 강동헤리티지자이 화장실 케라폭시 줄눈시공 시공 후 대표', type: 'after' },
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_02.jpg', alt: '강동헤리티지자이 화장실 케라폭시 줄눈 디테일', type: 'after' },
      { src: '/portfolio/seoul-gangdong-heritage-xi-bathroom-33py/after_03.jpg', alt: '강동헤리티지자이 현관·베란다·세탁실 폴리우레아 줄눈 마감', type: 'after' },
    ],
    title: '강동헤리티지자이 화장실·현관·베란다·세탁실 줄눈시공 사례 | 디테일라인',
    description: '서울 강동구 강동헤리티지자이 화장실 케라폭시 + 현관·베란다·세탁실 폴리우레아 줄눈시공 사례. 공간별 맞춤 자재 통합 시공, 시공 후 케라폭시 5년 · 폴리우레아 1년 무상 A/S.',
    excerpt: '화장실은 케라폭시, 현관·베란다·세탁실은 폴리우레아로 한 번에 정리한 통합 시공 사례.',
    body: {
      beforeText:
        '서울 강동구 강동헤리티지자이의 화장실은 사용 연한이 누적되며 줄눈선이 변색되고 코너 부분에 곰팡이가 발생한 상태였습니다. 더불어 현관·베란다·세탁실 등 외부 공간의 줄눈도 균열과 들뜸이 진행 중이었습니다. 고객께서는 공간별로 따로 의뢰하지 않고 한 번에 통합 시공으로 정리하기를 원하셨습니다.',
      afterText:
        '화장실은 내수성·항균 성능이 강한 케라폭시로 시공해 위생 환경을 회복하고, 현관·베란다·세탁실 등 외부 공간은 자외선·온도 변화에 강하면서도 가성비가 좋은 폴리우레아로 시공했습니다. 공간 특성에 맞춰 자재를 다르게 적용함으로써 내구성과 비용의 균형을 모두 잡았습니다. 케라폭시는 시공 후 4일이 지나면 정상 사용이 가능하며(경보행 24시간), 디테일라인은 케라폭시 5년·폴리우레아 1년 무상 A/S를 보장합니다.',
    },
    createdAt: '2024-06-29T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-suwon-hanil-town-bathroom-32py',
    apartment: '한일타운아파트',
    region: '경기',
    district: '수원시 장안구',
    area: 32, // TODO: 정확한 평수 확인 필요
    space: '화장실',
    spaceDetail: '전체',
    material: '케라폭시',
    duration: '1일',
    date: '2024-04-07',
    asPeriod: '5년',
    images: [
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_01.jpg', alt: '경기 수원시 장안구 한일타운아파트 화장실 줄눈시공 시공 전', type: 'before' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_02.jpg', alt: '한일타운아파트 화장실 줄눈 변색 상태', type: 'before' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_03.jpg', alt: '한일타운아파트 화장실 코너 줄눈 시공 전 디테일', type: 'before' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_04.jpg', alt: '한일타운아파트 화장실 샤워공간 줄눈 시공 전 상태', type: 'before' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/before_05.jpg', alt: '한일타운아파트 화장실 바닥 줄눈 시공 전 상태', type: 'before' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_01.jpg', alt: '경기 수원시 장안구 한일타운아파트 화장실 케라폭시 줄눈시공 시공 후 대표', type: 'after' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_02.jpg', alt: '한일타운아파트 화장실 케라폭시 줄눈 디테일', type: 'after' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_03.jpg', alt: '한일타운아파트 화장실 케라폭시 줄눈 코너 마감', type: 'after' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_04.jpg', alt: '한일타운아파트 화장실 케라폭시 줄눈 샤워공간 마감', type: 'after' },
      { src: '/portfolio/gyeonggi-suwon-hanil-town-bathroom-32py/after_05.jpg', alt: '한일타운아파트 화장실 케라폭시 줄눈 균일 마감 디테일', type: 'after' },
    ],
    title: '수원 한일타운아파트 화장실 케라폭시 줄눈시공 사례 | 디테일라인',
    description: '경기 수원시 장안구 한일타운아파트 화장실 케라폭시 줄눈시공 사례. 변색·곰팡이 해결, 시공 후 케라폭시 5년 무상 A/S.',
    excerpt: '한일타운아파트 화장실 줄눈을 케라폭시로 새것처럼 정리한 사례.',
    body: {
      beforeText:
        '경기 수원시 장안구 한일타운아파트 화장실은 사용 연한이 쌓이며 줄눈선이 누렇게 변색되고 코너와 샤워공간 주변에는 곰팡이가 자리잡아 일반 세제로 회복이 어려운 상태였습니다. 타일 자체의 손상은 없어 리모델링 대신 줄눈만 교체하여 위생과 미관을 한 번에 회복하기로 했습니다.',
      afterText:
        '화장실 전체에 케라폭시 줄눈을 시공해 균일한 줄눈선을 만들었습니다. 케라폭시의 강한 내수성과 항균 성분으로 향후 5~10년간 곰팡이 재발 걱정 없이 위생 유지가 가능하며, 청소 한 번으로 새것처럼 회복됩니다. 시공 후 4일이 지나면 정상 사용이 가능하고, 디테일라인은 시공 후 케라폭시 5년 무상 A/S를 보장합니다.',
    },
    createdAt: '2024-04-07T00:00:00.000Z',
  },
  {
    slug: 'seoul-songpa-helio-city-bathroom-39py',
    apartment: '송파 헬리오시티',
    region: '서울',
    district: '송파구',
    area: 39, // TODO: 정확한 평수 확인 필요
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    extraSpaces: [
      { space: '주방', material: '실리콘' },
      { space: '현관', material: '폴리우레아' },
    ],
    duration: '1일',
    date: '2024-04-07',
    asPeriod: '케라폭시 5년 · 폴리우레아 1년',
    images: [
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_01.jpg', alt: '서울 송파구 헬리오시티 화장실 바닥 줄눈시공 시공 전', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_02.jpg', alt: '헬리오시티 화장실 바닥 줄눈 변색 상태', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_03.jpg', alt: '헬리오시티 주방 실리콘 코킹 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_04.jpg', alt: '헬리오시티 주방 싱크대 주변 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_05.jpg', alt: '헬리오시티 현관 바닥 줄눈 시공 전 상태', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/before_06.jpg', alt: '헬리오시티 현관 코너 시공 전 디테일', type: 'before' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_01.jpg', alt: '서울 송파구 헬리오시티 화장실 바닥 케라폭시 줄눈시공 시공 후 대표', type: 'after' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_02.jpg', alt: '헬리오시티 화장실 바닥 케라폭시 줄눈 디테일', type: 'after' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_03.jpg', alt: '헬리오시티 주방 실리콘 코킹 마감 디테일', type: 'after' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_04.jpg', alt: '헬리오시티 주방 싱크대 실리콘 코킹 마감', type: 'after' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_05.jpg', alt: '헬리오시티 현관 폴리우레아 줄눈 마감', type: 'after' },
      { src: '/portfolio/seoul-songpa-helio-city-bathroom-39py/after_06.jpg', alt: '헬리오시티 현관 코너 폴리우레아 줄눈 디테일', type: 'after' },
    ],
    title: '송파 헬리오시티 화장실·주방·현관 줄눈시공 사례 | 디테일라인',
    description: '서울 송파구 헬리오시티 화장실 바닥 케라폭시 + 주방 실리콘 코킹 + 현관 폴리우레아 줄눈시공 사례. 공간별 맞춤 자재 통합 시공, 시공 후 케라폭시 5년 · 폴리우레아 1년 무상 A/S.',
    excerpt: '화장실 바닥·주방·현관을 자재별로 맞춤 시공한 통합 사례.',
    body: {
      beforeText:
        '서울 송파구 헬리오시티는 입주 후 사용 연한이 누적되며 화장실 바닥 줄눈이 변색되고, 주방 싱크대 주변의 실리콘은 들뜸과 곰팡이가 발생한 상태였습니다. 현관 바닥의 줄눈선도 균열이 진행 중이었습니다. 고객께서는 공간별 특성에 맞춰 적합한 자재로 한 번에 정리하길 원하셨습니다.',
      afterText:
        '화장실 바닥은 내수성이 핵심이라 케라폭시로 시공해 위생 환경을 회복했고, 주방 싱크대 주변은 들뜸이 있던 기존 실리콘을 깨끗하게 제거하고 새로 코킹해 곰팡이 발생 가능성을 차단했습니다. 현관 바닥은 자외선·온도 변화에 강한 폴리우레아로 가성비 시공을 진행했습니다. 공간별 자재 매칭으로 내구성과 비용을 모두 합리적으로 잡았습니다. 디테일라인은 케라폭시 5년·폴리우레아 1년 무상 A/S를 보장합니다.',
    },
    createdAt: '2024-04-07T00:00:00.000Z',
  },
  {
    slug: "seoul-mapo-seongsandong-villa-bathroom",
    apartment: "성산동 빌라",
    region: "서울",
    district: "마포구",
    area: 0,
    space: "욕실",
    spaceDetail: "바닥",
    material: "케라폭시",
    materialDetail: "111번",
    duration: "1일",
    date: "2026-06-25",
    asPeriod: '5년',
    images: [
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_01.webp", alt: "서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 01", type: "before" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_02.webp", alt: "서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 02", type: "before" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_03.webp", alt: "서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 03", type: "before" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/before_04.webp", alt: "서울 마포구 성산동 빌라 욕실 줄눈 시공 전 상태 04", type: "before" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/after-main.webp", alt: "서울 마포구 성산동 빌라 욕실 케라폭시 줄눈시공 시공 후 대표", type: "after-main" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_01.webp", alt: "성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 01", type: "after" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_02.webp", alt: "성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 02", type: "after" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_03.webp", alt: "성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 03", type: "after" },
      { src: "/portfolio/seoul-mapo-seongsandong-villa-bathroom/after_04.webp", alt: "성산동 빌라 욕실 케라폭시 줄눈 마감 디테일 04", type: "after" },
    ],
    title: "성산동 빌라 욕실 케라폭시 줄눈시공 사례 | 디테일라인",
    description: "서울 마포구 성산동 빌라 욕실에 케라폭시 111번 줄눈시공을 진행한 사례입니다. 오염이 심했던 바닥을 입주 청소보다 깨끗하게 밑작업한 후, 500각 타일과 일체감 있는 색상 매칭으로 고급스러운 공간을 완성했습니다.",
    excerpt: "마포구 성산동 빌라 욕실에 500각 타일과 케라폭시 111번을 매칭하여 일체감 있고 깔끔한 공간을 완성한 시공 사례입니다.",
    body: {
      beforeText: "시공 전 마포구 성산동 빌라 욕실은 전체적인 오염도가 매우 심해 타일 사이와 표면이 무척 더러운 상태였습니다. 일반적인 청소로는 해결하기 어려운 찌든 때와 백시멘트 분진이 가득하여 정밀한 줄눈 시공을 위해 철저한 밑작업이 시급하게 요구되었습니다.",
      afterText: "오염이 심했던 바닥을 입주 청소보다 더 깨끗하게 청소한 뒤, 타일 색상과 가장 잘 어울리는 케라폭시 111번 색상으로 줄눈을 시공했습니다. 500각 대형 타일과 줄눈이 자연스럽게 어우러져 바닥 전체가 하나의 판처럼 보이는 일체감 있고 고급스러운 욕실 공간이 완성되었습니다. 디테일라인은 시공 후 케라폭시 5년 무상 A/S를 보장합니다.",
    },
    story: [
      { heading: "500각 타일이 주는 시각적 개방감과 작업의 효율성", text: "보통의 빌라나 아파트 욕실 등 줄눈시공이 필요한 공간에는 300x300mm 크기의 타일이 가장 널리 사용됩니다. 하지만 이번 마포구 성산동 현장은 다소 독특하게 500x500mm 규격의 타일이 시공되어 있었습니다.\n\n타일의 크기가 커지면 공간 전체에 들어가는 줄눈의 절대적인 총길이가 줄어들게 됩니다. 300각 타일에 비해 줄눈 라인이 훨씬 적기 때문에 시각적으로 줄눈 선이 덜 도드라져 공간이 더 넓고 시원해 보이는 시각적 개방감을 줍니다.\n\n작업자 입장에서도 다루어야 할 줄눈의 양 자체가 적어져 작업 효율이 한층 높아지는 이점이 있었습니다. 다만, 타일 한 장의 면적이 넓은 만큼 줄눈 라인의 직선도가 더욱 두드러져 보일 수 있으므로, 라인을 곧고 바르게 잡아내는 정교함이 요구되는 작업이었습니다. 디테일라인은 이러한 타일의 특성을 완벽히 파악하고 한 줄 한 줄 정성을 다해 곧고 바른 라인을 잡아나갔습니다." },
      { heading: "케라폭시 시공의 성패를 가르는 정밀 밑작업과 청소", text: "시공을 위해 현장에 처음 진입했을 당시, 현장의 전체적인 오염도가 매우 심한 상태였습니다. 시공 전 타일 사이사이와 표면은 정리가 되지 않아 무척 더러웠으며, 이 상태로는 정밀한 줄눈 주입이 불가능한 상황이었습니다.\n\n특히 이번 현장에 사용될 이탈리아 마페이사의 케라폭시는 에폭시 수지 계열의 프리미엄 줄눈재입니다. 케라폭시는 강력한 접착력과 내구성을 자랑하지만, 시공 부위에 먼지나 오염 물질, 수분이 남아 있을 경우 접착 불량이나 탈락 현상이 발생할 수 있습니다. 즉, 밑작업 단계에서의 청소 상태가 최종 품질의 90% 이상을 결정한다고 해도 과언이 아닙니다.\n\n디테일라인은 본격적인 줄눈재 주입에 앞서 일반적인 입주 청소 업체가 진행하는 수준보다 훨씬 더 깨끗하고 정밀하게 청소 작업을 진행했습니다. 타일 측면에 붙은 미세한 백시멘트 분진과 오염 물질을 수작업으로 긁어내고, 고성능 청소기를 이용해 미세 먼지 하나 남지 않도록 완벽히 흡입해 냈습니다. 이처럼 기초를 타협하지 않고 정직하게 닦아내야만 케라폭시가 타일 측면에 견고하게 접착될 수 있습니다." },
      { heading: "타일과 줄눈의 경계를 허무는 케라폭시 111번 색상 매칭", text: "밑작업을 깨끗하게 마친 후, 고객님과의 소통을 통해 최종 선정한 색상은 케라폭시 111번 은회색 계열이었습니다.\n\n줄눈 색상을 선택할 때 가장 중요한 기준 중 하나는 타일과의 조화입니다. 성산동 현장의 500각 타일 톤과 케라폭시 111번 색상은 매우 높은 일체감을 보여주었습니다. 줄눈이 튀지 않고 타일 고유의 색감과 자연스럽게 녹아들어, 시공이 완료된 후에는 마치 바닥 전체가 하나의 거대한 판처럼 보이는 시각적 효과를 얻을 수 있었습니다.\n\n넓은 500각 타일의 레이아웃과 이 차분한 111번 색상이 어우러져 공간이 훨씬 정돈되고 고급스러운 분위기로 탈바꿈했습니다. 타일과 줄눈의 경계가 허물어지면서 욕실 공간이 한층 더 넓어 보이는 효과까지 얻을 수 있어 고객님께서도 매우 만족해하셨습니다." },
      { heading: "솔직하게 말씀드리는 부분", text: "디테일라인은 시공의 장점만을 부풀려 광고하지 않습니다. 케라폭시 줄눈재 선택을 고민하시는 분들을 위해 정직하게 단점과 주의사항을 알려드립니다.\n\n첫째, 긴 양생 시간이 필요합니다. 일반 폴리아스파틱 줄눈재는 시공 후 수 시간 내에 도보 및 물 사용이 가능하지만, 케라폭시는 완전 양생까지 최소 3~4일 동안 물 사용을 엄격히 제한해야 합니다. 이 기간을 지키지 못하면 경화에 문제가 생길 수 있어 거주 중인 세대에서는 일정을 조율할 때 주의가 필요합니다.\n\n둘째, 무광의 서글서글한 표면 질감을 가집니다. 케라폭시는 표면이 미세한 모래알 같은 느낌의 매트한 무광 질감으로 마감됩니다. 매끄럽고 반짝이는 유광 질감을 원하시는 고객님께는 다소 낯설거나 거칠게 느껴질 수 있으므로 시공 전에 샘플을 직접 확인하시고 선택하시는 것을 권장합니다." },
      { heading: "시공을 마치며", text: "모든 공정이 완료된 후, 현장을 확인하신 고객님께서는 시공 전 무척 더러웠던 공간이 정갈하고 깨끗하게 바뀐 모습을 보시며 매우 크게 만족하셨습니다. 특히 입주 청소보다 더 깨끗하게 진행된 밑작업 과정과 타일과 완벽하게 일치하는 케라폭시 111번의 마감 퀄리티에 감탄하셨습니다.\n\n기대 이상의 완성도에 기뻐하시며 주변 지인분들에게도 저희 디테일라인을 적극적으로 소개해 주시겠다는 정성 어린 약속까지 전해주셨습니다. 믿고 맡겨주신 고객님께 깊은 감사를 드리며, 앞으로도 정직하고 정밀한 시공으로 보답하는 디테일라인이 되겠습니다. 디테일라인은 언제나 고객의 만족을 최우선으로 생각하며 타협 없는 시공을 약속드립니다." },
    ],
    createdAt: "2026-06-25T00:00:00.000Z",
  },
  {
    slug: "gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom",
    apartment: "동탄 금강 펜테리움",
    region: "경기",
    district: "화성시",
    area: 34,
    space: "화장실",
    spaceDetail: "바닥",
    material: "케라폭시",
    materialDetail: "112번 미디엄 그레이",
    duration: "1일",
    date: "2026-06-19",
    asPeriod: '5년',
    images: [
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_01.webp", alt: "경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 01", type: "before" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_02.webp", alt: "경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 02", type: "before" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/before_03.webp", alt: "경기 화성시 동탄 금강 펜테리움 화장실 줄눈 시공 전 상태 03", type: "before" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after-main.webp", alt: "경기 화성시 동탄 금강 펜테리움 화장실 케라폭시 줄눈시공 시공 후 대표", type: "after-main" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_01.webp", alt: "동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 01", type: "after" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_02.webp", alt: "동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 02", type: "after" },
      { src: "/portfolio/gyeonggi-hwaseong-dongtan-geumgang-penterium-bathroom/after_03.webp", alt: "동탄 금강 펜테리움 화장실 케라폭시 줄눈 마감 디테일 03", type: "after" },
    ],
    title: "동탄 금강 펜테리움 화장실 케라폭시 줄눈시공 사례 | 디테일라인",
    description: "동탄 금강 펜테리움 34평 아파트 화장실에 구멍 난 줄눈과 덜그럭거리는 타일을 보수하고, 그레이톤 타일에 어울리는 케라폭시 112번 미디엄 그레이로 정밀 시공한 사례입니다.",
    excerpt: "구멍 난 줄눈과 덜그럭거리는 타일을 정밀 보수하고 케라폭시 112번으로 완성한 동탄 금강 펜테리움 화장실 줄눈시공 사례입니다.",
    body: {
      beforeText: "동탄 금강 펜테리움 고객님 댁의 화장실은 기존 백시멘트 줄눈 곳곳에 구멍이 뚫려 물이 스며들기 쉬운 상태였습니다. 또한, 일부 타일이 발로 밟을 때마다 덜그럭거리며 흔들리는 유격 현상이 있어 줄눈 탈락의 위험이 매우 높았습니다.",
      afterText: "그레이톤 타일과 가장 자연스럽게 어우러지는 케라폭시 112번 미디엄 그레이 색상을 선택하여 일체감 있고 차분한 욕실 분위기를 연출했습니다. 흔들리던 타일을 튼튼하게 고정하는 기초 보수 작업을 선행한 후 정밀하게 충진하여 고객님께서 매우 만족해하셨습니다. 디테일라인은 시공 후 케라폭시 5년 무상 A/S를 보장합니다.",
    },
    story: [
      { heading: "현장의 핵심 문제: 구멍 뚫린 기존 줄눈과 흔들리는 타일", text: "안녕하세요. 정직하고 바른 시공을 지향하는 타일 줄눈시공 전문업체 디테일라인입니다.\n\n오늘 소개해 드릴 현장은 동탄에 위치한 금강 펜테리움 아파트 34평형의 화장실 줄눈시공 사례입니다. 화장실은 매일 물을 사용하고 습기에 노출되는 공간인 만큼, 줄눈의 상태가 조금만 불량해도 내부로 물이 침투하여 심각한 하자로 이어질 수 있습니다.\n\n이번 현장의 고객님께서는 기존 화장실 줄눈에 구멍이 생기고, 일부 타일이 제대로 고정되지 않아 덜그럭거리는 증상을 겪으시던 중 저희 디테일라인에 시공을 의뢰해 주셨습니다. 타일의 상태가 불안정하면 일반적인 줄눈 주입만으로는 하자를 해결하기 어렵기 때문에, 한층 더 세심한 진단과 밑작업이 요구되었던 현장입니다.\n\n현장에 방문하여 화장실 바닥 상태를 점검했을 때, 가장 먼저 눈에 띈 것은 줄눈 곳곳에 뚫려 있는 구멍들이었습니다. 백시멘트 혹은 기존에 시공되어 있던 줄눈재가 탈락하면서 생긴 구멍들은 단순히 미관상 보기 좋지 않을 뿐만 아니라, 샤워할 때 흘러나오는 물이 타일 아래쪽으로 고스란히 스며드는 통로가 되고 있었습니다.\n\n더 큰 문제는 일부 타일이 발로 밟거나 손으로 눌렀을 때 덜그럭거리며 흔들리는 현상이었습니다. 타일 아래의 접착제가 깨졌거나 비어 있는 상태에서 줄눈만 새로 채워 넣으면, 타일의 미세한 움직임으로 인해 새로 시공한 줄눈까지 금방 깨지거나 탈락할 위험이 매우 높습니다. 따라서 시공 전에 타일의 유격 상태를 꼼꼼히 체크하는 과정이 선행되었습니다." },
      { heading: "디테일라인의 밑작업: 정밀한 수작업과 안정화 공정", text: "줄눈시공의 수명은 수명 그 자체보다 밑작업의 깊이와 정밀도에 의해 결정됩니다. 특히 이번 동탄 금강 펜테리움 현장처럼 타일이 덜그럭거리는 곳에서는 더욱 정밀한 손길이 필요합니다.\n\n첫째로, 구멍이 나고 헐거워진 기존의 줄눈재를 전용 도구를 사용해 타일 측면이 깨끗하게 드러날 때까지 깊고 바르게 파내었습니다. 이 과정에서 타일 모서리가 깨지지 않도록 숙련된 기술로 정밀하게 작업했습니다.\n\n둘째로, 덜그럭거리는 타일의 유격을 그대로 둔 채 줄눈을 주입하면 하자율이 치솟기 때문에, 줄눈재 주입 전에 타일을 고정하는 기초 보수 작업을 병행하였습니다.\n\n셋째로, 파낸 시멘트 가루와 이물질이 조금이라도 남아 있으면 줄눈재의 접착력이 떨어집니다. 고성능 청소기를 이용해 미세한 먼지까지 완벽히 흡입한 후, 유분기를 제거하는 알코올 세척 과정을 거쳤습니다." },
      { heading: "타일과의 조화를 고려한 색상 결정: 그레이톤 타일과 112번의 매칭", text: "고객님 댁의 화장실 타일은 모던하고 차분한 느낌을 주는 그레이톤이었습니다. 타일 줄눈은 타일과 별개로 도드라지는 것보다, 타일과 자연스럽게 한 몸처럼 어우러질 때 공간이 훨씬 더 넓어 보이고 정돈된 느낌을 줍니다.\n\n저희 디테일라인은 고객님과의 상담을 통해 그레이톤 타일에 가장 일체감이 뛰어난 케라폭시 112번 미디엄 그레이 색상을 추천해 드렸습니다. 지나치게 밝지도 어둡지도 않은 중도 제색 계열의 112번 색상은 타일의 톤을 차분하게 잡아주면서도, 오염이 타더라도 쉽게 티가 나지 않아 관리가 매우 용이하다는 장점이 있습니다." },
      { heading: "솔직하게 말씀드리는 부분", text: "디테일라인은 시공의 장점만을 늘어놓아 눈을 가리지 않습니다. 이번 현장과 관련하여 고객님께서 반드시 인지하셔야 할 정직한 사실을 전해드립니다.\n\n우선 타일 흔들림의 근본적인 한계가 존재합니다. 저희가 줄눈 주입 전 기초 작업을 통해 덜그럭거리는 타일을 최대한 고정하고 줄눈을 충진하였으나, 이는 줄눈시공 범주 내에서의 보수 작업입니다. 만약 타일 배면의 모르타르가 완전히 깨져 벽체나 바닥 콘크리트로부터 완전히 박리된 상태라면, 줄눈재가 타일을 잡아주는 힘만으로는 시간이 흐른 뒤 다시 미세한 유격이 발생할 수 있습니다. 향후 타일 자체의 침하가 더 진행될 경우, 이는 줄눈의 하자가 아닌 타일 자체의 재시공이 필요한 영역임을 정직하게 안내해 드립니다.\n\n또한 줄눈재의 양생 시간 보장이 필수적입니다. 시공 후 완벽한 경화가 이루어지기 전까지는 물 사용을 엄격히 제한해 주셔야 줄눈재가 타일 측면에 단단히 흡착됩니다. 완전 양생 전에 수분에 노출될 경우 접착력이 저하될 수 있으므로 주의가 필요합니다." },
      { heading: "시공을 마치며", text: "시공이 모두 완료된 후, 구멍이 숭숭 뚫려 지저분해 보였던 바닥은 112번 그레이톤 줄눈을 통해 물 흐르듯 깔끔한 선으로 채워졌습니다. 덜그럭거리며 불안감을 주었던 타일 부위 역시 단단히 고정되어 한결 안정적인 보행감을 선사하게 되었습니다.\n\n현장을 직접 확인하신 고객님께서는 기존에 스트레스를 받으셨던 줄눈 구멍과 타일 흔들림 문제가 말끔히 해결된 모습을 보시고 매우 만족해하셨습니다. 거듭 너무 만족스럽다는 말씀을 전해주신 덕분에 저희 역시 큰 보람을 느끼며 기분 좋게 현장을 마무리할 수 있었습니다.\n\n디테일라인은 언제나 눈에 보이는 화려함보다, 타일 틈새 깊은 곳의 기초를 먼저 생각합니다. 정직한 시공이 만들어내는 디테일의 차이를 경험해 보세요." },
    ],
    createdAt: "2026-06-19T00:00:00.000Z",
  },
  // ─── 단컷 갤러리 (S급 시공 후 사진 · Before/After 상세 세트 없음 → 개별 사례 페이지로 승격) ───
  // area: 0은 평형 미상(카드에서 평수 표시 생략). alt에는 지역·단지·공간·자재·색상번호를 모두 넣는다.
  {
    slug: 'seoul-seocho-banpo-xi-bathroom',
    apartment: '반포자이',
    region: '서울',
    district: '서초구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '114번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seocho-banpo-xi-bathroom/after-1.webp', alt: '서울 서초구 반포자이 화장실 바닥 케라폭시 114번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangnam-yeoksam-raemian-bathroom',
    apartment: '역삼래미안',
    region: '서울',
    district: '강남구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangnam-yeoksam-raemian-bathroom/after-1.webp', alt: '서울 강남구 역삼래미안 화장실 바닥 케라폭시 110번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-seongdong-oksu-raemian-rivergen-bathroom',
    apartment: '래미안 옥수 리버젠',
    region: '서울',
    district: '성동구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seongdong-oksu-raemian-rivergen-bathroom/after-1.webp', alt: '서울 성동구 래미안 옥수 리버젠 화장실 바닥 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-seongdong-haengdang-hanjin-town-living',
    apartment: '행당 한진타운',
    region: '서울',
    district: '성동구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seongdong-haengdang-hanjin-town-living/after-1.webp', alt: '서울 성동구 행당 한진타운 거실 바닥 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-jungnang-sinnae-udiam-1-bathroom',
    apartment: '신내우디안1단지',
    region: '서울',
    district: '중랑구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-jungnang-sinnae-udiam-1-bathroom/after-1.webp', alt: '서울 중랑구 신내우디안1단지 화장실 바닥 케라폭시 110번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-seodaemun-dmc-central-ipark-bathroom',
    apartment: 'DMC센트럴아이파크',
    region: '서울',
    district: '서대문구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '114번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seodaemun-dmc-central-ipark-bathroom/after-1.webp', alt: '서울 서대문구 DMC센트럴아이파크 화장실 바닥 케라폭시 114번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-seongbuk-lotte-castle-classia-bathroom',
    apartment: '롯데캐슬 클라시아',
    region: '서울',
    district: '성북구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '187번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seongbuk-lotte-castle-classia-bathroom/after-1.webp', alt: '서울 성북구 롯데캐슬 클라시아 화장실 바닥 케라폭시 187번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-dongdaemun-raemian-crecity-bathroom',
    apartment: '래미안 크레시티',
    region: '서울',
    district: '동대문구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '111번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-dongdaemun-raemian-crecity-bathroom/after-1.webp', alt: '서울 동대문구 래미안 크레시티 화장실 바닥 케라폭시 111번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-byeongjeom-central-hub-city-bathroom',
    apartment: '병점역 센트럴허브시티',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-byeongjeom-central-hub-city-bathroom/after-1.webp', alt: '경기 화성시 병점역 센트럴허브시티 화장실 바닥 케라폭시 113번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-bibong-lh4-bathroom-wall',
    apartment: '화성비봉 LH 4단지 아파트',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    materialDetail: '110번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-bibong-lh4-bathroom-wall/after-1.webp', alt: '경기 화성시 화성비봉 LH 4단지 아파트 화장실 벽 케라폭시 110번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-yongin-suji-dongcheon-central-xi-living',
    apartment: '동천센트럴자이',
    region: '경기',
    district: '용인시 수지구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '111번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-yongin-suji-dongcheon-central-xi-living/after-1.webp', alt: '경기 용인시 수지구 동천센트럴자이 거실 바닥 케라폭시 111번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-yongin-suji-sinjeong-maeul-7-shower-booth',
    apartment: '신정마을7단지아파트',
    region: '경기',
    district: '용인시 수지구',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    materialDetail: '187번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-yongin-suji-sinjeong-maeul-7-shower-booth/after-1.webp', alt: '경기 용인시 수지구 신정마을7단지아파트 욕실 샤워부스 케라폭시 187번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-seongnam-sujeong-wirye-sarang-eubuyeong-55-shower-booth',
    apartment: '위례사랑으로부영55단지',
    region: '경기',
    district: '성남시 수정구',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-seongnam-sujeong-wirye-sarang-eubuyeong-55-shower-booth/after-1.webp', alt: '경기 성남시 수정구 위례사랑으로부영55단지 욕실 샤워부스 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-seongnam-bundang-botdeul-maeul-bathroom',
    apartment: '봇들마을',
    region: '경기',
    district: '성남시 분당구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-seongnam-bundang-botdeul-maeul-bathroom/after-1.webp', alt: '경기 성남시 분당구 봇들마을 화장실 바닥 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-bucheon-seorak-complex-bathroom',
    apartment: '설악단지',
    region: '경기',
    district: '부천시 원미구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-bucheon-seorak-complex-bathroom/after-1.webp', alt: '경기 부천시 원미구 설악단지 화장실 바닥 케라폭시 110번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-anyang-manan-cl-foret-xi-bathroom',
    apartment: '안양씨엘포레자이',
    region: '경기',
    district: '안양시 만안구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '폴리우레아',
    materialDetail: '라이트그레이',
    asPeriod: '1년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-anyang-manan-cl-foret-xi-bathroom/after-1.webp', alt: '경기 안양시 만안구 안양씨엘포레자이 화장실 바닥 폴리우레아 라이트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-osan-daeu-apartment-bathroom',
    apartment: '오산대우아파트',
    region: '경기',
    district: '오산시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-osan-daeu-apartment-bathroom/after-1.webp', alt: '경기 오산시 오산대우아파트 화장실 바닥 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-pyeongtaek-sosabeol-bando-ubora-ivypark-bathroom',
    apartment: '평택소사벌 반도유보라 아이비파크',
    region: '경기',
    district: '평택시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '112번',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-pyeongtaek-sosabeol-bando-ubora-ivypark-bathroom/after-1.webp', alt: '경기 평택시 평택소사벌 반도유보라 아이비파크 화장실 바닥 케라폭시 112번 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-18T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangnam-gaepo-raemian-forest-bathroom',
    apartment: '개포 래미안 포레스트',
    region: '서울',
    district: '강남구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '114번 안트라사이트',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangnam-gaepo-raemian-forest-bathroom/after-1.webp', alt: '서울 강남구 개포 래미안 포레스트 화장실 바닥 케라폭시 114번 안트라사이트 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-seocho-thesharp-foret-bathroom',
    apartment: '서초더샵포레',
    region: '서울',
    district: '서초구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seocho-thesharp-foret-bathroom/after-1.webp', alt: '서울 서초구 서초더샵포레 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-dongtan2-housed-the-lake-bathroom',
    apartment: '동탄2신도시 하우스디 더 레이크',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '187번 린넨',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-dongtan2-housed-the-lake-bathroom/after-1.webp', alt: '경기 화성시 동탄2신도시 하우스디 더 레이크 화장실 바닥 케라폭시 187번 린넨 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-dongtan-saegang-maeul-humansia-bathroom',
    apartment: '동탄새강마을 휴먼시아아파트',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-dongtan-saegang-maeul-humansia-bathroom/after-1.webp', alt: '경기 화성시 동탄새강마을 휴먼시아아파트 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-anyang-dongan-pyeongchon-thesharp-central-city-bathroom',
    apartment: '평촌 더샵 센트럴시티',
    region: '경기',
    district: '안양시 동안구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번 맨해튼',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-anyang-dongan-pyeongchon-thesharp-central-city-bathroom/after-1.webp', alt: '경기 안양시 동안구 평촌 더샵 센트럴시티 화장실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-seongnam-bundang-michelan-cherville-bathroom',
    apartment: '미켈란쉐르빌',
    region: '경기',
    district: '성남시 분당구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-seongnam-bundang-michelan-cherville-bathroom/after-1.webp', alt: '경기 성남시 분당구 미켈란쉐르빌 화장실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'incheon-michuhol-juan-park-xi-the-platinum-bathroom',
    apartment: '주안파크자이더플래티넘',
    region: '인천',
    district: '미추홀구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '111번 실버그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-michuhol-juan-park-xi-the-platinum-bathroom/after-1.webp', alt: '인천 미추홀구 주안파크자이더플래티넘 화장실 바닥 케라폭시 111번 실버그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'incheon-jung-yeongjong-halla-vivaldi-bathroom',
    apartment: '인천 영종하늘도시 한라비발디아파트',
    region: '인천',
    district: '중구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번 맨해튼',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-jung-yeongjong-halla-vivaldi-bathroom/after-1.webp', alt: '인천 중구 인천 영종하늘도시 한라비발디아파트 화장실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-guro-han-maeul-apartment-living',
    apartment: '한마을아파트',
    region: '서울',
    district: '구로구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '110번 맨해튼',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-guro-han-maeul-apartment-living/after-1.webp', alt: '서울 구로구 한마을아파트 거실 바닥 케라폭시 110번 맨해튼 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangdong-raemian-gangdong-palace-living',
    apartment: '래미안강동팰리스',
    region: '서울',
    district: '강동구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangdong-raemian-gangdong-palace-living/after-1.webp', alt: '서울 강동구 래미안강동팰리스 거실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'incheon-namdong-mansu-new-seoul-apartment-living',
    apartment: '만수뉴서울아파트',
    region: '인천',
    district: '남동구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-namdong-mansu-new-seoul-apartment-living/after-1.webp', alt: '인천 남동구 만수뉴서울아파트 거실 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-guro-gocheok-ipark-shower-booth',
    apartment: '고척아이파크',
    region: '서울',
    district: '구로구',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-guro-gocheok-ipark-shower-booth/after-1.webp', alt: '서울 구로구 고척아이파크 욕실 샤워부스 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-seongnam-sujeong-wirye-forest-buyeong-shower-booth',
    apartment: '위례포레스트부영',
    region: '경기',
    district: '성남시 수정구',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    materialDetail: '110번 맨해튼',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-seongnam-sujeong-wirye-forest-buyeong-shower-booth/after-1.webp', alt: '경기 성남시 수정구 위례포레스트부영 욕실 샤워부스 케라폭시 110번 맨해튼 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-yongin-suji-manhyeon-maeul-9-lg-xi-entrance',
    apartment: '만현마을9단지 엘지 자이 아파트',
    region: '경기',
    district: '용인시 수지구',
    area: 0,
    space: '현관',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '113번 시멘트그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-yongin-suji-manhyeon-maeul-9-lg-xi-entrance/after-1.webp', alt: '경기 용인시 수지구 만현마을9단지 엘지 자이 아파트 현관 바닥 케라폭시 113번 시멘트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-nowon-sanggye-jugong-7-entrance',
    apartment: '상계주공7(고층)',
    region: '서울',
    district: '노원구',
    area: 0,
    space: '현관',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '100번 화이트',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-nowon-sanggye-jugong-7-entrance/after-1.webp', alt: '서울 노원구 상계주공7(고층) 현관 바닥 케라폭시 100번 화이트 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-gimpo-hillstate-rivercity-2-bathroom-wall',
    apartment: '힐스테이트 리버시티 2단지',
    region: '경기',
    district: '김포시',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    materialDetail: '103번 문 화이트',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-gimpo-hillstate-rivercity-2-bathroom-wall/after-1.webp', alt: '경기 김포시 힐스테이트 리버시티 2단지 화장실 벽 케라폭시 103번 문 화이트 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-gwanak-woosung-apartment-bathroom-wall',
    apartment: '관악 우성아파트',
    region: '서울',
    district: '관악구',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    materialDetail: '112번 미디엄 그레이',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gwanak-woosung-apartment-bathroom-wall/after-1.webp', alt: '서울 관악구 관악 우성아파트 화장실 벽 케라폭시 112번 미디엄 그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangdong-raemian-solvenew-veranda',
    apartment: '래미안 솔베뉴',
    region: '서울',
    district: '강동구',
    area: 0,
    space: '베란다',
    spaceDetail: '바닥',
    material: '폴리우레아',
    materialDetail: '라이트그레이',
    asPeriod: '1년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangdong-raemian-solvenew-veranda/after-1.webp', alt: '서울 강동구 래미안 솔베뉴 베란다 바닥 폴리우레아 라이트그레이 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'seoul-seongbuk-raemian-gireum-center-piece-bathtub',
    apartment: '래미안길음센터피스',
    region: '서울',
    district: '성북구',
    area: 0,
    space: '욕실',
    spaceDetail: '욕조',
    material: '실리콘',
    materialDetail: '바이오 코킹',
    asPeriod: '별도 안내',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seongbuk-raemian-gireum-center-piece-bathtub/after-1.webp', alt: '서울 성북구 래미안길음센터피스 욕실 욕조 실리콘 재시공(바이오 실리콘 코킹) 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-siheung-janghyeon-maeul-2-laundry-room',
    apartment: '장현마을 2단지',
    region: '경기',
    district: '시흥시',
    area: 0,
    space: '세탁실',
    spaceDetail: '바닥',
    material: '케라폭시',
    materialDetail: '130번 자스민',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-siheung-janghyeon-maeul-2-laundry-room/after-1.webp', alt: '경기 시흥시 장현마을 2단지 세탁실 바닥 케라폭시 130번 자스민 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-21T00:00:00.000Z',
  },
  {
    slug: 'incheon-dong-incheon-station-park-prugio-living',
    apartment: '동인천역 파크 푸르지오',
    region: '인천',
    district: '동구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-dong-incheon-station-park-prugio-living/after-1.webp', alt: '인천 동구 동인천역 파크 푸르지오 거실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'incheon-yeonsu-landmark-city-central-thesharp-living',
    apartment: '랜드마크시티 센트럴 더샵',
    region: '인천',
    district: '연수구',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-yeonsu-landmark-city-central-thesharp-living/after-1.webp', alt: '인천 연수구 랜드마크시티 센트럴 더샵 거실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-pyeongtaek-central-harrington-place-living',
    apartment: '평택 센트럴해링턴플레이스',
    region: '경기',
    district: '평택시',
    area: 0,
    space: '거실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-pyeongtaek-central-harrington-place-living/after-1.webp', alt: '경기 평택시 평택 센트럴해링턴플레이스 거실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-siheung-lh-natureheim-shower-booth',
    apartment: '엘에이치네이처하임',
    region: '경기',
    district: '시흥시',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-siheung-lh-natureheim-shower-booth/after-1.webp', alt: '경기 시흥시 엘에이치네이처하임 욕실 샤워부스 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-paju-unjeong-central-prugio-shower-booth',
    apartment: '운정신도시 센트럴 푸르지오',
    region: '경기',
    district: '파주시',
    area: 0,
    space: '욕실',
    spaceDetail: '샤워부스',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-paju-unjeong-central-prugio-shower-booth/after-1.webp', alt: '경기 파주시 운정신도시 센트럴 푸르지오 욕실 샤워부스 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'incheon-namdong-nonhyeon-humansia-entrance',
    apartment: '논현휴먼시아',
    region: '인천',
    district: '남동구',
    area: 0,
    space: '현관',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-namdong-nonhyeon-humansia-entrance/after-1.webp', alt: '인천 남동구 논현휴먼시아 현관 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-anseong-geumho-eoullim-the-prime-entrance',
    apartment: '안성 금호어울림 더프라임',
    region: '경기',
    district: '안성시',
    area: 0,
    space: '현관',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-anseong-geumho-eoullim-the-prime-entrance/after-1.webp', alt: '경기 안성시 안성 금호어울림 더프라임 현관 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangseo-dosi-gaebal-gongsa-apartment-veranda',
    apartment: '도시개발공사아파트',
    region: '서울',
    district: '강서구',
    area: 0,
    space: '베란다',
    spaceDetail: '바닥',
    material: '폴리우레아',
    asPeriod: '1년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangseo-dosi-gaebal-gongsa-apartment-veranda/after-1.webp', alt: '서울 강서구 도시개발공사아파트 베란다 바닥 폴리우레아 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-osan-gasu-jugong-apartment-bathroom-wall',
    apartment: '가수주공아파트',
    region: '경기',
    district: '오산시',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-osan-gasu-jugong-apartment-bathroom-wall/after-1.webp', alt: '경기 오산시 가수주공아파트 화장실 벽 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-hoban-berdium-central-foret-bathroom-wall',
    apartment: '호반베르디움 센트럴포레',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-hoban-berdium-central-foret-bathroom-wall/after-1.webp', alt: '경기 화성시 호반베르디움 센트럴포레 화장실 벽 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-hwaseong-seohee-starhills-4-supsok-maeul-bathroom-wall',
    apartment: '화성시청역 서희스타힐스4차 숲속마을',
    region: '경기',
    district: '화성시',
    area: 0,
    space: '화장실',
    spaceDetail: '벽',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-hwaseong-seohee-starhills-4-supsok-maeul-bathroom-wall/after-1.webp', alt: '경기 화성시 화성시청역 서희스타힐스4차 숲속마을 화장실 벽 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-seodaemun-dmc-raemian-classis-bathroom',
    apartment: 'DMC래미안클라시스',
    region: '서울',
    district: '서대문구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-seodaemun-dmc-raemian-classis-bathroom/after-1.webp', alt: '서울 서대문구 DMC래미안클라시스 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-suwon-gwonseon-y-city-bathroom',
    apartment: 'Y CITY(와이시티)',
    region: '경기',
    district: '수원시 권선구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-suwon-gwonseon-y-city-bathroom/after-1.webp', alt: '경기 수원시 권선구 Y CITY(와이시티) 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangnam-gaepo-xi-prestige-bathroom',
    apartment: '개포자이프레지던스',
    region: '서울',
    district: '강남구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangnam-gaepo-xi-prestige-bathroom/after-1.webp', alt: '서울 강남구 개포자이프레지던스 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangdong-godeok-jugong-apartment-bathroom',
    apartment: '고덕주공아파트',
    region: '서울',
    district: '강동구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangdong-godeok-jugong-apartment-bathroom/after-1.webp', alt: '서울 강동구 고덕주공아파트 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-yongin-suji-dongcheon-the-east-bathroom',
    apartment: '동천 디 이스트',
    region: '경기',
    district: '용인시 수지구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-yongin-suji-dongcheon-the-east-bathroom/after-1.webp', alt: '경기 용인시 수지구 동천 디 이스트 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-gangseo-deungchon-ipark-bathroom',
    apartment: '등촌동아이파크',
    region: '서울',
    district: '강서구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-gangseo-deungchon-ipark-bathroom/after-1.webp', alt: '서울 강서구 등촌동아이파크 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-yangcheon-mokdong-sinsigaji-3-bathroom',
    apartment: '목동신시가지아파트3단지',
    region: '서울',
    district: '양천구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-yangcheon-mokdong-sinsigaji-3-bathroom/after-1.webp', alt: '서울 양천구 목동신시가지아파트3단지 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'seoul-yangcheon-mokdong-sinsigaji-9-bathroom',
    apartment: '목동신시가지아파트9단지',
    region: '서울',
    district: '양천구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/seoul-yangcheon-mokdong-sinsigaji-9-bathroom/after-1.webp', alt: '서울 양천구 목동신시가지아파트9단지 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-anyang-dongan-samsung-raemian-bathroom',
    apartment: '삼성래미안',
    region: '경기',
    district: '안양시 동안구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-anyang-dongan-samsung-raemian-bathroom/after-1.webp', alt: '경기 안양시 동안구 삼성래미안 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-osan-osan-station-e-pyeonhansesang-1-bathroom',
    apartment: '오산역e-편한세상1단지',
    region: '경기',
    district: '오산시',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-osan-osan-station-e-pyeonhansesang-1-bathroom/after-1.webp', alt: '경기 오산시 오산역e-편한세상1단지 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'gyeonggi-goyang-ilsandong-central-ipark-bathroom',
    apartment: '일산센트럴아이파크',
    region: '경기',
    district: '고양시 일산동구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/gyeonggi-goyang-ilsandong-central-ipark-bathroom/after-1.webp', alt: '경기 고양시 일산동구 일산센트럴아이파크 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  {
    slug: 'incheon-bupyeong-cheongcheon-prugio-apartment-bathroom',
    apartment: '청천푸르지오아파트',
    region: '인천',
    district: '부평구',
    area: 0,
    space: '화장실',
    spaceDetail: '바닥',
    material: '케라폭시',
    asPeriod: '5년',
    hasDetail: false,
    images: [
      { src: '/portfolio/incheon-bupyeong-cheongcheon-prugio-apartment-bathroom/after-1.webp', alt: '인천 부평구 청천푸르지오아파트 화장실 바닥 케라폭시 줄눈시공 완료', type: 'after-main' },
    ],
    createdAt: '2026-12-28T00:00:00.000Z',
  },
  // ⤵ dl-bot:insert — 새 사례는 이 줄 바로 위에 자동 삽입됨 (이 주석 수정·이동 금지)
];

// ─────────────────────────────────────────────────────────────────────────────
// 헬퍼
// ─────────────────────────────────────────────────────────────────────────────

export function getPortfolioBySlug(slug: string): PortfolioItem | undefined {
  return PORTFOLIO_ITEMS.find((p) => p.slug === slug);
}

/** 주력 + extraSpaces 합친 모든 공간 목록 */
export function getAllSpaces(p: PortfolioItem): Space[] {
  return [p.space, ...(p.extraSpaces ?? []).map((e) => e.space)];
}

/** 주력 + extraSpaces 합친 모든 자재 목록 */
export function getAllMaterials(p: PortfolioItem): Material[] {
  return [p.material, ...(p.extraSpaces ?? []).map((e) => e.material)];
}

export function filterPortfolio(filters: {
  spaces?: Space[];
  regions?: Region[];
  materials?: Material[];
}): PortfolioItem[] {
  return PORTFOLIO_ITEMS
    .filter((p) => {
      // 공간 매칭 — 주력 + extraSpaces 모두 후보
      if (filters.spaces?.length) {
        const all = getAllSpaces(p);
        if (!filters.spaces.some((s) => all.includes(s))) return false;
      }
      if (filters.regions?.length && !filters.regions.includes(p.region)) return false;
      // 자재 매칭 — 주력 + extraSpaces 모두 후보
      if (filters.materials?.length) {
        const all = getAllMaterials(p);
        if (!filters.materials.some((m) => all.includes(m))) return false;
      }
      return true;
    })
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

/** 상세 페이지가 있는 사례인지 (단컷 갤러리 hasDetail: false 제외) */
export function hasDetailPage(p: PortfolioItem): p is PortfolioDetailItem {
  return p.hasDetail !== false;
}

/** 단지 사례 페이지용 관련 사례 — 같은 지역·자재 우선(상세·단컷 전체) + 최신 등록순, 최대 count개 */
export function getRelatedPortfolioItems(current: PortfolioItem, count = 6): PortfolioItem[] {
  const sameMaterialCount = (p: PortfolioItem) =>
    (p.material === current.material ? 1 : 0) +
    (p.extraSpaces ?? []).filter((e) => e.material === current.material).length;

  return PORTFOLIO_ITEMS
    .filter((p) => p.slug !== current.slug && (p.region === current.region || p.material === current.material))
    .map((p) => ({
      item: p,
      score:
        (p.region === current.region ? 4 : 0) +
        (p.material === current.material ? 4 : 0) +
        (p.district === current.district ? 2 : 0) +
        (p.space === current.space ? 1 : 0) +
        sameMaterialCount(p),
    }))
    .sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score;
      return (b.item.createdAt ?? '').localeCompare(a.item.createdAt ?? '');
    })
    .slice(0, count)
    .map(({ item }) => item);
}

/** 관련 사례 — 지역(4) > 공간(2) > 자재(1) 가중 + 최신순 (상세 페이지가 있는 사례만) */
export function getRelatedItems(current: PortfolioItem, count = 3): PortfolioItem[] {
  return PORTFOLIO_ITEMS
    .filter((p) => p.slug !== current.slug && p.hasDetail !== false)
    .map((p) => ({
      item: p,
      score:
        (p.region === current.region ? 4 : 0) +
        (p.space === current.space ? 2 : 0) +
        (p.material === current.material ? 1 : 0),
    }))
    .sort((a, b) => {
      if (a.score !== b.score) return b.score - a.score;
      return (b.item.date ?? '').localeCompare(a.item.date ?? '');
    })
    .slice(0, count)
    .map(({ item }) => item);
}

export function getCardImages(item: PortfolioItem): {
  main?: PortfolioImage;
  before?: PortfolioImage;
} {
  const main =
    item.images.find((i) => i.type === 'after-main') ??
    item.images.find((i) => i.type === 'after') ??
    item.images[0];
  const before = item.images.find((i) => i.type === 'before');
  return { main, before };
}

/** v2 §3: '서울 · 강남구' 형식 */
export function getRegionLabel(item: PortfolioItem): string {
  return item.district ? `${item.region} · ${item.district}` : item.region;
}
