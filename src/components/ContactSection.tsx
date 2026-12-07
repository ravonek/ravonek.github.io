import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon, TelegramIcon } from './SocialIcons';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const { ref, visible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`reveal border-t border-[var(--border-subtle)] py-20 sm:py-24 ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/12 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            {/* Left: Personal Introduction & CTA */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={PROFILE.avatarImage}
                  alt={PROFILE.portraitAlt}
                  width={56}
                  height={56}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-2xl border border-[var(--border-accent)] object-cover shadow-md"
                />
                <div>
                  <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                    06 / Contact
                  </span>
                  <div className="font-display text-base font-bold text-[var(--text-primary)]">
                    {PROFILE.fullName}
                  </div>
                </div>
              </div>

              <h2
                id="contact-heading"
                className="font-display mt-5 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Let&apos;s Connect on Robotics &amp; AI
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Open to robotics engineering internships, simulation and applied AI research collaborations, and technical discussions around ROS 2, NVIDIA Isaac Sim, computer vision, and embedded systems.
              </p>

              <div className="mt-6 flex flex-col gap-2 text-xs text-[var(--text-muted)] sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Terminal className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  {PROFILE.university}
                </span>
              </div>
            </div>

            {/* Right: 4 Verified Contact Channels */}
            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {/* Email Card (with direct mailto + 1-click Copy) */}
              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 transition hover:border-[var(--border-accent)]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="font-mono-tech inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--accent)]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="font-mono-tech mt-4 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Email
                  </div>
                  <div className="mt-0.5 break-all text-sm font-semibold text-[var(--text-primary)]">
                    {PROFILE.email}
                  </div>
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Send Email
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* LinkedIn Card */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 transition hover:border-[var(--border-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <LinkedInIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-mono-tech mt-4 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    LinkedIn
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    Adilkhan Kaldybekov
                  </div>
                </div>
                <span className="mt-4 text-xs font-semibold text-[var(--accent)] group-hover:underline">
                  Connect on LinkedIn
                </span>
              </a>

              {/* Telegram Card */}
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 transition hover:border-[var(--border-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <TelegramIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-mono-tech mt-4 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    Telegram
                  </div>
                  <div className="font-mono-tech mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    {PROFILE.telegramHandle}
                  </div>
                </div>
                <span className="mt-4 text-xs font-semibold text-[var(--accent)] group-hover:underline">
                  Message on Telegram
                </span>
              </a>

              {/* GitHub Card */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-5 transition hover:border-[var(--border-accent)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <GitHubIcon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-mono-tech mt-4 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    GitHub
                  </div>
                  <div className="font-mono-tech mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                    github.com/{PROFILE.handle}
                  </div>
                </div>
                <span className="mt-4 text-xs font-semibold text-[var(--accent)] group-hover:underline">
                  Inspect Source Code
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
