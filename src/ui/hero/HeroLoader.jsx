export default function HeroLoader({ visible, progress }) {
  if (!visible) return null;

  const percent = Math.round(progress);

  return (
    <div
      className={`absolute inset-0 z-20 grid place-items-center bg-[#1d1026] px-8 text-[#fff8f0] transition-opacity duration-700 ease-in-out ${progress < 100 ? "opacity-100" : "pointer-events-none opacity-0"}`}
      role="status"
      aria-label={`Chargement ${percent} %`}
    >
      <div className="w-full max-w-xs text-center">
        <p className="mb-5 font-cormorant-garamond text-3xl font-semibold tracking-wide">
          The Story will start soon
        </p>
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/20" role="progressbar" aria-label="Chargement" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
          <div className="h-full rounded-full bg-[#ffd84a] shadow-[0_0_14px_rgba(255,216,74,0.8)]" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-3 text-xs tracking-[0.18em] tabular-nums text-white/75">{percent}%</p>
      </div>
    </div>
  );
}
