"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const birthday = new Date("2027-05-31T00:00:00+01:00").getTime();

function getTimeLeft() {
  const remaining = Math.max(0, birthday - Date.now());
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };
}

export default function HeroSection() {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTime = () => setTime(getTimeLeft());
    const initialUpdate = window.setTimeout(updateTime, 0);
    const interval = window.setInterval(() => setTime(getTimeLeft()), 1000);
    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const units = [
    [time.days, "days"],
    [time.hours, "hours"],
    [time.minutes, "mins"],
    [time.seconds, "secs"],
  ];

  return (
    <main className="relative isolate h-svh min-h-[520px] w-full overflow-hidden bg-[#1d1026] text-[#fff8f0] font-sora">
      <Image
        src="/static/background_herosection1.jpeg"
        alt="A quiet figure beneath violet trees beside a reflective lake"
        fill
        priority
        sizes="100vw"
        className="z-[-2] object-cover object-[center_51%] animate-[image-arrive_1.8s_ease-out_both] motion-reduce:animate-none max-[560px]:object-[51%_center]"
      />
      <div className="absolute inset-0 z-[-1] bg-black/35" aria-hidden="true" />

      <div className="absolute inset-x-6 top-[clamp(30px,5.6vh,58px)] z-[1] animate-[copy-arrive_1.5s_.2s_ease-out_both] text-center motion-reduce:animate-none">
        <p className="m-0 font-cormorant-garamond text-5xl font-semibold tracking-[0.035em] [text-shadow:0_0_8px_rgba(205,255,247,0.62),0_0_22px_rgba(68,231,209,0.38)]">
          The Story will start soon
        </p>
      </div>

      <div
        className="pointer-events-none absolute inset-0 grid place-items-center"
        aria-label="Birthday countdown"
      >
        <span
          className="absolute left-[calc(50%+12px)] top-[calc(50%-22px)] size-[clamp(82px,8vw,112px)] -translate-x-1/2 -translate-y-1/2 scale-x-[-1] opacity-0 [animation:mark-top-tr_2.65s_cubic-bezier(.2,.72,.16,1)_both] before:absolute before:h-[25px] before:w-full before:bg-[#ffd84a] before:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] before:content-[''] after:absolute after:h-full after:w-[25px] after:bg-[#ffd84a] after:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] after:content-[''] motion-reduce:animate-none"
          aria-hidden="true"
        />
        <span
          className="absolute left-[calc(50%-12px)] top-[calc(50%+22px)] size-[clamp(82px,8vw,112px)] -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-0 [animation:mark-bottom-bl_2.65s_cubic-bezier(.2,.72,.16,1)_both] before:absolute before:h-[25px] before:w-full before:bg-[#ffd84a] before:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] before:content-[''] after:absolute after:h-full after:w-[25px] after:bg-[#ffd84a] after:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] after:content-[''] motion-reduce:animate-none"
          aria-hidden="true"
        />
        <div
          className="flex translate-y-[5px] items-start justify-center gap-[clamp(10px,1.7vw,23px)] rounded-xl border border-white/10 bg-slate-950/10 p-7 font-sora opacity-0 backdrop-blur-sm [animation:countdown-arrive_1.35s_.25s_cubic-bezier(.2,.75,.2,1)_both] [text-shadow:0_2px_24px_rgba(9,17,20,.64)] motion-reduce:animate-none max-[560px]:gap-1.5 max-[560px]:px-[7px] max-[560px]:py-3"
          aria-live="off"
        >
          {units.map(([value, label], index) => (
            <div
              className="relative grid min-w-[clamp(68px,10vw,130px)] gap-2 text-center max-[560px]:min-w-[clamp(60px,18vw,75px)] max-[560px]:gap-[7px]"
              key={label}
            >
              <span className="text-[clamp(46px,7vw,82px)] font-medium leading-none tracking-[0.015em] text-[#d6e7e5] tabular-nums max-[560px]:text-[clamp(34px,9vw,48px)]">
                {String(value).padStart(2, "0")}
              </span>
              <span className="font-sora text-[clamp(10px,1.3vw,16px)] font-normal tracking-[0.035em] text-[rgba(220,237,235,0.86)] uppercase max-[560px]:text-[8px] max-[560px]:tracking-[0.01em]">
                {label}
              </span>
              {index < units.length - 1 && (
                <span
                  className="absolute top-0 -right-[calc(clamp(10px,1.7vw,23px)+2px)] text-[clamp(42px,6vw,70px)] leading-none font-light text-[rgba(216,239,238,0.88)] max-[560px]:-right-[7px] max-[560px]:text-[36px]"
                  aria-hidden="true"
                >
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <footer className="absolute inset-x-6 bottom-[clamp(32px,6vh,64px)] z-[1] animate-[copy-arrive_1.5s_.35s_ease-out_both] text-center motion-reduce:animate-none">
        <p className="m-0 font-cormorant-garamond text-3xl font-semibold tracking-[0.045em] text-[rgb(255,255,255)] [text-shadow:0_0_8px_rgba(205,255,247,0.62),0_0_22px_rgba(68,231,209,0.38)]">
          Every section brings you closer to something special
        </p>
      </footer>
    </main>
  );
}
