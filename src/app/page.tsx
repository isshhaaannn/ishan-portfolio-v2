import { loadIssue } from "@/lib/issue";
import { Cover } from "@/components/issue/Cover";
import { Contents } from "@/components/issue/Contents";
import { Archive } from "@/components/issue/Archive";
import { ArchiveHost } from "@/components/issue/ArchiveHost";
import { Ticket } from "@/components/issue/Ticket";
import { Footer } from "@/components/issue/Footer";
import { Band, Marquee } from "@/components/issue/Bands";

export default function Home() {
  const { features, archive } = loadIssue();
  return (
    <main id="main-content" className="relative">
      <Cover features={features} />
      <Marquee />
      <Contents features={features} />
      <Band kind="arches" />
      <Archive projects={archive} />
      <section aria-label="Book a call" className="block-ink bg-blue px-[var(--gutter)] py-[var(--sec)] grid md:grid-cols-12 gap-x-[var(--gutter)] gap-y-10 items-center">
        <div className="md:col-span-5">
          <p className="text-5xl sm:text-6xl font-bold tighter leading-[0.9]">Got a brand that needs a <em className="f-serif font-light text-[var(--ink-yellow)]">look</em>?</p>
        </div>
        <div className="md:col-span-7"><Ticket /></div>
      </section>
      <Band kind="checks" />
      <Footer />
      <ArchiveHost projects={archive} />
    </main>
  );
}
