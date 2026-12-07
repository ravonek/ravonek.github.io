import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { LinkedInIcon, TelegramIcon } from './SocialIcons';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-accent)] bg-[var(--accent-soft)] font-display text-xs font-bold text-[var(--accent)]">
                AK
              </span>
              <span className="font-display text-base font-bold text-[var(--text-primary)]">
                {PROFILE.fullName}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              Robotics &amp; Mechatronics undergraduate at KBTU and AI Implementation Specialist at AVC Group. Developing autonomous robotic systems across simulation, perception, and hardware.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <TelegramIcon className="h-3.5 w-3.5" />
                {PROFILE.telegramHandle}
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                <Link to="/#about" className="transition hover:text-[var(--accent)]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/#skills" className="transition hover:text-[var(--accent)]">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link to="/#projects" className="transition hover:text-[var(--accent)]">
                  Featured Projects
                </Link>
              </li>
              <li>
                <Link to="/#showcase" className="transition hover:text-[var(--accent)]">
                  Robotics Showcase
                </Link>
              </li>
              <li>
                <Link to="/#experience" className="transition hover:text-[var(--accent)]">
                  Experience &amp; Education
                </Link>
              </li>
              <li>
                <Link to="/#contact" className="transition hover:text-[var(--accent)]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Case Studies */}
          <div className="md:col-span-4">
            <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Project Case Studies
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="transition hover:text-[var(--accent)]"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>&copy; 2026 {PROFILE.fullName}. All rights reserved.</p>
          <p className="font-mono-tech">
            Built with React, TypeScript, Vite &amp; Tailwind CSS · Deployed on GitHub Pages
          </p>
        </div>
      </div>
    </footer>
  );
}
