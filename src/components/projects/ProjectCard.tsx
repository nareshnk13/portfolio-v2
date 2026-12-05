import type { ProjectItem } from '../../types/portfolio'
import { TagList } from '../ui/TagList'

interface ProjectCardProps {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="portfolio-surface flex h-full flex-col justify-between p-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-xs font-medium text-teal-700">
            {project.category}
          </span>
          <span className="font-mono-label rounded border border-stone-200 bg-stone-50 px-2 py-0.5 text-[11px] text-stone-600">
            {project.status}
          </span>
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold leading-snug text-stone-900">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-stone-600">
            {project.description}
          </p>
        </div>

        <TagList items={project.technologies} label={`${project.title} technologies`} />
      </div>

      <div className="mt-6 border-t border-stone-100 pt-4">
        {project.links.length > 0 ? (
          <div className="flex flex-wrap gap-4">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 underline-offset-4 hover:text-teal-800 hover:underline"
              >
                <span>{link.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-xs text-stone-500">
            No public link added yet — replace with documentation or repository link when ready.
          </p>
        )}
      </div>
    </article>
  )
}
