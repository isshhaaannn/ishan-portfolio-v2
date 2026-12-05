import { HERO, ISSUE } from "@/lib/site";
import { firstImage, type IssueProject } from "@/lib/issue";
import { Misreg } from "./Misreg";
import { CoverStack } from "./CoverStack";

/** Page 01: the magazine cover. */
export function Cover({ features }: { features: IssueProject[] }) {
  const picks = features.slice(0, 3).map((f) => ({ src: firstImage(f), name: f.website_project_name, slug: f.slug }));
  return (
    <section aria-label="Cover" className="relative isolate min-h-dvh pt-14 overflow-hidden">
      {/* Frame ink: soft fluoro geometry with grain, behind everything. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="ink overprint absolute -right-[18vw] top-[8vh] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full opacity-70"
          style={{ background: "var(--ink-pink)", maskImage: "radial-gradient(circle at 35% 40%, #000, transparent 62%)", WebkitMaskImage: "radial-gradient(circle at 35% 40%, #000, transparent 62%)" }} />
        <div className="ink overprint absolute -left-[20vw] bottom-[-25vh] w-[60vw] h-[60vw] max-w-[760px] max-h-[760px] rounded-t-full opacity-60"
          style={{ background: "var(--ink-blue)", maskImage: "linear-gradient(180deg, #000, transparent 80%)", WebkitMaskImage: "linear-gradient(180deg, #000, transparent 80%)" }} />
        <div className="ink overprint absolute right-[30vw] bottom-[6vh] w-[18vw] h-[18vw] max-w-[220px] max-h-[220px] opacity-75"
          style={{ background: "var(--ink-orange)", maskImage: "conic-gradient(from 90deg at 0 100%, #000, transparent 25%)", WebkitMaskImage: "conic-gradient(from 90deg at 0 100%, #000, transparent 25%)" }} />
      </div>

      <div className="px-4 sm:px-6 pt-5 flex justify-between label">
        <span>Vol. 01 · No. {ISSUE.number}</span>
        <span className="hidden sm:inline">{ISSUE.edition}</span>
        <span>{ISSUE.date}</span>
      </div>

      {/* Masthead */}
      <h1 className="px-3 sm:px-5 -mt-1 font-bold tighter leading-[0.78] text-[27vw] sm:text-[24vw] select-none">
        <Misreg>ishan</Misreg>
        <span className="sr-only"> Mitra, {ISSUE.role}</span>
      </h1>

      <div className="px-4 sm:px-6 mt-4 md:mt-0 grid md:grid-cols-12 gap-8 md:gap-6 pb-16">
        <div className="md:col-span-6 lg:col-span-4 flex flex-col gap-6 md:pt-6">
          <p className="label">{ISSUE.role}</p>
          <p className="text-[2.6rem] sm:text-6xl font-bold tighter leading-[0.92]">
            {HERO.line.replace(/founders\.?$/, "")}
            <em className="f-serif not-italic md:italic font-light text-[var(--ink-pink)]">founders.</em>
          </p>
          <p className="text-base text-[var(--paper-dim)] max-w-sm text-pretty">{HERO.sub}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <a href="#contents" className="text-sm font-bold tight border-b-2 border-[var(--ink-orange)] pb-0.5">Inside this issue ↓</a>
            <span className="label">Open for new projects right now</span>
          </div>
        </div>

        <CoverStack picks={picks} />

        <aside className="lg:col-span-3 lg:pt-6 hidden lg:flex flex-col gap-5">
          <p className="label">Cover lines</p>
          <p className="text-6xl lg:text-7xl font-bold tighter leading-none">40M<span className="text-[var(--ink-orange)]">+</span></p>
          <p className="f-serif text-2xl leading-tight">views made for the founders and media you follow.</p>
          <ul className="mt-2 border-t border-[var(--rule)]">
            {features.map((f, i) => (
              <li key={f.id} className="flex justify-between gap-3 py-2 border-b border-[var(--rule)] text-sm">
                <span className="tight">{f.website_project_name}</span>
                <span className="f-mono text-xs text-[var(--paper-dim)]">p.{String(i + 4).padStart(2, "0")}</span>
              </li>
            ))}
          </ul>
          {/* Colour bar, like the edge of a press sheet */}
          <div aria-hidden="true" className="flex h-3 mt-2">
            {["var(--ink-pink)", "var(--ink-orange)", "var(--ink-blue)", "var(--paper)", "#555"].map((c) => (
              <span key={c} className="ink flex-1" style={{ background: c }} />
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
