"use client";

import dynamic from "next/dynamic";
import { COUNTDOWN_TARGET } from "@/config/countdown";

const Countdown = dynamic(() => import("react-countdown"), { ssr: false });

const targetDate = new Date(COUNTDOWN_TARGET);

function HeroCountdown() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center">
      <Countdown
        date={targetDate}
        renderer={({ days, hours, minutes, seconds, completed }) => {
          if (completed) {
            return <p className="text-3xl font-bold text-white">Terminé</p>;
          }

          const units = [
            [days, "Jours"],
            [hours, "Heures"],
            [minutes, "Minutes"],
            [seconds, "Secondes"],
          ];

          return (
            <div className="flex flex-wrap justify-center gap-3 px-4 text-center">
              {units.map(([value, label]) => (
                <div
                  key={label}
                  className="min-w-20 rounded-lg bg-black/60 px-4 py-3 text-white shadow-lg backdrop-blur-sm"
                >
                  <span className="block text-3xl font-bold tabular-nums">
                    {value}
                  </span>
                  <span className="text-sm">{label}</span>
                </div>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}

export default HeroCountdown;
