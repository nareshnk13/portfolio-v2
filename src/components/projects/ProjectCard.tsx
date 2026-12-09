/*
 * From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/selfish-owl-57
 * MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
 */
import type { FocusCategory, ProjectItem } from '../../types/portfolio'
import { GitHubIcon, SparkIcon } from '../ui/SocialIcons'
import { TagList } from '../ui/TagList'

interface ProjectCardProps {
  project: ProjectItem
  headingAs?: 'h2' | 'h3'
}

function CategoryFrontIcon({ category }: { category: FocusCategory }) {
  if (category === 'Networking') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="6" height="6" rx="1" />
        <rect x="16" y="3" width="6" height="6" rx="1" />
        <rect x="9" y="15" width="6" height="6" rx="1" />
        <path d="M5 9v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9" />
        <path d="M12 12v3" />
      </svg>
    )
  }

  if (category === 'Machine Learning & Data') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-3 3" />
      </svg>
    )
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  )
}

export function ProjectCard({
  project,
  headingAs = 'h3',
}: ProjectCardProps) {
  const HeadingTag = headingAs
  const hasFooterLinks =
    Boolean(project.githubUrl) ||
    Boolean(project.liveDemoUrl) ||
    project.links.length > 0

  return (
    <article
      tabIndex={0}
      aria-label={project.title}
      className="uiverse-project-card"
    >
      {/* Front layer: scales down on hover/focus-within on pointer devices */}
      <div
        className={`uiverse-project-card__front ${
          project.image ? '' : 'uiverse-project-card__front--no-image p-6'
        }`}
      >
        {project.image ? (
          <>
            <div className="aspect-[16/10] w-full flex-1 overflow-hidden bg-gesso">
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="uiverse-project-card__front-caption border-t border-gesso-border bg-gesso-surface px-5 py-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-label text-xs font-medium text-petrol-muted">
                  {project.category}
                </span>
                <span className="font-mono-label rounded border border-gesso-border bg-gesso px-2 py-0.5 text-[11px] text-petrol">
                  {project.status}
                </span>
              </div>
              <p className="font-display mt-1.5 text-lg font-bold leading-snug text-petrol">
                {project.title}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-label text-xs font-medium text-petrol-muted">
                {project.category}
              </span>
              <span className="font-mono-label rounded border border-gesso-border bg-gesso px-2 py-0.5 text-[11px] text-petrol">
                {project.status}
              </span>
            </div>

            <div className="my-auto space-y-3 py-4">
              <div className="uiverse-project-card__icon-badge">
                <CategoryFrontIcon category={project.category} />
              </div>
              <p className="font-display text-xl font-bold leading-snug text-petrol">
                {project.title}
              </p>
            </div>

            <p className="font-mono-label flex items-center gap-2 text-xs text-petrol-muted">
              <SparkIcon className="h-3.5 w-3.5 text-ember" />
              <span>Hover or focus to view details</span>
            </p>
          </>
        )}
      </div>

      {/* Content panel: rises from bottom via 3D rotateX(-90deg -> 0deg) */}
      <div className="uiverse-project-card__content">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-label text-xs font-medium text-petrol-muted">
              {project.category}
            </span>
            <span className="font-mono-label rounded border border-gesso-border bg-gesso px-2 py-0.5 text-[11px] text-petrol">
              {project.status}
            </span>
          </div>

          <div className="space-y-1.5">
            <HeadingTag className="font-display text-xl font-bold leading-snug text-petrol">
              {project.title}
            </HeadingTag>
            <p className="text-sm leading-relaxed text-petrol-deep">
              {project.description}
            </p>
          </div>

          <TagList
            items={project.technologies}
            label={`${project.title} technologies`}
          />
        </div>

        {hasFooterLinks && (
          <div className="mt-4 border-t border-gesso-border pt-3.5">
            <div className="flex flex-wrap items-center gap-5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} repository on GitHub (opens in a new tab)`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-petrol underline-offset-4 hover:text-petrol-deep hover:underline"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                  <span aria-hidden="true" className="text-ember">
                    &rarr;
                  </span>
                </a>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} live demo (opens in a new tab)`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-petrol underline-offset-4 hover:text-petrol-deep hover:underline"
                >
                  <span>Live Demo</span>
                  <span aria-hidden="true" className="text-ember">
                    &rarr;
                  </span>
                </a>
              )}

              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-petrol underline-offset-4 hover:text-petrol-deep hover:underline"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-ember">
                    &rarr;
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
