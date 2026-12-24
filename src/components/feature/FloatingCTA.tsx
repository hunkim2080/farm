import { useEffect, useState } from 'react';
import { Events } from '../../lib/analytics';
import { KAKAO_URL } from '../../lib/seo';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed bottom-5 right-4 z-40 flex flex-col gap-3 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      {/* 카카오톡 버튼 — 기존 https://pf.kakao.com/_TsIAE 는 카카오 비즈니스 파트너 센터로 연결되는 잘못된 URL이라 숨김.
          seo.ts 의 KAKAO_URL 에 실제 디테일라인 채널 URL 을 넣으면 자동으로 다시 노출된다. */}
      {KAKAO_URL && (
        <a
          href={KAKAO_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => Events.kakaoClick('floating')}
          className="w-14 h-14 flex items-center justify-center rounded-full bg-[#FEE500] text-[#191600] shadow-lg active:scale-95 transition-transform"
          aria-label="카카오톡 상담"
        >
          <i className="ri-kakao-talk-fill text-2xl"></i>
        </a>
      )}
      <a
        href="tel:010-8005-6674"
        onClick={() => Events.phoneClick('floating')}
        className="w-14 h-14 flex items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg active:scale-95 transition-transform"
        aria-label="전화 상담"
      >
        <i className="ri-phone-fill text-2xl"></i>
      </a>
    </div>
  );
}
