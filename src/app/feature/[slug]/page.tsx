import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadIssue, isVideo } from "@/lib/issue";
import { ISSUE } from "@/lib/site";
import { Footer } from "@/components/issue/Footer";
import { Ticket } from "@/components/issue/Ticket";
import { ContactSheet } from "@/components/issue/ContactSheet";

export function generateStaticParams() {
  return loadIssue().features.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata(props: PageProps<"/feature/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const f = loadIssue().features.find((x) => x.slug === slug);
  return f ? { title: f.website_project_name, description: f.case?.brief, alternates: { canonical: `/feature/${slug}` } } : {};
}

const BANDS = [
  "radial-gradient(120% 90% at 85% 10%, var(--ink-pink), transparent 55%), radial-gradient(90% 80% at 10% 100%, var(--ink-blue), transparent 60%)",
  "radial-gradient(110% 90% at 15% 0%, var(--ink-orange), transparent 55%), radial-gradient(90% 90% at 100% 100%, var(--ink-pink), transparent 60%)",
  "radial-gradient(120% 90% at 50% 120%, var(--ink-blue), transparent 60%), radial-gradient(70% 70% at 90% 0%, var(--ink-orange), transparent 55%)",
];

export default async function Feature(props: PageProps<"/feature/[slug]">) {
  const { slug } = await props.params;
  const { features } = loadIssue();
  const n = features.findIndex((f) => f.slug === slug);
  if (n < 0) notFound();
  const f = features[n];
  const next = features[(n + 1) % features.length];
  const c = f.case!;
  const assets = f.asset_locations;
  const page = String(n + 4).padStart(2, "0");

  return (
    <main id="main-content" className="pt-14">
      {/* Cover band: grainy fluoro ink, the work stays clear of it. */}
      <header className="ink relative overflow-hidden border-b border-[var(--rule)]" style={{ background: BANDS[n % BANDS.length] }}>
        <div className="relative px-4 sm:px-6 pt-8 pb-14 md:pb-20">
          <div className="flex justify-between label !text-[var(--paper)]/80 mb-16 md:mb-24">
            <span>Feature {String(n + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}</span>
            <span>Issue {ISSUE.number} · p. {page}</span>
          </div>
          <h1 className="text-[17vw] md:text-[12vw] font-bold tighter leading-[0.8] text-balance">{f.website_project_name}</h1>
          <p className="mt-8 f-serif text-2xl sm:text-4xl leading-tight max-w-3xl">{c.brief}</p>
        </div>
      </header>

      <div className="px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-12 gap-10">
        <aside className="md:col-span-3 flex flex-col gap-6 md:sticky md:top-20 self-start">
          {c.result && (
            <div>
              <p className="label mb-2">The result</p>
              <p className="text-4xl font-bold tighter leading-none text-[var(--ink-orange)]">{c.result.replace(/\.$/, "")}</p>
            </div>
          )}
          <div>
            <p className="label mb-2">In this feature</p>
            <p className="tight">{assets.length} pieces · {f.buyer === "Selected" ? "Selected work" : f.buyer}</p>
          </div>
          <Link href="/#contents" className="label hover:text-[var(--paper)]">← Contents</Link>
        </aside>

        <div className="md:col-span-9 flex flex-col gap-14">
          {c.thinking && (
            <section>
              <p className="label mb-4">The thinking</p>
              <p className="text-2xl md:text-4xl tight leading-[1.1] first-letter:[font-family:var(--f-serif)] first-letter:text-7xl first-letter:float-left first-letter:mr-3 first-letter:leading-[0.8] first-letter:text-[var(--ink-pink)]">{c.thinking}</p>
            </section>
          )}
          {c.idea && (
            <section>
              <p className="label mb-4">The idea</p>
              <blockquote className="f-serif text-3xl md:text-5xl leading-[1.08] border-l-4 border-[var(--ink-pink)] pl-6">{c.idea}</blockquote>
            </section>
          )}

          {/* The work, true size and colour. Alternate full and paired spreads. */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            {assets.map((src, i) => {
              const wide = i % 5 === 0 || isVideo(src);
              return (
                <figure key={src} id={`fig-${i + 1}`} className={`scroll-mt-20 ${wide ? "col-span-2" : "col-span-2 sm:col-span-1"} self-start`}>
                  <div className="bg-[var(--mat)] p-2 sm:p-3">
                    {isVideo(src) ? (
                      <video src={encodeURI(src)} controls playsInline preload="metadata" className="w-full h-auto block bg-black" />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={encodeURI(src)} alt={`${f.website_project_name}, figure ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} decoding="async" className={`h-auto block mx-auto ${wide ? "max-h-[88vh] w-auto max-w-full" : "w-full"}`} />
                    )}
                  </div>
                  <figcaption className="label mt-2 flex justify-between"><span>Fig. {String(i + 1).padStart(2, "0")}</span><span>{f.website_project_name}</span></figcaption>
                </figure>
              );
            })}
          </div>

          <ContactSheet srcs={assets} name={f.website_project_name} />
        </div>
      </div>

      <section className="px-4 sm:px-6 py-20 border-t border-[var(--rule)] grid md:grid-cols-12 gap-10 items-end">
        <Link href={`/feature/${next.slug}`} data-cursor="next" className="md:col-span-6 group">
          <span className="label block mb-3">Next feature · p. {String(((n + 1) % features.length) + 4).padStart(2, "0")}</span>
          <span className="text-5xl sm:text-7xl font-bold tighter leading-[0.9] group-hover:text-[var(--ink-pink)] transition-colors">{next.website_project_name} →</span>
        </Link>
        <div className="md:col-span-6"><Ticket /></div>
      </section>
      <Footer />
    </main>
  );
}
