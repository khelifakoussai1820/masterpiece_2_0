"use client";

import { useCallback, useState } from "react";
import HeroSection from "@/ui/HeroSection";
import CatScene from "@/components/CatScene";

export default function Home() {
  const [countdownComplete, setCountdownComplete] = useState(false);
  const revealAfterCountdown = useCallback(() => setCountdownComplete(true), []);

  return (
    <>
      <HeroSection onCountdownComplete={revealAfterCountdown} />
      {countdownComplete && <CatScene />}
    </>
  );
}
