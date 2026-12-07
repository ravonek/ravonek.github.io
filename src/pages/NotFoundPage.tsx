import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center"
    >
      <span className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
        ERROR 404 · ROUTE NOT FOUND
      </span>
      <h1 className="font-display mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        This coordinate is outside the workspace
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
        The requested page could not be located. Return to the main portfolio or jump straight into the featured robotics projects.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
        >
          <Compass className="h-4 w-4" aria-hidden="true" />
          Browse Projects
        </Link>
      </div>
    </main>
  );
}
