const isVideo = (s: string) => /\.(mp4|webm|mov)$/i.test(s);

/** Proof sheet: every frame small, with crop marks; each jumps to its figure. */
export function ContactSheet({ srcs, name }: { srcs: string[]; name: string }) {
  const stills = srcs.map((s, i) => ({ s, i })).filter((x) => !isVideo(x.s));
  if (stills.length < 4) return null;
  return (
    <section aria-label="Contact sheet" className="mt-8 md:mt-12">
      <div className="flex justify-between label mb-4"><span>Contact sheet</span><span>{name} · {stills.length} frames</span></div>
      <ol className="crops grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-2 p-3 border border-[var(--rule)]">
        {stills.map(({ s, i }) => (
          <li key={s}>
            <a href={`#fig-${i + 1}`} className="block bg-[var(--mat)] p-1 hover:outline hover:outline-2 hover:outline-[var(--ink-orange)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={encodeURI(s)} alt="" loading="lazy" className="w-full aspect-square object-contain" />
              <span className="block f-mono text-[9px] text-[var(--paper-dim)] pt-1">{String(i + 1).padStart(2, "0")}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
