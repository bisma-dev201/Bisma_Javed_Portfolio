import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container projects-page not-found">
      <p className="eyebrow mono">404</p>
      <h1>
        Page <em>not found.</em>
      </h1>
      <p className="page-intro">The page you’re looking for doesn’t exist.</p>
      <Link href="/" className="button button-primary">
        Return home
      </Link>
    </section>
  );
}
