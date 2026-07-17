import { FooterCta } from "./components/FooterCta";
import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./components/sections/HeroSection";
import { LandingSections } from "./components/sections/LandingSections";

export function App() {
  return (
    <main>
      <div className="hero-wrapper">
        <SiteHeader />
        <HeroSection />
      </div>
      <LandingSections />
      <FooterCta />
    </main>
  );
}
