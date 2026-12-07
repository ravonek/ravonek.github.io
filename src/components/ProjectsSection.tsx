import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { ADDITIONAL_REPOS } from '../data/profile';
import type { Project, ProjectCategory } from '../types/portfolio';
import { StatusBadge } from './StatusBadge';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { useReveal } from '../hooks/useReveal';

function FeaturedLexiumCard({ project }: { project: Project }) {
  const [showMotion, setShowMotion] = useState(false);

  return (
    <article className="surface-card surface-card-interactive overflow-hidden rounded-3xl lg:col-span-2">
      <div className="grid lg:grid-cols-12">
        {/* Media Side */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-slate-950 lg:col-span-7">
          <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden lg:aspect-auto lg:min-h-[380px]">
            <img
              src={showMotion && project.cardAnimatedPreview ? project.cardAnimatedPreview : project.cardImage}
              alt={project.cardImageAlt}
              className="h-full w-full object-cover transition duration-500"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-slate-950/35"
              aria-hidden="true"
            />

            {/* Top badges */}
            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
              <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-sky-400/50 bg-slate-950/85 px-3 py-1 text-[11px] font-semibold text-sky-300 backdrop-blur-sm">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                PRIMARY FEATURED RESEARCH
              </span>
              <span className="font-mono-tech rounded-full border border-slate-500/40 bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-200 backdrop-blur-sm">
                {project.ownershipBadge}
              </span>
            </div>

            {/* Bottom toggle between still Stage 6 & Isaac Sim motion preview */}
            {project.cardAnimatedPreview && (
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] text-slate-200 backdrop-blur-sm">
                  {showMotion
                    ? 'Isaac Sim recorded motion preview (simulation only)'
                    : 'Stage 6 recorded simulation scene · 5/5 sorted'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowMotion((prev) => !prev)}
                  className="font-mono-tech cursor-pointer rounded-lg border border-sky-400/50 bg-slate-950/85 px-3 py-1.5 text-[11px] font-semibold text-sky-300 backdrop-blur-sm transition hover:bg-sky-500 hover:text-slate-950"
                >
                  {showMotion ? 'Show Stage 6 Still' : 'Preview Motion GIF'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Content Side */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge label={project.statusLabel} tone={project.statusTone} />
            </div>

            <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-[1.7rem]">
              <Link to={`/projects/${project.slug}`} className="transition hover:text-[var(--accent)]">
                {project.title}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
              {project.shortDescription}
            </p>

            {/* Quick specs grid */}
            <dl className="mt-5 grid grid-cols-2 gap-2.5">
              {project.quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2"
                >
                  <dt className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">{spec.value}</dd>
                </div>
              ))}
            </dl>

            {/* Tech badges */}
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
              {project.technologies.slice(0, 7).map((tech) => (
                <li
                  key={tech}
                  className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Read Full Case Study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.repoName} on GitHub`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
            >
              <GitHubIcon className="h-4 w-4" />
              Code
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function StandardProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-card surface-card-interactive flex flex-col overflow-hidden rounded-2xl">
      {/* Preview Media */}
      <Link
        to={`/projects/${project.slug}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-slate-950"
        aria-label={`Open ${project.title} details`}
      >
        {project.useDiagramCardCover ? (
          <div className="h-full w-full bg-[var(--bg-code)] pt-8">
            <ArchitectureDiagram id={project.architectureDiagramId} compact />
          </div>
        ) : (
          <img
            src={project.cardImage}
            alt={project.cardImageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20"
          aria-hidden="true"
        />
        <span className="font-mono-tech absolute left-3 top-3 rounded-md border border-slate-500/40 bg-slate-950/80 px-2.5 py-1 text-[10.5px] font-medium text-sky-300 backdrop-blur-sm">
          {project.cardImageTag}
        </span>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <StatusBadge label={project.statusLabel} tone={project.statusTone} />
          </div>

          <h3 className="font-display mt-3.5 text-xl font-bold tracking-tight text-[var(--text-primary)]">
            <Link to={`/projects/${project.slug}`} className="transition hover:text-[var(--accent)]">
              {project.title}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          {/* Compact specs row */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer links */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition hover:gap-2"
          >
            Project Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(selectedCategory));

  const getCategoryCount = (cat: 'All' | ProjectCategory) =>
    cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(cat)).length;

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className={`reveal border-t border-[var(--border-subtle)] py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              03 / Featured Engineering Work
            </span>
            <h2
              id="projects-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Selected Robotics &amp; AI Projects
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Real public repositories from <span className="font-mono-tech text-[var(--accent)]">github.com/ravonek</span> with full architecture breakdowns, genuine media, and explicit evidence boundaries.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Showing {filteredProjects.length} of {PROJECTS.length} featured projects</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-sky-400/60 bg-sky-500 text-slate-950 shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
                <span
                  className={`font-mono-tech ml-1.5 text-[11px] ${
                    active ? 'text-slate-900/80' : 'text-[var(--text-muted)]'
                  }`}
                >
                  ({getCategoryCount(category)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project) =>
            project.featuredHero && selectedCategory === 'All' ? (
              <FeaturedLexiumCard key={project.slug} project={project} />
            ) : (
              <StandardProjectCard key={project.slug} project={project} />
            )
          )}
        </div>

        {/* Compact Academic Coursework & Additional Public Repos Strip */}
        <div className="mt-14 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Additional Public Repositories &amp; Academic Coursework
              </h3>
            </div>
            <span className="text-xs text-[var(--text-muted)]">
              Coursework archives &amp; exploratory code (separate from flagship systems)
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ADDITIONAL_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4 transition hover:border-[var(--border-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {repo.name}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition group-hover:text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-[11px] text-[var(--text-muted)]">
                  <span className="font-mono-tech">{repo.language}</span>
                  <span>{repo.tag}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
