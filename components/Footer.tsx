import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contact, site } from "@/content/profile";
import { MotionToggle } from "./Motion";

const socialLinks = [
  { href: contact.github, label: "GitHub" },
  { href: contact.linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link className="brand-mark" aria-label={`${site.name} — home`} href="/">
            {site.initials}<span>.</span>
          </Link>
          <p>Designed and developed by {site.name}.</p>
        </div>
        <div className="footer-links">
          {socialLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label} <ArrowUpRight size={14} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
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
  );
}
