import Link from "next/link";
import { ISSUE } from "@/lib/site";

const SOCIAL = [
  { name: "Instagram", href: "https://www.instagram.com/1shaaann.n" },
  { name: "X", href: "https://x.com/ishan575" },
  { name: "Behance", href: "https://www.behance.net/isshhaaannn" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ishan-mitra-279385272" },
];

function Target() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 text-[var(--paper-dim)]" aria-hidden="true">
      <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" />
      <path d="M12 2v20M2 12h20" stroke="currentColor" />
    </svg>
  );
}

/** The sheet's edge: colour bars, registration targets, the small print. */
export function Footer() {
  return (
    <footer className="px-4 sm:px-6 pt-16 pb-10 border-t border-[var(--rule)]">
      <div className="flex items-center gap-4 mb-12" aria-hidden="true">
        <Target />
        <div className="flex flex-1 h-4">
          {["var(--ink-pink)", "var(--ink-orange)", "var(--ink-blue)", "#ff48b080", "#ff744980", "#3255a480", "var(--paper)", "#777", "#333"].map((c, i) => (
            <span key={i} className="ink flex-1" style={{ background: c }} />
          ))}
        </div>
        <Target />
      </div>
      <div className="grid gap-10 md:grid-cols-12">
        <a href="mailto:isshhaaannn@gmail.com" className="md:col-span-6 text-3xl sm:text-5xl font-bold tighter leading-none break-all hover:text-[var(--ink-pink)] transition-colors">
          isshhaaannn@gmail.com
        </a>
        <ul className="md:col-span-3 flex flex-col gap-2">
          {SOCIAL.map((s) => (
            <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-lg tight hover:text-[var(--ink-orange)]">{s.name} ↗</a></li>
          ))}
        </ul>
        <div className="md:col-span-3 flex flex-col gap-2 label">
          <Link href="/about" className="hover:text-[var(--paper)]">Colophon</Link>
          <span>Issue {ISSUE.number} · {ISSUE.date}</span>
          <span>Printed in fluoro pink, fluoro orange and federal blue on night stock</span>
          <span>psst: keys A–L are a drum pad</span>
        </div>
      </div>
    </footer>
  );
}
