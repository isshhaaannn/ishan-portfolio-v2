import type { Metadata } from "next";
import { ISSUE } from "@/lib/site";
import { Ticket } from "@/components/issue/Ticket";
import { Footer } from "@/components/issue/Footer";

export const metadata: Metadata = {
  title: "Colophon",
  description: "Ishan Mitra, art director and creative designer: brand identity, social content systems, performance creative and visual storytelling for founder-led brands and media.",
  alternates: { canonical: "/about" },
  openGraph: { title: "Colophon | Ishan Mitra", url: "https://ishan.vryks.com/about" },
};

const CREDITS: [string, string][] = [
  ["Art direction & design", "Ishan Mitra"],
  ["Made for", "Steven Bartlett, Daily Mail, Metro Media House, My First Million, The Generalist, The Knowledge Project, The Hustle, Arthur Brooks, EUVC, BYL Ventures, Berribot, Kelme India, Firi"],
  ["Disciplines", "Brand identity, social content systems, carousels and thumbnails, performance creative, motion and 3D"],
  ["Reach", "40M+ views across the work in this issue"],
  ["Inks", "Fluoro Pink 806U, Fluoro Orange 805U, Federal Blue 294U"],
  ["Type", "Helvetica Neue, Apple Garamond, Advercase"],
  ["Off the clock", "Percussion, and long rides on two wheels"],
];

const CLIENTS = ["dailymail", "metromedia", "euvc", "berribot", "kelme", "firi", "journeyclub"];

export default function Colophon() {
  return (
    <main id="main-content" className="pt-14">
      <section className="px-4 sm:px-6 pt-10 pb-20 md:pb-28">
        <div className="flex justify-between label mb-10"><span>Colophon</span><span>Issue {ISSUE.number} · p. 10</span></div>
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <h1 className="md:col-span-7 text-6xl sm:text-8xl md:text-[8.5vw] font-bold tighter leading-[0.85]">
            Made by <em className="f-serif font-light text-[var(--ink-pink)]">Ishan</em> Mitra.
          </h1>
          {/* Portrait printed as a pink duotone: frame styling, not portfolio work. */}
          <div className="md:col-span-4 md:col-start-9 crops">
            <div className="ink bg-[var(--ink-pink)] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/about/ishan-cutout.webp" alt="Portrait of Ishan Mitra" className="w-full h-auto block grayscale contrast-125 mix-blend-multiply" />
            </div>
            <p className="label mt-2">Portrait · one-colour print</p>
          </div>
        </div>
        <p className="mt-14 max-w-4xl f-serif text-3xl sm:text-4xl md:text-5xl leading-[1.1]">
          I&rsquo;m an art director and creative designer. I blend brand identity, performance creative and visual storytelling into work that founders and media brands put in front of millions.
        </p>
      </section>

      <section aria-labelledby="credits-h" className="px-4 sm:px-6 py-20 border-t border-[var(--rule)]">
        <h2 id="credits-h" className="f-head text-5xl sm:text-7xl leading-none mb-10">Credits</h2>
        <dl className="border-t border-[var(--paper)]">
          {CREDITS.map(([k, v]) => (
            <div key={k} className="grid md:grid-cols-12 gap-2 md:gap-6 py-5 border-b border-[var(--rule)]">
              <dt className="md:col-span-3 label pt-1">{k}</dt>
              <dd className="md:col-span-9 text-xl sm:text-2xl tight leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
        <ul aria-label="Selected clients" className="mt-14 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-6 items-center">
          {CLIENTS.map((c) => (
            <li key={c} className="opacity-70 hover:opacity-100 transition-opacity">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/clients/${c}.webp`} alt={c} loading="lazy" className="max-h-10 w-auto mx-auto grayscale invert brightness-200" />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Book a call" className="px-4 sm:px-6 py-24 border-t border-[var(--rule)] grid md:grid-cols-12 gap-10 items-center">
        <p className="md:col-span-5 text-5xl sm:text-6xl font-bold tighter leading-[0.9]">Your brand, <em className="f-serif font-light text-[var(--ink-orange)]">next issue</em>.</p>
        <div className="md:col-span-7"><Ticket /></div>
      </section>
      <Footer />
    </main>
  );
}
