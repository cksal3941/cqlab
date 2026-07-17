import { useEffect, useRef } from "react";
import { ArrowDown, MapPin, Phone } from "lucide-react";
import { contactLinks } from "../../content";

const PEEK_HEIGHT = 340;

function ramp(p: number, start: number, end: number): number {
  return Math.max(0, Math.min(1, (p - start) / (end - start)));
}

export function HeroSection() {
  const trackRef = useRef<HTMLElement>(null);
  const blurLayerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollGuideRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = Math.max(0, -rect.top);
      const p = Math.min(1, scrolled / scrollable);
      const shift = p * window.innerHeight;

      // 메인 콘텐츠: 위로 이동 + 헤더 진입 시 페이드아웃 (0.20 → 0.52)
      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(calc(-50% - ${shift}px))`;
        contentRef.current.style.opacity = String(1 - ramp(p, 0.20, 0.52));
      }

      // 스크롤 가이드: 위로 이동 + 헤더 진입 시 페이드아웃 (0.65 → 0.90)
      if (scrollGuideRef.current) {
        scrollGuideRef.current.style.transform = `translate(-50%, -${shift}px)`;
        scrollGuideRef.current.style.opacity = String(1 - ramp(p, 0.65, 0.90));
      }

      // 블러 레이어: 스크롤 가이드가 완전히 사라진 후(p=0.90~) CSS transition으로 서서히 등장
      if (blurLayerRef.current) {
        blurLayerRef.current.style.opacity = String(ramp(p, 0.90, 1.0));
      }

      // peek: hero-scroll이 헤더 근처에 도달하는 p=0.65부터 슬라이드업 시작
      if (peekRef.current) {
        const slideAmount = (1 - ramp(p, 0.65, 1.0)) * PEEK_HEIGHT;
        peekRef.current.style.transform = `translateY(${slideAmount}px)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="hero-track" id="top" ref={trackRef} aria-label="CQ LAB 소개">
      <div className="hero-sticky">
        {/* 블러 배경 레이어 (opacity 0 → 1, CSS transition으로 시간차 등장) */}
        <div className="hero-blur-layer" aria-hidden="true" ref={blurLayerRef} />

        {/* 다크 그래디언트 오버레이 */}
        <div className="hero-stage__overlay" aria-hidden="true" />

        {/* 메인 콘텐츠 (위로 이동 + 페이드) */}
        <div className="hero-stage__content" ref={contentRef}>
          <div className="hero-symbol" aria-hidden="true">
            <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="80" cy="80" r="70" stroke="white" strokeWidth="1.2" strokeOpacity="0.75" />
              <circle cx="80" cy="80" r="18" stroke="white" strokeWidth="0.8" strokeOpacity="0.45" />
              <line x1="0" y1="80" x2="160" y2="80" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
              <line x1="80" y1="0" x2="80" y2="160" stroke="white" strokeWidth="0.8" strokeOpacity="0.4" />
              <circle cx="80" cy="80" r="2.5" fill="white" fillOpacity="0.8" />
            </svg>
          </div>

          <div className="hero-stage__divider" aria-hidden="true" />

          <div className="hero-stage__text">
            <h1>
              Think Deep.
              <br />
              Build Clearly.
            </h1>
            <p className="hero-stage__sub">
              문제를 읽고, 구조를 찾고,
              <br />
              해결 방법을 설계합니다.
            </p>
          </div>
        </div>

        {/* 우측 퀵 메뉴 */}
        <div className="hero-quick-buttons" aria-label="빠른 연락">
          <a href={contactLinks.phone} className="hero-quick-btn" aria-label="전화 상담">
            <Phone size={16} strokeWidth={1.5} />
          </a>
          <a href={contactLinks.instagram} className="hero-quick-btn" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href={contactLinks.map} className="hero-quick-btn" aria-label="지도">
            <MapPin size={16} strokeWidth={1.5} />
          </a>
        </div>

        <a href="#why" className="hero-menu-btn" aria-label="섹션 메뉴로 이동">
          <span>MENU</span>
        </a>

        {/* 스크롤 가이드 (위로 이동 + 페이드) */}
        <div className="hero-scroll" aria-hidden="true" ref={scrollGuideRef}>
          <a href="#why" className="hero-scroll__circle">
            <ArrowDown size={14} strokeWidth={1.5} />
          </a>
          <span>Scroll to explore</span>
        </div>

        {/* 다음 이미지 섹션 peek: p=0에서 72px 노출 → 스크롤에 따라 위로 드러남 */}
        <div className="hero-peek" aria-hidden="true" ref={peekRef}>
          <div className="hero-peek__img" />
          <div className="hero-peek__gradient" />
          <div className="hero-peek__text">
            <p className="hero-peek__eyebrow">WHY CQ LAB</p>
            <h2 className="hero-peek__heading">
              질문에서 시작해
              <br />
              해결까지 스스로 이어가는 힘
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
