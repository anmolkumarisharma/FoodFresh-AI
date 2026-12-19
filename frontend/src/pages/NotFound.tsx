import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section data-testid="not-found-page" className="flex min-h-[80svh] items-center bg-ivory pt-[72px]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl text-forest">This page has gone stale.</h1>
        <Link to="/" data-testid="not-found-home-link" className="btn-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}
