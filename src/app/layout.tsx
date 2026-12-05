import type { Metadata } from "next";
import "./globals.css";
import { Masthead } from "@/components/issue/Masthead";
import { PlateLoader } from "@/components/issue/PlateLoader";
import { InkStamps } from "@/components/issue/InkStamps";
import { InkCursor } from "@/components/issue/InkCursor";
import { HEADING_FONT } from "@/lib/site";
import { Inter_Tight, Cormorant_Garamond, IBM_Plex_Mono } from "next/font/google";
import { cn } from "@/lib/utils";
import fs from "fs";
import path from "path";
import { BriefBuilder } from "@/components/BriefBuilder";
import { Freebie } from "@/components/Freebie";
import { curate } from "@/lib/curation";

// Free stand-ins, used only where Helvetica Neue / Apple Garamond aren't installed.
const tight = Inter_Tight({ subsets: ["latin"], variable: "--font-tight", display: "swap" });
const garamond = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--font-garamond", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono-issue", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ishan.vryks.com"),
  title: {
    default: "Ishan Mitra | Art Director & Creative Designer",
    template: "%s | Ishan Mitra",
  },
  description:
    "Art director and creative designer behind 40M+ views for founder-led brands and media: brand identity, social content systems, performance creative and 3D visual storytelling.",
  keywords: [
    "Ishan Mitra",
    "Art Director",
    "Creative Designer",
    "Brand Identity",
    "3D Spatial UI",
    "Performance Creative",
    "Art Direction",
    "Graphic Design Portfolio",
  ],
  authors: [{ name: "Ishan Mitra", url: "https://ishan.vryks.com" }],
  creator: "Ishan Mitra",
  publisher: "Ishan Mitra",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ishan Mitra | Art Director & Creative Designer",
    description:
      "Art director and creative designer behind 40M+ views for founder-led brands and media: brand identity, social content systems, performance creative and 3D visual storytelling.",
    url: "https://ishan.vryks.com",
    siteName: "Ishan Mitra Portfolio",
    images: [
      {
        url: "/about/hero-bg.png",
        width: 1200,
        height: 630,
        alt: "Ishan Mitra Portfolio Hero Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishan Mitra | Art Director & Creative Designer",
    description:
      "Art director and creative designer behind 40M+ views for founder-led brands and media: brand identity, social content systems, performance creative and 3D visual storytelling.",
    images: ["/about/hero-bg.png"],
    creator: "@ishan575",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ishan.vryks.com/#person",
      name: "Ishan Mitra",
      jobTitle: "Art Director & Creative Designer",
      url: "https://ishan.vryks.com",
      image: "https://ishan.vryks.com/about/ishan-cutout.png",
      sameAs: [
        "https://x.com/ishan575?s=11",
        "https://www.instagram.com/1shaaann.n?stkn=OTNyMTRhdWVxdjRo",
        "https://www.behance.net/isshhaaannn",
        "https://www.linkedin.com/in/ishan-mitra-279385272",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://ishan.vryks.com/#website",
      url: "https://ishan.vryks.com",
      name: "Ishan Mitra Portfolio",
      description: "Graphic design, brand identity, and 3D spatial experiences.",
      publisher: {
        "@id": "https://ishan.vryks.com/#person",
      },
    },
  ],
};

function freebieImages(): string[] {
  try {
    const raw = fs.readFileSync(path.join(process.cwd(), "portfolio_db.json"), "utf-8");
    return curate(JSON.parse(raw)).freebies;
  } catch {
    return [];
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-heads={HEADING_FONT} className={cn("h-full antialiased", tight.variable, garamond.variable, mono.variable)}>
      <head>
        {/* Lets anyone preview the all-Helvetica headings with ?heads=helvetica */}
        <script dangerouslySetInnerHTML={{ __html: `try{var h=new URLSearchParams(location.search).get("heads");if(h)document.documentElement.dataset.heads=h}catch(e){}` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-full focus:font-medium focus:shadow-2xl focus:outline-none"
        >
          Skip to content
        </a>
        <PlateLoader />
        <BriefBuilder />
        <Freebie images={freebieImages()} />
        <Masthead />
        {children}
        <InkStamps />
        <InkCursor />
      </body>
    </html>
  );
}
