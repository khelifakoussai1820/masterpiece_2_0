"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const title = "HAPPY BIRTHDAY";
const hoverColors = ["#ff4d8d", "#ffe45e", "#48e5c2", "#8b6cff", "#ff8a3d"];

export default function BirthdayText() {
  const container = useRef(null);

  useGSAP(
    () => {
      const letters = gsap.utils.toArray("[data-letter]");

      // Entrance animation
      gsap.fromTo(
        letters,
        {
          y: 100,
          rotationX: -90,
          opacity: 0,
        },
        {
          y: 0,
          rotationX: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.07,
          ease: "back.out(1.7)",
        },
      );

    },
    { scope: container },
  );

  return (
    <div ref={container} className="w-full px-4">
      <h1 className="flex flex-nowrap justify-center gap-x-1 text-center text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-8xl">
        {title.split("").map((letter, index) => (
          <span
            key={index}
            data-letter
            className="inline-block cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
            onMouseEnter={(event) => {
              gsap.to(event.currentTarget, {
                y: -18,
                rotationY: index % 2 === 0 ? 360 : -360,
                rotationZ: index % 2 === 0 ? 10 : -10,
                scale: 1.2,
                color: hoverColors[index % hoverColors.length],
                textShadow: "0 0 24px currentColor",
                duration: 0.55,
                ease: "elastic.out(1, 0.45)",
                overwrite: "auto",
              });
            }}
            onMouseLeave={(event) => {
              gsap.to(event.currentTarget, {
                y: 0,
                rotationY: 0,
                rotationZ: 0,
                scale: 1,
                color: "#ffffff",
                textShadow: "none",
                duration: 0.35,
                ease: "back.out(1.7)",
                overwrite: "auto",
              });
            }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </h1>
    </div>
  );
}
