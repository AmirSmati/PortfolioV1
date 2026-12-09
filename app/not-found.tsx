import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-[1440px] flex-col items-start justify-center px-5 md:px-10">
      <p className="font-mono text-xs text-accent">404 — ERROR</p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-6xl">
        This page drifted out of context.
      </h1>
      <p className="mt-4 max-w-md text-muted">
        Either the link is stale or the compaction pipeline dropped it. Either way, it was not critical.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
      >
        <ArrowLeft className="h-4 w-4" /> Back to the index
      </Link>
    </section>
  );
}
