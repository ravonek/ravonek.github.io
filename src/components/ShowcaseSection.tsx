import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Expand, Film, Image as ImageIcon } from 'lucide-react';
import { ROBOTICS_SHOWCASE_ITEMS } from '../data/profile';
import { useLightbox } from '../context/LightboxContext';
import { LazyVideoCard } from './LazyVideoCard';
import { useReveal } from '../hooks/useReveal';

const SHOWCASE_GROUPS = ['All', 'Lexium Agro', 'UGV Rover', 'Quadruped Spider'] as const;
type ShowcaseGroup = (typeof SHOWCASE_GROUPS)[number];

export function ShowcaseSection() {
  const [activeGroup, setActiveGroup] = useState<ShowcaseGroup>('All');
  const { openLightbox } = useLightbox();
  const { ref, visible } = useReveal<HTMLElement>();

  const filtered =
    activeGroup === 'All'
      ? ROBOTICS_SHOWCASE_ITEMS
      : ROBOTICS_SHOWCASE_ITEMS.filter((item) => item.group === activeGroup);

  const imageItems = filtered.filter((item) => item.kind === 'image');
  const videoItems = filtered.filter((item) => item.kind === 'video');

  return (
    <section
      id="showcase"
      ref={ref}
      aria-labelledby="showcase-heading"
      className={`reveal border-t border-[var(--border-subtle)] py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              04 / Robotics Project Showcase
            </span>
            <h2
              id="showcase-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Hardware Builds, Simulation Scenes &amp; Recorded Footage
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Authentic photographs, CAD assemblies, RViz2 maps, and on-demand video clips from Lexium Agro, UGV Rover, and the 12-DOF Quadruped Spider Robot. Videos load only when played to keep browsing fast.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter robotics media by platform"
            className="flex flex-wrap gap-1.5"
          >
            {SHOWCASE_GROUPS.map((group) => {
              const selected = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveGroup(group)}
                  className={`cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-sky-400/60 bg-sky-500 text-slate-950'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Recorded Video Previews */}
        {videoItems.length > 0 && (
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Film className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>On-Demand Recorded Demos ({videoItems.length})</span>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {videoItems.map((video) => (
                <LazyVideoCard
                  key={video.id}
                  title={video.title}
                  description={video.caption}
                  videoUrl={video.src}
                  posterUrl={video.poster ?? ''}
                  badge={video.tag}
                  sizeNote={video.sizeNote ?? 'MP4 Video'}
                  evidenceNote={video.evidenceNote}
                />
              ))}
            </div>
          </div>
        )}

        {/* Photo & Simulation Gallery */}
        {imageItems.length > 0 && (
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <ImageIcon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Hardware Photography, Simulation &amp; CAD ({imageItems.length})</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {imageItems.map((item, idx) => (
                <figure
                  key={item.id}
                  className="surface-card surface-card-interactive group flex flex-col overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(
                        imageItems.map((img) => ({
                          src: img.src,
                          alt: img.title,
                          caption: `${img.projectTitle} — ${img.caption}`,
                          tag: img.tag,
                        })),
                        idx
                      )
                    }
                    aria-label={`Zoom image: ${item.title}`}
                    className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-950 text-left"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20"
                      aria-hidden="true"
                    />
                    <span className="font-mono-tech absolute left-3 top-3 rounded-md border border-slate-500/40 bg-slate-950/80 px-2.5 py-0.5 text-[10.5px] font-medium text-sky-300 backdrop-blur-sm">
                      {item.tag}
                    </span>
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-500/40 bg-slate-950/75 text-slate-100 opacity-90 backdrop-blur-sm transition group-hover:border-sky-400 group-hover:text-sky-300">
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <figcaption className="flex flex-1 flex-col justify-between gap-3 p-4">
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.caption}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5">
                      <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                        {item.group}
                      </span>
                      <Link
                        to={`/projects/${item.projectSlug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                      >
                        Case Study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
