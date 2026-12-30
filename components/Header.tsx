"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/content/profile";
import { pad } from "@/lib/format";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
];

const mobileLinks = [...links, { href: "/#contact", label: "Contact" }];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const media = window.matchMedia("(min-width: 801px)");
    const onResize = () => { if (media.matches) setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    media.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      media.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <header className="header" ref={header}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
          <span className="brand-mark">{site.initials}<span>.</span></span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} aria-current={link.href === "/projects" && pathname.startsWith("/projects") ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>
          Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          ref={button}
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {mobileLinks.map((link, i) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            <span className="mono">{pad(i + 1)}</span>{link.label}<ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </nav>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  );
}
