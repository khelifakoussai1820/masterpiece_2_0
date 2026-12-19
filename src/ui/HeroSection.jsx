import Image from "next/image";

function HeroSection() {
  return (
    <div className="relative h-screen w-full">
      <Image
        src="/static/background_herosection1.jpeg"
        alt="background pic for herosection 1"
        fill
        className="object-cover"
      />
    </div>
  );
}

export default HeroSection;
