import { Bot, Box, Brain, Code2, Cpu } from 'lucide-react';
import { SKILL_GROUPS } from '../data/profile';
import type { SkillGroup } from '../types/portfolio';
import { useReveal } from '../hooks/useReveal';

const ICON_MAP: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  bot: Bot,
  box: Box,
  brain: Brain,
  cpu: Cpu,
};

export function SkillsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`reveal border-t border-[var(--border-subtle)] py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              02 / Technical Stack
            </span>
            <h2
              id="skills-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Core Robotics, Simulation &amp; AI Capabilities
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[var(--text-muted)]">
            Every tool listed below is grounded directly in coursework, industrial experience, and public repositories.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon];
            return (
              <div
                key={group.id}
                className="surface-card flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                  {group.subtitle}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="font-mono-tech rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
