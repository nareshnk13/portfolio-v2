import { useState } from 'react'
import { ProjectCard } from '../components/projects/ProjectCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PROJECTS, SITE_PROFILE } from '../data/portfolioData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { FocusCategory } from '../types/portfolio'

type FilterOption = 'All' | FocusCategory

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Software & Web',
  'Networking',
  'Linux & Systems',
]

export function Projects() {
  useDocumentTitle(
    `Projects — ${SITE_PROFILE.name}`,
    'Selected software development, web application, networking, and Linux projects.',
  )

  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <div className="space-y-10">
      <SectionHeading
        as="h1"
        eyebrow="Work"
        title="Projects"
        description="A structured place for software builds, web applications, networking configurations, and Linux utilities. Currently populated with clearly marked editable placeholders."
      />

      {/* Category filter buttons */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = selectedCategory === option
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedCategory(option)}
              className={`filter-pill rounded-md px-3.5 py-1.5 text-sm ${
                isSelected ? 'filter-pill--active' : ''
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>

      {/* Project cards grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <p className="portfolio-surface p-6 text-sm text-stone-600">
          No projects listed under {selectedCategory} yet.
        </p>
      )}
    </div>
  )
}
