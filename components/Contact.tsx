"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { contact } from "@/content/profile";

const COPIED = "Email address copied.";

export function Contact() {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus(COPIED);
    } catch {
      setStatus(`Copy the email address manually: ${contact.email}`);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const signOff = /(^|\n)\s*((best|kind|warm|with)\s+)?regards[,.!]?$/i.test(message) ? "\n" : "\n\nRegards,\n";
    // Email links expect CRLF line breaks.
    const body = `${message}${signOff}${name}`.replace(/\r?\n/g, "\r\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-top">
          <p className="eyebrow mono">05 / Contact</p>
          <span className="contact-star" aria-hidden="true">✳</span>
        </div>
        <h2 id="contact-title" data-reveal>Let’s create<br /><em>something meaningful.</em></h2>
        <div className="contact-grid">
          <div className="contact-info">
            <p>Feel free to reach out and connect with me to discuss technology, exchange ideas, or collaborate on exciting projects.</p>
            <div className="email-row">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <button type="button" onClick={copy} aria-label="Copy email address" className="copy-button">
                {status === COPIED ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
              </button>
            </div>
            <p className="copy-status" role="status">{status}</p>
            <div className="contact-links">
              <a href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={20} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
              <a href={`mailto:${contact.email}`}>Email <Mail size={19} aria-hidden="true" /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <h3>Write me a message</h3>
            <div className="form-pair">
              <label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Name" /></label>
              <label>Subject<input name="subject" required maxLength={150} placeholder="What’s on your mind?" /></label>
            </div>
            <label>Message<textarea name="message" required rows={4} maxLength={1500} placeholder="Tell me about your idea…" /></label>
            <div className="form-bottom">
              <p id="form-help">Opens a draft in your email app.</p>
              <button className="button button-dark" type="submit" aria-describedby="form-help">Compose email <ArrowUpRight size={18} aria-hidden="true" /></button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
