import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amir Smati — AI Engineer · Researcher · Builder",
    template: "%s — Amir Smati",
  },
  description:
    "Portfolio of Amir Smati — AI engineer and M.Sc. Artificial Intelligence Engineering student at the University of Passau. Agent harnesses, context-management research, multi-agent simulations and local LLM infrastructure.",
  keywords: [
    "Amir Smati",
    "AI Engineer",
    "LLM agents",
    "context engineering",
    "multi-agent systems",
    "University of Passau",
    "MCP",
    "Strands Decider",
    "LLMLingua",
    "anomaly detection",
  ],
  authors: [{ name: "Amir Smati", url: site.github }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Amir Smati — AI Engineer",
    title: "Amir Smati — AI Engineer · Researcher · Builder",
    description:
      "Engineering systems that think, learn and act. Agent harnesses, context-management research, multi-agent simulations, local LLM infrastructure.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#090B0E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-ink font-sans text-text antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-accent focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-text"
        >
          Skip to content
        </a>
        <div aria-hidden className="column-rules pointer-events-none fixed inset-0 z-0" />
        <SiteHeader />
        <main id="main" className="relative z-10">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
