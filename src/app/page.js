"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollSmoother from "gsap/ScrollSmoother";
import HeroSection from "@/ui/HeroSection";
import ThreeDNameSection from "@/ui/Section3D";

export default function Home() {
  const [countdownComplete, setCountdownComplete] = useState(false);
  const revealAfterCountdown = useCallback(
    () => setCountdownComplete(true),
    [],
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.2,
      effects: true,
      smoothTouch: 0.1,
    });

    return () => smoother.kill();
  }, []);

  useLayoutEffect(() => {
    if (!countdownComplete) return;

    gsap.registerPlugin(ScrollTrigger);

    const hero = document.querySelector("#smooth-content > main");
    const nameSection = document.querySelector("#smooth-content > section");
    if (!hero || !nameSection) return;

    const context = gsap.context(() => {
      gsap.set(nameSection, {
        zIndex: 2,
        position: "relative",
      });

      ScrollTrigger.create({
        trigger: hero,
        start: "top top",
        end: () => `+=${window.innerHeight}`,
        pin: hero,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });
    });

    return () => context.revert();
  }, [countdownComplete]);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <HeroSection onCountdownComplete={revealAfterCountdown} />
        {countdownComplete && <ThreeDNameSection />}
      </div>
    </div>
  );
}
