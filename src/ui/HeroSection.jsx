import Image from "next/image";
import HeroCountdown from "@/components/HeroCountdown";

function HeroSection() {
  return (
    <div className="relative h-screen w-full">
      <Image
        src="/static/background_herosection1.jpeg"
        alt="background pic for herosection 1"
        fill
        className="object-cover"
      />

      <HeroCountdown />
    </div>
  );
}

export default HeroSection;
