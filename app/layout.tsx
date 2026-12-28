import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Motion, MotionToggle } from "@/components/Motion";
import { contact } from "@/lib/projects";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bisma Javed — Software Developer",
    template: "%s | Bisma Javed",
  },
  description:
    "Bisma Javed is a software developer from Lahore, Pakistan, building web technologies and digital products with React.js, Next.js, and Node.js.",
  authors: [{ name: "Bisma Javed" }],
  openGraph: {
    title: "Bisma Javed",
    images: [{ url: "/og.jpg", type: "image/jpeg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#11130f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="footer">
          <div className="container footer-inner">
            <div>
              <Link className="brand-mark" aria-label="Bisma Javed — home" href="/">
                bj<span>.</span>
              </Link>
              <p>Designed and developed by Bisma Javed.</p>
            </div>
            <div className="footer-links">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={`mailto:${contact.email}`}>Email</a>
            </div>
            <div className="footer-end">
              <MotionToggle />
              <a href="#main" className="back-top" aria-label="Back to top">
                <ArrowUp size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
