export default function HeroReveal({ scene, messageStage }) {
  if (scene === "blackout") {
    return (
      <div className="absolute inset-0 z-30 grid place-items-center bg-black px-8 text-center animate-[scene-in_.8s_ease-out_both]">
        <p className="max-w-3xl font-cormorant-garamond text-[clamp(2rem,5.2vw,4.6rem)] font-medium leading-[1.16] tracking-[0.015em] text-white [text-shadow:0_0_8px_rgba(255,255,255,0.48),0_0_25px_rgba(156,38,140,0.45)]">
          You have been waiting for long time, and now the wait is over
        </p>
      </div>
    );
  }

  if (scene !== "reveal") return null;

  return (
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
          <br />a gift made with care,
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
  );
}
