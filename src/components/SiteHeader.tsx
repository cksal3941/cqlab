import { useEffect, useRef, useState } from "react";

type HeaderState = "transparent" | "visible" | "hidden";

export function SiteHeader() {
  const [headerState, setHeaderState] = useState<HeaderState>("transparent");
  const stateRef = useRef<HeaderState>("transparent");

  useEffect(() => {
    stateRef.current = headerState;
  }, [headerState]);

  useEffect(() => {
    const TOP_THRESHOLD = 50;
    const HIDE_THRESHOLD = 80;  // 아래로 80px 연속 스크롤해야 숨김
    const SHOW_THRESHOLD = 15;  // 위로 15px만 스크롤해도 즉시 표시

    let lastY = window.scrollY;
    let accDelta = 0;

    const onScroll = () => {
      const y = window.scrollY;
      const diff = y - lastY;
      lastY = y;

      // Back at top: always transparent
      if (y < TOP_THRESHOLD) {
        if (stateRef.current !== "transparent") {
          stateRef.current = "transparent";
          setHeaderState("transparent");
        }
        accDelta = 0;
        return;
      }

      // Just crossed the threshold from top
      if (stateRef.current === "transparent") {
        stateRef.current = "visible";
        setHeaderState("visible");
        accDelta = 0;
        return;
      }

      accDelta += diff;

      if (accDelta > HIDE_THRESHOLD) {
        if (stateRef.current !== "hidden") {
          stateRef.current = "hidden";
          setHeaderState("hidden");
        }
        accDelta = 0;
      } else if (accDelta < -SHOW_THRESHOLD) {
        if (stateRef.current !== "visible") {
          stateRef.current = "visible";
          setHeaderState("visible");
        }
        accDelta = 0;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const className = [
    "hero-header",
    headerState === "visible" ? "hero-header--visible" : "",
    headerState === "hidden" ? "hero-header--hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className} role="banner">
      <nav className="hero-nav" aria-label="주요 메뉴">
        <div className="hero-nav__left">
          <a href="#why">소개</a>
          <a href="#process">교육 방식</a>
        </div>
        <a href="#top" className="hero-nav__brand" aria-label="CQ LAB 홈">
          <img src="/cq-logo.png" alt="" width="34" height="34" />
          <span>CQ LAB</span>
        </a>
        <div className="hero-nav__right">
          <a href="#instructor">강사 소개</a>
          <a href="#faq">FAQ</a>
          <a href="#consultation" className="hero-nav__cta">수업 상담 신청</a>
        </div>
      </nav>
    </header>
  );
}
