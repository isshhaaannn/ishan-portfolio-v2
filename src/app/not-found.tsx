import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative isolate min-h-dvh pt-14 flex flex-col items-center justify-center px-6 text-center select-none overflow-hidden">
      {/* Subtle ambient background glow */}
      <div aria-hidden="true" className="ink overprint absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vmin] h-[70vmin] rounded-full opacity-60" style={{ background: "radial-gradient(circle, var(--ink-pink), transparent 65%)" }} />

      <span className="relative label mb-4 block">
        Misprint · p. 404
      </span>

      <h1 className="relative text-[30vw] sm:text-[18rem] font-bold tighter leading-[0.8] mb-6">
        404
      </h1>

      <p className="relative max-w-md f-serif text-2xl text-[var(--paper-dim)] mb-10 leading-snug">
        Wrong turn. Happens to the best riders. The work&apos;s this way.
      </p>

      <Link
        href="/"
        className="relative ink inline-flex items-center gap-2 bg-[var(--ink-orange)] text-[var(--night)] font-bold tight px-6 py-3 text-sm group"
      >
        <span>back to the work</span>
        <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
