import { loadIssue } from "@/lib/issue";
import { Cover } from "@/components/issue/Cover";
import { Contents } from "@/components/issue/Contents";
import { Archive } from "@/components/issue/Archive";
import { ArchiveHost } from "@/components/issue/ArchiveHost";
import { Ticket } from "@/components/issue/Ticket";
import { Footer } from "@/components/issue/Footer";

export default function Home() {
  const { features, archive } = loadIssue();
  return (
    <main id="main-content" className="relative">
      <Cover features={features} />
      <Contents features={features} />
      <Archive projects={archive} />
      <section aria-label="Book a call" className="px-4 sm:px-6 py-24 md:py-32 border-t border-[var(--rule)] grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-5">
          <p className="label mb-4">Last page</p>
          <p className="text-5xl sm:text-6xl font-bold tighter leading-[0.9]">Got a brand that needs a <em className="f-serif font-light text-[var(--ink-orange)]">look</em>?</p>
        </div>
        <div className="md:col-span-7"><Ticket /></div>
      </section>
      <Footer />
      <ArchiveHost projects={archive} />
    </main>
  );
}
