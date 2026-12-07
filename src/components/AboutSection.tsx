import { Briefcase, Cpu, Expand, GitBranch, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_FACTS, ABOUT_PARAGRAPHS, PROFILE } from '../data/profile';
import { useLightbox } from '../context/LightboxContext';
import { useReveal } from '../hooks/useReveal';

const FACT_ICONS = [GraduationCap, Briefcase, Cpu, GitBranch];

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const { openLightbox } = useLightbox();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className={`reveal py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            01 / About Me
          </span>
          <h2
            id="about-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Connecting Physics-Based Simulation to Real Robotic Hardware
          </h2>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Narrative + 2x2 Factual Profile Cards */}
          <div className="space-y-5 lg:col-span-7">
            <p className="rounded-2xl border border-[var(--border-accent)] bg-[var(--accent-soft)] p-5 text-[15px] font-medium leading-relaxed text-[var(--text-primary)]">
              “{PROFILE.positioningStatement}”
            </p>
            {ABOUT_PARAGRAPHS.map((paragraph, i) => (
              <p key={i} className="text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
                {paragraph}
              </p>
            ))}

            {/* 2x2 Factual Engineering Profile Grid */}
            <div className="grid gap-3.5 pt-2 sm:grid-cols-2">
              {ABOUT_FACTS.map((fact, idx) => {
                const Icon = FACT_ICONS[idx % FACT_ICONS.length];
                return (
                  <div key={fact.label} className="surface-card flex items-start gap-3.5 rounded-2xl p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10.5px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                        {fact.label}
                      </div>
                      <div className="font-display mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                        {fact.value}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-secondary)]">{fact.sublabel}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Editorial Engineering Portrait Card */}
          <div className="lg:col-span-5">
            <figure className="surface-card group overflow-hidden rounded-3xl">
              <button
                type="button"
                onClick={() =>
                  openLightbox([
                    {
                      src: PROFILE.portraitImage,
                      alt: PROFILE.portraitAlt,
                      caption: `${PROFILE.fullName} — ${PROFILE.roleTitle} at ${PROFILE.company} · ${PROFILE.university}`,
                      tag: 'Field Portrait',
                    },
                  ])
                }
                aria-label="Inspect full-size portrait of Adilkhan Kaldybekov"
                className="relative block aspect-[4/4.75] w-full cursor-pointer overflow-hidden bg-slate-950 text-left"
              >
                <img
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/15 to-transparent"
                  aria-hidden="true"
                />

                <span
                  aria-hidden="true"
                  className="font-mono-tech absolute left-4 top-4 rounded-lg border border-slate-500/40 bg-slate-950/75 px-2.5 py-1 text-[11px] font-medium text-sky-300 backdrop-blur-sm"
                >
                  AVC GROUP · ON-SITE
                </span>

                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-500/40 bg-slate-950/75 text-slate-100 backdrop-blur-sm transition group-hover:border-sky-400 group-hover:text-sky-300"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                </span>

                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 p-5">
                  <div className="font-display text-lg font-bold text-white">
                    {PROFILE.fullName}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-sky-300">
                    {PROFILE.roleTitle} · {PROFILE.company}
                  </div>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[11.5px] text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </div>
                </div>
              </button>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
