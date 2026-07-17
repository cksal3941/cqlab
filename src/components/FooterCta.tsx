import { useEffect, useState } from "react";
import { contactLinks } from "../content";

export function FooterCta() {
  const [isMobileCtaVisible, setIsMobileCtaVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsMobileCtaVisible(window.scrollY > 640);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <strong>CQ LAB · 씨큐랩</strong>
        <span>서울 반포 · 신규 수강생 모집 준비 중 · 정확한 주소와 운영 시간은 확정 후 반영</span>
      </footer>

      <div className={isMobileCtaVisible ? "mobile-cta mobile-cta--visible" : "mobile-cta"} aria-label="빠른 상담">
        <a href={contactLinks.phone}>전화 상담</a>
        <a href="#consultation">수업 상담 신청</a>
      </div>
    </>
  );
}
