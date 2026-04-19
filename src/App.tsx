import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { ApiSection } from "./components/sections/ApiSection";
import { FinalCtaSection } from "./components/sections/FinalCtaSection";
import { HeroSection } from "./components/sections/HeroSection";
import { IndustrySection } from "./components/sections/IndustrySection";
import { PartnerStrip } from "./components/sections/PartnerStrip";
import { SuiteSection } from "./components/sections/SuiteSection";
import { WhySection } from "./components/sections/WhySection";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const appRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(".site-header", {
        duration: 0.9,
        y: -30,
        opacity: 0,
        ease: "power3.out"
      });

      gsap.from(".hero__line", {
        duration: 1.1,
        yPercent: 120,
        opacity: 0,
        stagger: 0.12,
        ease: "power4.out",
        delay: 0.1
      });

      gsap.from(".hero__copy", {
        duration: 0.9,
        y: 20,
        opacity: 0,
        ease: "power3.out",
        delay: 0.3
      });

      gsap.from(".hero__actions > *", {
        duration: 0.7,
        y: 22,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.45
      });

      gsap.from(".hero__arc", {
        duration: 1.4,
        opacity: 0,
        scale: 0.92,
        stagger: 0.12,
        ease: "power2.out"
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: {
            trigger: element,
            start: "top 84%"
          },
          duration: 0.95,
          y: 40,
          opacity: 0,
          ease: "power3.out"
        });
      });

      gsap.from(".suite-card", {
        scrollTrigger: {
          trigger: ".suite-card-grid",
          start: "top 84%"
        },
        duration: 0.8,
        opacity: 0,
        y: 24,
        stagger: 0.1,
        ease: "power3.out"
      });
    }, appRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="app" ref={appRef}>
      <div className="app__glow app__glow--one" />
      <div className="app__glow app__glow--two" />
      <div className="app__glow app__glow--three" />

      <Header />

      <main>
        <HeroSection />
        <PartnerStrip />
        <SuiteSection />
        <WhySection />
        <ApiSection />
        <IndustrySection />
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
}
