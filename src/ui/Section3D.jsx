"use client";

import BirthdayText from "@/components/BirthdayText";
import CatScene from "@/components/CatScene";

export default function ThreeDNameSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center gap-12 overflow-hidden bg-[#FFA500] py-20">
      <BirthdayText />
      <CatScene />
    </section>
  );
}
