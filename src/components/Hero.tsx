import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Expand, Mail, ShieldCheck } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon, TelegramIcon } from './SocialIcons';
import { HERO_SLIDES, PROFILE } from '../data/profile';
import { useLightbox } from '../context/LightboxContext';

export function Hero() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const { openLightbox } = useLightbox();
  const activeSlide = HERO_SLIDES[activeSlideIndex];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      {/* Subtle blueprint grid and restrained radial depth */}
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[110px] dark:bg-sky-400/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Editorial Introduction */}
          <div className="lg:col-span-6">
            {/* Compact Identity Bar with Real Engineer Portrait Avatar */}
            <div className="animate-hero-in flex items-center gap-3.5">
              <img
                src={PROFILE.avatarImage}
                alt={PROFILE.portraitAlt}
                width={48}
                height={48}
                className="h-12 w-12 shrink-0 rounded-full border-2 border-sky-400/50 object-cover shadow-md"
              />
              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent)]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{PROFILE.university}</span>
                <span className="hidden opacity-50 sm:inline" aria-hidden="true">·</span>
                <span className="rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-semibold sm:bg-transparent sm:p-0 sm:text-xs sm:font-medium">
                  {PROFILE.company}
                </span>
              </div>
            </div>

            <h1
              id="hero-heading"
              className="animate-hero-in animate-hero-delay-1 font-display mt-6 text-4xl font-bold leading-[1.06] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]"
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="animate-hero-in animate-hero-delay-2 font-mono-tech mt-4 text-sm font-medium text-[var(--accent)] sm:text-[15px]">
              {PROFILE.heroSubheading}
            </p>

            <p className="animate-hero-in animate-hero-delay-2 mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Primary Actions */}
            <div className="animate-hero-in animate-hero-delay-3 mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-sky-400"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Explore Projects
              </button>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-accent)] hover:bg-[var(--bg-surface-elevated)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub Profile
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-transparent px-4 py-3 text-sm font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </button>
            </div>

            {/* Verified Engineering Strip + Direct Social Links */}
            <div className="animate-hero-in animate-hero-delay-3 mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                {PROFILE.engineeringMotto}
              </span>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Telegram @ravonek"
                  title="Telegram (@ravonek)"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
                >
                  <TelegramIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label={`Email ${PROFILE.email}`}
                  title={PROFILE.email}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Authentic Robotics Visual Showcase Stage */}
          <div className="animate-hero-in animate-hero-delay-2 lg:col-span-6">
            <div className="surface-card overflow-hidden rounded-2xl">
              {/* Top telemetry bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-4 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono-tech shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                    SYS // {activeSlide.index}
                  </span>
                  <span className="truncate text-xs font-medium text-[var(--text-secondary)]">
                    {activeSlide.label}
                  </span>
                </div>
                <span className="font-mono-tech shrink-0 rounded-md border border-[var(--border-accent)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--accent)]">
                  {activeSlide.mediaTag}
                </span>
              </div>

              {/* Main genuine image frame */}
              <div className="group relative aspect-[16/10] w-full overflow-hidden bg-slate-950">
                <img
                  src={activeSlide.image}
                  alt={activeSlide.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"
                  aria-hidden="true"
                />

                {/* Zoom button */}
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(
                      HERO_SLIDES.map((s) => ({
                        src: s.image,
                        alt: s.alt,
                        caption: s.caption,
                        tag: s.mediaTag,
                      })),
                      activeSlideIndex
                    )
                  }
                  aria-label={`Inspect ${activeSlide.label} full screen`}
                  className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-500/40 bg-slate-950/75 text-slate-100 backdrop-blur-sm transition hover:border-sky-400 hover:text-sky-300"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {/* Caption & Direct Project Link */}
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <p className="max-w-md text-xs leading-relaxed text-slate-200 sm:text-[13px]">
                    {activeSlide.caption}
                  </p>
                  <Link
                    to={`/projects/${activeSlide.projectSlug}`}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-sky-400/50 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-sky-300 backdrop-blur-sm transition hover:bg-sky-500 hover:text-slate-950"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Telemetry specs strip */}
              <div className="grid grid-cols-3 divide-x divide-[var(--border-subtle)] border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                {activeSlide.telemetry.map((item) => (
                  <div key={item.key} className="px-3 py-2.5 sm:px-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {item.key}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-semibold text-[var(--text-primary)]">
                      {item.val}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Slide Selector */}
              <div
                role="tablist"
                aria-label="Featured robotics visual previews"
                className="grid grid-cols-2 gap-1.5 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-2 sm:grid-cols-4"
              >
                {HERO_SLIDES.map((slide, idx) => {
                  const selected = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`cursor-pointer rounded-lg px-2.5 py-2 text-left transition ${
                        selected
                          ? 'border border-[var(--border-accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                          : 'border border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-surface)]/60 hover:text-[var(--text-secondary)]'
                      }`}
                    >
                      <div className="font-mono-tech text-[10px] font-semibold text-[var(--accent)]">
                        {slide.index}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] font-medium">
                        {slide.shortTab}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
