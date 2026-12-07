import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  Expand,
  ExternalLink,
  FileCode2,
  Layers,
  ShieldAlert,
  Terminal,
  UserCheck,
  Users,
} from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { GitHubIcon } from '../components/GitHubIcon';
import { StatusBadge } from '../components/StatusBadge';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { LazyVideoCard } from '../components/LazyVideoCard';
import { useLightbox } from '../context/LightboxContext';
import { NotFoundPage } from './NotFoundPage';

const DETAIL_SECTIONS = [
  { id: 'overview', num: '01', label: 'Overview' },
  { id: 'problem', num: '02', label: 'Engineering Problem' },
  { id: 'technologies', num: '03', label: 'Technologies' },
  { id: 'architecture', num: '04', label: 'System Architecture' },
  { id: 'implementation', num: '05', label: 'Implementation' },
  { id: 'demonstration', num: '06', label: 'Demonstration' },
  { id: 'results', num: '07', label: 'Measured Results' },
  { id: 'contribution', num: '08', label: 'My Contribution' },
  { id: 'limitations', num: '09', label: 'Limitations' },
  { id: 'source', num: '10', label: 'Source Code' },
];

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;
  const { openLightbox } = useLightbox();

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Adilkhan Kaldybekov`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIdx > 0 ? PROJECTS[currentIdx - 1] : null;
  const nextProject = currentIdx >= 0 && currentIdx < PROJECTS.length - 1 ? PROJECTS[currentIdx + 1] : null;

  return (
    <main id="main-content" className="pb-20">
      {/* Header Hero Banner */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div
          className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_35%,transparent_100%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-14 sm:pt-10 lg:px-8">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to All Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <StatusBadge label={project.statusLabel} tone={project.statusTone} />
            <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--text-secondary)]">
              {project.ownershipBadge}
            </span>
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="font-mono-tech rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent)]"
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="font-display mt-4 max-w-4xl text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.subtitle}
          </p>

          {project.academicContext && (
            <p className="font-mono-tech mt-3 text-xs text-[var(--text-muted)]">
              {project.academicContext}
            </p>
          )}

          {/* Quick Spec Bar + Primary Repo Link */}
          <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:items-stretch">
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-9">
              {project.quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                >
                  <dt className="font-mono-tech text-[10.5px] uppercase tracking-wider text-[var(--text-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="font-display mt-1 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-stretch lg:col-span-3">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <GitHubIcon className="h-4 w-4" />
                Inspect GitHub Repo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Desktop TOC */}
      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Sticky Outline Sidebar */}
          <aside className="hidden min-w-0 lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono-tech px-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Case Study Sections
              </div>
              <nav aria-label="Project sections" className="mt-3 space-y-1">
                {DETAIL_SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent)]"
                  >
                    <span className="font-mono-tech text-[10.5px] text-[var(--text-muted)]">
                      {sec.num}
                    </span>
                    <span>{sec.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tech inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-accent)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">ravonek/{project.repoName}</span>
                </a>
              </div>
            </div>
          </aside>

          {/* 10 Structured Engineering Sections */}
          <div className="min-w-0 space-y-14 lg:col-span-9">
            {/* 1. Project Overview */}
            <section id="overview" aria-labelledby="sec-overview" className="scroll-mt-24">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                01 / Project Overview
              </span>
              <h2 id="sec-overview" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.overview.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* 2. Engineering Problem */}
            <section
              id="problem"
              aria-labelledby="sec-problem"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                02 / Engineering Problem
              </span>
              <h2 id="sec-problem" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Problem Statement &amp; Constraints
              </h2>
              <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.engineeringProblem.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>

            {/* 3. Technologies Used */}
            <section
              id="technologies"
              aria-labelledby="sec-technologies"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                03 / Technologies Used
              </span>
              <h2 id="sec-technologies" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Hardware, Middleware &amp; Software Stack
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.techGroups.map((tg) => (
                  <div
                    key={tg.group}
                    className="surface-card rounded-2xl p-5"
                  >
                    <h3 className="font-display flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                      <Cpu className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                      {tg.group}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {tg.items.map((item) => (
                        <li
                          key={item}
                          className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. System Architecture */}
            <section
              id="architecture"
              aria-labelledby="sec-architecture"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                04 / System Architecture
              </span>
              <h2 id="sec-architecture" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Data Flow &amp; Subsystem Boundaries
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.architectureSummary}
              </p>

              <div className="mt-6">
                <ArchitectureDiagram id={project.architectureDiagramId} />
              </div>

              {project.architectureInterfaces && project.architectureInterfaces.length > 0 && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]">
                        <tr>
                          <th className="font-mono-tech px-4 py-3 text-xs font-semibold text-[var(--text-muted)]">
                            Interface / Module
                          </th>
                          <th className="font-mono-tech px-4 py-3 text-xs font-semibold text-[var(--text-muted)]">
                            Layer
                          </th>
                          <th className="font-mono-tech px-4 py-3 text-xs font-semibold text-[var(--text-muted)]">
                            Role
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {project.architectureInterfaces.map((iface) => (
                          <tr key={iface.name}>
                            <td className="font-mono-tech px-4 py-3 text-xs font-medium text-[var(--accent)]">
                              {iface.name}
                            </td>
                            <td className="px-4 py-3 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap">
                              {iface.type}
                            </td>
                            <td className="px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                              {iface.role}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>

            {/* 5. Implementation */}
            <section
              id="implementation"
              aria-labelledby="sec-implementation"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                05 / Implementation
              </span>
              <h2 id="sec-implementation" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Engineering Breakdown &amp; Stage Separation
              </h2>
              <div className="mt-5 space-y-4">
                {project.implementationStages.map((stage) => (
                  <div key={stage.title} className="surface-card rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
                        <Layers className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        {stage.title}
                      </h3>
                      <StatusBadge label={stage.status} tone={stage.tone} />
                    </div>
                    <ul className="mt-3.5 space-y-2">
                      {stage.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Demonstration */}
            <section
              id="demonstration"
              aria-labelledby="sec-demonstration"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                06 / Demonstration
              </span>
              <h2 id="sec-demonstration" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Repository Media, Screenshots &amp; Videos
              </h2>

              {/* Videos */}
              {project.videos && project.videos.length > 0 && (
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {project.videos.map((vid) => (
                    <LazyVideoCard
                      key={vid.title}
                      title={vid.title}
                      description={vid.description}
                      videoUrl={vid.videoUrl}
                      posterUrl={vid.posterUrl}
                      badge={vid.badge}
                      sizeNote={vid.sizeNote}
                      evidenceNote={vid.evidenceNote}
                    />
                  ))}
                </div>
              )}

              {/* External verified demo links (e.g., Spider Robot Google Drive folder) */}
              {project.externalDemos && project.externalDemos.length > 0 && (
                <div className="mt-5 space-y-3">
                  {project.externalDemos.map((demo) => (
                    <a
                      key={demo.url}
                      href={demo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-card surface-card-interactive flex flex-col justify-between gap-3 rounded-2xl p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="font-display text-base font-semibold text-[var(--text-primary)]">
                          {demo.label}
                        </div>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">{demo.note}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950">
                        Open Demo Folder
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              )}

              {/* Image Gallery */}
              {project.gallery.length > 0 ? (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((img, idx) => (
                    <figure
                      key={img.src}
                      className="surface-card group overflow-hidden rounded-2xl"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          openLightbox(
                            project.gallery.map((g) => ({
                              src: g.src,
                              alt: g.alt,
                              caption: g.caption,
                              tag: g.tag,
                            })),
                            idx
                          )
                        }
                        aria-label={`Inspect image: ${img.alt}`}
                        className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-950 text-left"
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${
                            img.tag === 'Evaluation' || img.tag === 'Architecture'
                              ? 'object-contain bg-slate-950 p-2'
                              : 'object-cover'
                          }`}
                        />
                        <span className="font-mono-tech absolute left-3 top-3 rounded-md border border-slate-500/40 bg-slate-950/80 px-2.5 py-0.5 text-[10.5px] font-medium text-sky-300 backdrop-blur-sm">
                          {img.tag}
                        </span>
                        <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-500/40 bg-slate-950/75 text-slate-100 backdrop-blur-sm transition group-hover:border-sky-400 group-hover:text-sky-300">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                      <figcaption className="p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {img.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Hardware photos and live device recordings are not yet published for this project because physical Raspberry Pi 5 acceptance tests remain pending. Upstream third-party character assets in the repository are intentionally excluded from public display in accordance with <span className="font-mono-tech text-[var(--accent)]">THIRD_PARTY.md</span>.
                </div>
              )}
            </section>

            {/* 7. Measured Results */}
            <section
              id="results"
              aria-labelledby="sec-results"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                07 / Measured Results &amp; Evidence Boundaries
              </span>
              <h2 id="sec-results" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Verified Outcomes
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {project.resultsSummary}
              </p>

              {/* Metrics Grid */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="surface-card rounded-2xl p-5">
                    <div className="font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      {metric.label}
                    </div>
                    <div className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                      {metric.value}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {metric.scope}
                    </p>
                  </div>
                ))}
              </div>

              {/* Optional Controlled Experiment Table (e.g. Traffic Sign Detection) */}
              {project.comparisonTable && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 font-display text-sm font-semibold text-[var(--text-primary)]">
                    {project.comparisonTable.title}
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/60">
                        <tr>
                          {project.comparisonTable.headers.map((header) => (
                            <th
                              key={header}
                              className="font-mono-tech px-4 py-2.5 text-xs font-semibold text-[var(--text-muted)]"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--border-subtle)]">
                        {project.comparisonTable.rows.map((row) => (
                          <tr key={row.metric}>
                            <td className="px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)]">
                              {row.metric}
                            </td>
                            <td className="font-mono-tech px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                              {row.baseline}
                            </td>
                            <td className="font-mono-tech px-4 py-2.5 text-xs font-semibold text-[var(--accent)]">
                              {row.experiment}
                            </td>
                            <td className="font-mono-tech px-4 py-2.5 text-xs text-[var(--text-muted)]">
                              {row.note ?? '—'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Evidence Boundary Callout */}
              <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/8 p-4 sm:p-5">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-500 dark:text-amber-300" aria-hidden="true" />
                <div>
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Evidence Scope &amp; Integrity Note
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {project.evidenceBoundaryNote}
                  </p>
                </div>
              </div>
            </section>

            {/* 8. My Contribution */}
            <section
              id="contribution"
              aria-labelledby="sec-contribution"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                08 / My Contribution
              </span>
              <h2 id="sec-contribution" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Role &amp; Attribution
              </h2>

              <div className="surface-card mt-5 rounded-2xl p-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                    {project.contributionType === 'Individual Project' ? (
                      <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {project.contributionType}
                  </span>
                  {project.supervisor && (
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                      Advisor / Supervisor: {project.supervisor}
                    </span>
                  )}
                </div>

                {project.teamMembers && project.teamMembers.length > 0 && (
                  <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">Project Team: </span>
                    {project.teamMembers.join(' · ')}
                  </div>
                )}

                <ul className="mt-4 space-y-2.5">
                  {project.myContribution.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 9. Current Limitations */}
            <section
              id="limitations"
              aria-labelledby="sec-limitations"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                09 / Current Limitations
              </span>
              <h2 id="sec-limitations" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Known Gaps &amp; Next Validation Gates
              </h2>
              <ul className="mt-5 space-y-3">
                {project.limitations.map((lim, idx) => (
                  <li
                    key={idx}
                    className="surface-card flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-300"
                      aria-hidden="true"
                    />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 10. GitHub Source Code */}
            <section
              id="source"
              aria-labelledby="sec-source"
              className="scroll-mt-24 border-t border-[var(--border-subtle)] pt-10"
            >
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                10 / GitHub Source Code
              </span>
              <h2 id="sec-source" className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
                Repository Map &amp; Quick Start
              </h2>

              {/* Key Files */}
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.keyFiles.map((file) => {
                  const isDir = file.path.endsWith('/');
                  const cleanPath = file.path.replace(/\/$/, '');
                  const githubTarget = `${project.repoUrl}/${isDir ? 'tree' : 'blob'}/${project.defaultBranch}/${cleanPath}`;
                  return (
                    <a
                      key={file.path}
                      href={githubTarget}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-card group flex items-start gap-3 rounded-xl p-4 transition hover:border-[var(--border-accent)]"
                    >
                      <FileCode2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="font-mono-tech truncate text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {file.path}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {file.purpose}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Quick Start Block */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-code)]">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
                  <span className="font-mono-tech inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                    <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                    Quick Start Commands
                  </span>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tech inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Open on GitHub
                  </a>
                </div>
                <pre className="font-mono-tech overflow-x-auto p-4 text-xs leading-6 text-[var(--text-secondary)]">
                  <code>{project.quickStartCommands.join('\n')}</code>
                </pre>
              </div>
            </section>

            {/* Previous / Next Project Navigation */}
            <nav
              aria-label="Adjacent projects"
              className="grid gap-4 border-t border-[var(--border-subtle)] pt-10 sm:grid-cols-2"
            >
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-5"
                >
                  <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous Project
                  </span>
                  <span className="font-display mt-2 text-base font-bold text-[var(--text-primary)]">
                    {prevProject.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextProject && (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="surface-card surface-card-interactive flex flex-col justify-between rounded-2xl p-5 sm:text-right"
                >
                  <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] sm:justify-end">
                    Next Project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display mt-2 text-base font-bold text-[var(--text-primary)]">
                    {nextProject.title}
                  </span>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </div>
    </main>
  );
}
