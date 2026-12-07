import { useState } from 'react';
import { ExternalLink, Film, Play, AlertCircle } from 'lucide-react';

interface LazyVideoCardProps {
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  badge: string;
  sizeNote: string;
  evidenceNote?: string;
}

export function LazyVideoCard({
  title,
  description,
  videoUrl,
  posterUrl,
  badge,
  sizeNote,
  evidenceNote,
}: LazyVideoCardProps) {
  const [activated, setActivated] = useState(false);
  const [loadError, setLoadError] = useState(false);

  return (
    <article className="surface-card flex flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        {!activated ? (
          <button
            type="button"
            onClick={() => setActivated(true)}
            aria-label={`Play video: ${title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-2"
          >
            <img
              src={posterUrl}
              alt={`${title} poster thumbnail`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/20 transition group-hover:via-slate-950/25"
              aria-hidden="true"
            />
            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-sky-300 backdrop-blur-sm">
                <Film className="h-3 w-3" aria-hidden="true" />
                {badge}
              </span>
              <span className="font-mono-tech rounded-md border border-slate-600/50 bg-slate-950/75 px-2 py-1 text-[11px] text-slate-300 backdrop-blur-sm">
                {sizeNote}
              </span>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-sky-400/60 bg-slate-950/80 text-sky-300 shadow-lg backdrop-blur transition duration-200 group-hover:scale-105 group-hover:bg-sky-500 group-hover:text-slate-950">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
            </div>
            <div className="absolute bottom-3 right-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm">
              Click to stream video
            </div>
          </button>
        ) : loadError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-slate-300">
            <AlertCircle className="h-7 w-7 text-amber-400" aria-hidden="true" />
            <p className="text-sm">Inline playback could not start in this browser.</p>
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3.5 py-2 text-xs font-semibold text-sky-300 transition hover:bg-sky-500/25"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open MP4 directly on GitHub
            </a>
          </div>
        ) : (
          <video
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={posterUrl}
            className="h-full w-full bg-black object-contain"
            onError={() => setLoadError(true)}
          >
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support embedded MP4 playback.
          </video>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4 sm:p-5">
        <div>
          <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          {evidenceNote ? (
            <span className="text-xs text-[var(--text-muted)]">{evidenceNote}</span>
          ) : (
            <span className="text-xs text-[var(--text-muted)]">{sizeNote}</span>
          )}
          <a
            href={videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
          >
            Source MP4
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
