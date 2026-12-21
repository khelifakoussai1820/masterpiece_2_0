const UNITS = [
  ["days", "days"],
  ["hours", "hours"],
  ["minutes", "mins"],
  ["seconds", "secs"],
];

export default function CountdownDisplay({ time, visible }) {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-label="Birthday countdown">
      <span className={`countdown-mark countdown-mark-top ${visible ? "[animation:mark-top-tr_2.65s_cubic-bezier(.2,.72,.16,1)_both]" : ""}`} aria-hidden="true" />
      <span className={`countdown-mark countdown-mark-bottom ${visible ? "[animation:mark-bottom-bl_2.65s_cubic-bezier(.2,.72,.16,1)_both]" : ""}`} aria-hidden="true" />
      <div className={`flex translate-y-[5px] items-start justify-center gap-[clamp(10px,1.7vw,23px)] rounded-xl border border-white/10 bg-slate-950/10 p-7 font-sora opacity-0 backdrop-blur-sm ${visible ? "[animation:countdown-arrive_1.35s_.25s_cubic-bezier(.2,.75,.2,1)_both]" : ""} [text-shadow:0_2px_24px_rgba(9,17,20,.64)] motion-reduce:animate-none max-[560px]:gap-1.5 max-[560px]:px-[7px] max-[560px]:py-3`} aria-live="off">
        {UNITS.map(([key, label], index) => (
          <div className="relative grid min-w-[clamp(68px,10vw,130px)] gap-2 text-center max-[560px]:min-w-[clamp(60px,18vw,75px)] max-[560px]:gap-[7px]" key={key}>
            <span className="text-[clamp(46px,7vw,82px)] font-medium leading-none tracking-[0.015em] text-[#d6e7e5] tabular-nums max-[560px]:text-[clamp(34px,9vw,48px)]">{String(time[key]).padStart(2, "0")}</span>
            <span className="font-sora text-[clamp(10px,1.3vw,16px)] font-normal tracking-[0.035em] text-[rgba(220,237,235,0.86)] uppercase max-[560px]:text-[8px] max-[560px]:tracking-[0.01em]">{label}</span>
            {index < UNITS.length - 1 && <span className="absolute top-0 -right-[calc(clamp(10px,1.7vw,23px)+2px)] text-[clamp(42px,6vw,70px)] leading-none font-light text-[rgba(216,239,238,0.88)] max-[560px]:-right-[7px] max-[560px]:text-[36px]" aria-hidden="true">:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
