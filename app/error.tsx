"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="container projects-page not-found">
      <p className="eyebrow mono">Error</p>
      <h1>
        Something <em>went wrong.</em>
      </h1>
      <p className="page-intro">This page couldn’t be loaded. Please try again.</p>
      <button type="button" className="button button-primary" onClick={() => reset()}>
        Try again
      </button>
    </section>
  );
}
