/** Decorative ink bands between sections. */
export function Band({ kind = "arches" }: { kind?: "arches" | "checks" | "waves" }) {
  return <div aria-hidden="true" className={`ink band-${kind} w-full`} />;
}

const WORDS = ["Art direction", "Brand identity", "Carousels", "Thumbnails", "Motion", "Packaging", "Launch films", "Performance creative"];
const DOTS = ["var(--ink-pink)", "var(--ink-blue)", "var(--ink-orange)"];

/** A slow ticker of disciplines on a yellow ink band. Pauses on hover. */
export function Marquee() {
  const row = (k: string) => (
    <div key={k} className="flex items-center shrink-0" aria-hidden={k === "b"}>
      {WORDS.map((w, i) => (
        <span key={w} className="flex items-center gap-6 pr-6 text-3xl sm:text-5xl font-bold tighter uppercase whitespace-nowrap">
          {w}
          <span className="inline-block w-5 h-5 sm:w-7 sm:h-7 rounded-full" style={{ background: DOTS[i % 3] }} />
        </span>
      ))}
    </div>
  );
  return (
    <div className="marquee block-ink bg-yellow overflow-hidden py-4 sm:py-5 border-y-2 border-[var(--night)]">
      <div className="marquee-track">{row("a")}{row("b")}</div>
    </div>
  );
}

/** Tilted burst sticker. */
export function Sticker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`absolute grid place-items-center w-32 h-32 sm:w-40 sm:h-40 rotate-[-12deg] text-[var(--night)] ${className}`}>
      <svg viewBox="0 0 100 100" className="ink absolute inset-0 w-full h-full" aria-hidden="true">
        <path fill="var(--ink-yellow)" d="M50 0 58 16 75 7 75 26 94 25 85 42 100 50 85 58 94 75 75 74 75 93 58 84 50 100 42 84 25 93 25 74 6 75 15 58 0 50 15 42 6 25 25 26 25 7 42 16Z" />
      </svg>
      <span className="relative text-center text-[13px] sm:text-sm font-bold tight leading-tight px-6">{children}</span>
    </span>
  );
}
