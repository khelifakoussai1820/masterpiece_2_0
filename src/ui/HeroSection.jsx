"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { COUNTDOWN_TARGET } from "@/config/countdown";
import CountdownDisplay from "@/ui/hero/CountdownDisplay";
import HeroLoader from "@/ui/hero/HeroLoader";
import HeroReveal from "@/ui/hero/HeroReveal";

const birthday = new Date(COUNTDOWN_TARGET).getTime();

function getTimeLeft() {
  const remaining = Math.max(0, birthday - Date.now());
  return {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining / 3600000) % 24),
    minutes: Math.floor((remaining / 60000) % 60),
    seconds: Math.floor((remaining / 1000) % 60),
  };
}

export default function HeroSection({ onCountdownComplete }) {
  const [loading, setLoading] = useState(true);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [heroReady, setHeroReady] = useState(false);
  const [scene, setScene] = useState("first");
  const [messageStage, setMessageStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [countdownComplete, setCountdownComplete] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const remaining = birthday - Date.now();
      setTime(getTimeLeft());
      if (remaining <= 0) setCountdownComplete(true);
    };

    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => {
      window.clearInterval(interval);
    };
  }, [onCountdownComplete]);

  useEffect(() => {
    if (countdownComplete) onCountdownComplete?.();
  }, [countdownComplete, onCountdownComplete]);

  useEffect(() => {
    if (!heroReady || !countdownComplete) return;

    const blackoutTimer = window.setTimeout(() => {
      setScene("blackout");
    }, 1500);
    const revealTimer = window.setTimeout(() => {
      setScene("reveal");
      setMessageStage(1);
    }, 6000);
    const secondMessageTimer = window.setTimeout(
      () => setMessageStage(2),
      7750,
    );
    const scrollCueTimer = window.setTimeout(() => setMessageStage(3), 8950);

    return () => {
      window.clearTimeout(blackoutTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(secondMessageTimer);
      window.clearTimeout(scrollCueTimer);
    };
  }, [heroReady, countdownComplete]);

  useEffect(() => {
    const duration = 2000;
    let frame;
    let start;

    const advance = (now) => {
      start ??= now;
      const nextProgress = Math.min(((now - start) / duration) * 100, 100);
      setProgress(nextProgress);

      if (nextProgress < 100) {
        frame = window.requestAnimationFrame(advance);
      } else {
        setLoaderVisible(false);
        window.setTimeout(() => {
          setLoading(false);
          setHeroReady(true);
        }, 700);
      }
    };

    frame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const units = [
    [time.days, "days"],
    [time.hours, "hours"],
    [time.minutes, "mins"],
    [time.seconds, "secs"],
  ];

  return (
    <main className="relative isolate h-svh min-h-[520px] w-full overflow-hidden bg-[#1d1026] text-[#fff8f0] font-sora">
      {scene === "first" && (
        <>
          {loading && (
            <div
              className={`absolute inset-0 z-20 grid place-items-center bg-[#1d1026] px-8 text-[#fff8f0] transition-opacity duration-700 ease-in-out ${loaderVisible ? "opacity-100" : "pointer-events-none opacity-0"}`}
              role="status"
              aria-label={`Chargement ${Math.round(progress)} %`}
            >
              <div className="w-full max-w-xs text-center">
                <p className="mb-5 font-cormorant-garamond text-3xl font-semibold tracking-wide">
                  The Story will start soon
                </p>
                <div
                  className="h-1 w-full overflow-hidden rounded-full bg-white/20"
                  role="progressbar"
                  aria-label="Chargement"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <div
                    className="h-full rounded-full bg-[#ffd84a] shadow-[0_0_14px_rgba(255,216,74,0.8)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-3 text-xs tracking-[0.18em] tabular-nums text-white/75">
                  {Math.round(progress)}%
                </p>
              </div>
            </div>
          )}
          <Image
            src="/static/background_herosection1.jpeg"
            alt="A quiet figure beneath violet trees beside a reflective lake"
            fill
            priority
            sizes="100vw"
            className={`z-[-2] object-cover object-[center_51%] ${heroReady ? "animate-[image-arrive_1.8s_ease-out_both]" : "opacity-0"} motion-reduce:animate-none max-[560px]:object-[51%_center]`}
          />
          <div
            className="absolute inset-0 z-[-1] bg-black/35"
            aria-hidden="true"
          />

          <div
            className={`absolute inset-x-6 top-[clamp(30px,5.6vh,58px)] z-[1] ${heroReady ? "animate-[copy-arrive_1.5s_.2s_ease-out_both]" : "opacity-0"} text-center motion-reduce:animate-none`}
          >
            <p className="m-0 font-cormorant-garamond text-5xl font-semibold tracking-[0.035em] [text-shadow:0_0_8px_rgba(205,255,247,0.62),0_0_22px_rgba(68,231,209,0.38)]">
              The Story will start soon
            </p>
          </div>

          <div
            className="pointer-events-none absolute inset-0 grid place-items-center"
            aria-label="Birthday countdown"
          >
            <span
              className={`absolute left-[calc(50%+12px)] top-[calc(50%-22px)] size-[clamp(82px,8vw,112px)] -translate-x-1/2 -translate-y-1/2 scale-x-[-1] opacity-0 ${heroReady ? "[animation:mark-top-tr_2.65s_cubic-bezier(.2,.72,.16,1)_both]" : ""} before:absolute before:h-[25px] before:w-full before:bg-[#ffd84a] before:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] before:content-[''] after:absolute after:h-full after:w-[25px] after:bg-[#ffd84a] after:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] after:content-[''] motion-reduce:animate-none`}
              aria-hidden="true"
            />
            <span
              className={`absolute left-[calc(50%-12px)] top-[calc(50%+22px)] size-[clamp(82px,8vw,112px)] -translate-x-1/2 -translate-y-1/2 scale-y-[-1] opacity-0 ${heroReady ? "[animation:mark-bottom-bl_2.65s_cubic-bezier(.2,.72,.16,1)_both]" : ""} before:absolute before:h-[25px] before:w-full before:bg-[#ffd84a] before:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] before:content-[''] after:absolute after:h-full after:w-[25px] after:bg-[#ffd84a] after:shadow-[0_0_10px_rgba(255,216,74,0.9),0_0_24px_rgba(255,216,74,0.65)] after:content-[''] motion-reduce:animate-none`}
              aria-hidden="true"
            />
            <div
              className={`flex translate-y-[5px] items-start justify-center gap-[clamp(10px,1.7vw,23px)] rounded-xl border border-white/10 bg-slate-950/10 p-7 font-sora opacity-0 backdrop-blur-sm ${heroReady ? "[animation:countdown-arrive_1.35s_.25s_cubic-bezier(.2,.75,.2,1)_both]" : ""} [text-shadow:0_2px_24px_rgba(9,17,20,.64)] motion-reduce:animate-none max-[560px]:gap-1.5 max-[560px]:px-[7px] max-[560px]:py-3`}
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

          <footer
            className={`absolute inset-x-6 bottom-[clamp(32px,6vh,64px)] z-[1] ${heroReady ? "animate-[copy-arrive_1.5s_.35s_ease-out_both]" : "opacity-0"} text-center motion-reduce:animate-none`}
          >
            <p className="m-0 font-cormorant-garamond text-3xl font-semibold tracking-[0.045em] text-[rgb(255,255,255)] [text-shadow:0_0_8px_rgba(205,255,247,0.62),0_0_22px_rgba(68,231,209,0.38)]">
              Every section brings you closer to something special
            </p>
          </footer>
        </>
      )}

      {scene === "blackout" && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-black px-8 text-center animate-[scene-in_.8s_ease-out_both]">
          <p
            className="max-w-4xl font-cormorant-garamond text-[clamp(2rem,5.2vw,4.6rem)] font-medium leading-[1.16] tracking-[0.015em] text-white [text-shadow:0_0_8px_rgba(255,255,255,0.48),0_0_25px_rgba(156,38,140,0.45)]"
            aria-label="You have been waiting for long time, and now the wait is over"
          >
            <span className="sr-only">
              You&apos;ve been waiting for long time, and now the wait is over
            </span>
            <span aria-hidden="true">
              {"You have been waiting for long time, and now the wait is over"
                .split("")
                .map((letter, index) => (
                  <span
                    className="inline-block animate-[blackout-letter-in_.45s_cubic-bezier(.2,.7,.2,1)_both]"
                    key={`${letter}-${index}`}
                    style={{ animationDelay: `${index * 0.045}s` }}
                  >
                    {letter === " " ? "\u00a0" : letter}
                  </span>
                ))}
            </span>
          </p>
        </div>
      )}

      {scene === "reveal" && (
        <div className="absolute inset-0 z-30 overflow-hidden bg-[radial-gradient(ellipse_at_50%_43%,#9C268C_0%,#9C268C_38%,#E10949_100%)] text-white animate-[scene-in_1.1s_ease-out_both]">
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,transparent_22%,#9C268C_92%)]"
            aria-hidden="true"
          />
          <div className="absolute inset-x-[12%] top-[39%] z-[1] flex -translate-y-1/2 flex-col items-center text-center">
            <h1
              className={`m-0 max-w-[88vw] font-cormorant-garamond text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-none tracking-[0.075em] text-[#EED417] [text-shadow:0_2px_22px_rgba(156,38,140,0.35)] transition-all duration-[1400ms] ease-[cubic-bezier(.2,.72,.2,1)] ${messageStage >= 2 ? "-translate-y-[clamp(70px,13vh,150px)] scale-[.72]" : "translate-y-0 scale-100"}`}
            >
              ONE DAY FOR ETERNITY
            </h1>
            <p
              className={`absolute top-[clamp(88px,14vh,164px)] m-0 max-w-3xl font-cormorant-garamond text-[clamp(1.45rem,3.4vw,3.15rem)] font-medium leading-[1.2] tracking-[0.01em] text-white transition-all duration-1000 ease-out ${messageStage >= 2 ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
            >
              A day beyond compare,
              <br />
              a gift made with care,
              <br />
              for someone truly rare.
            </p>
          </div>

          <div
            className={`absolute bottom-[clamp(20px,4vh,48px)] left-1/2 z-[2] -translate-x-1/2 transition-all duration-700 ${messageStage >= 3 ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
          >
            <div
              className="grid size-14 place-items-center rounded-full border border-white/75 text-white animate-[scroll-bob_1.8s_ease-in-out_infinite]"
              aria-label="Continue scrolling"
            >
              <span className="-mt-1 text-2xl font-light" aria-hidden="true">
                ⌄
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
