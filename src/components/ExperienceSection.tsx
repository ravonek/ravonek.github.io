import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function ExperienceSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`reveal border-t border-[var(--border-subtle)] py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            05 / Experience &amp; Education
          </span>
          <h2
            id="experience-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Academic Foundation &amp; Applied AI Experience
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {EXPERIENCE_TIMELINE.map((item) => {
            const Icon = item.kind === 'Experience' ? Briefcase : GraduationCap;
            return (
              <article
                key={item.id}
                className="surface-card relative flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {item.kind}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                        {item.organization}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{item.role}</span>
                  <span className="font-mono-tech rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
                    {item.meta}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
