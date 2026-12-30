"use client";

import Link from "next/link";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/content/profile";

const shapes = ["Orbit", "Bloom", "Sphere"];

export function Hero() {
  const [shape, setShape] = useState(0);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--rx", `${-y * 22}deg`);
    el.style.setProperty("--ry", `${x * 26}deg`);
  }

  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-topline mono">
        <span><span className="status-dot" /> Software engineer</span>
        <span><MapPin size={14} aria-hidden="true" /> {site.location}</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-intro">Hello, I’m</p>
          <h1 id="hero-title">
            <span>Bisma</span>
            <span className="hero-last">Javed<span className="lime">.</span></span>
          </h1>
          <p className="hero-description">
            I turn ideas into reality through code. Building web technologies and digital products with a passion for making things <em>meaningful.</em>
          </p>
          <div className="hero-actions">
            <Link href="/#projects" className="button button-primary">Explore my work <ArrowUpRight size={19} aria-hidden="true" /></Link>
            <Link href="/#contact" className="button button-ghost">Get in touch <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
        </div>
        <div
          className={`hero-art shape-${shape}`}
          onPointerMove={move}
          onPointerLeave={(e) => {
            e.currentTarget.style.setProperty("--rx", "0deg");
            e.currentTarget.style.setProperty("--ry", "0deg");
          }}
        >
          <div className="art-grid" aria-hidden="true" />
          <div className="art-corner top-left mono" aria-hidden="true">IDEAS → CODE</div>
          <div className="art-corner bottom-right mono" aria-hidden="true">BJ / {shapes[shape].toUpperCase()}</div>
          <div className="sculpture-tilt" aria-hidden="true">
            <div className="core" />
            <div className="sculpture">
              {Array.from({ length: 9 }, (_, i) => (
                <div className="ring" key={i} style={{ "--i": i } as CSSProperties} />
              ))}
            </div>
          </div>
          <span className="art-star star-one" aria-hidden="true">✳</span>
          <span className="art-star star-two" aria-hidden="true">✦</span>
          <div className="art-badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="circle-text" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text><textPath href="#circle-text" textLength="270" lengthAdjust="spacing">REACT · NEXT.JS · NODE.JS ·</textPath></text>
            </svg>
            <span>✳</span>
          </div>
          <button type="button" className="art-control" onClick={() => setShape((value) => (value + 1) % shapes.length)}>
            <span aria-hidden="true">↻</span> Change shape
            <span className="sr-only" aria-live="polite">, current shape {shapes[shape]}</span>
          </button>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-roles mono"><span>Software Engineer</span><i /><span>MERN Stack Developer</span><i /><span>Open Source Contributor</span></div>
        <Link href="/#projects" className="scroll-link mono">Scroll to explore <ArrowDown size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
