import { useState } from 'react'
import { ProjectCard } from '../components/projects/ProjectCard'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { PORTFOLIO_PROJECTS, SITE_PROFILE } from '../data/portfolioData'
import {
  buildCanonicalUrl,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
} from '../data/seo'
import { usePageMeta } from '../hooks/usePageMeta'
import type { FocusCategory } from '../types/portfolio'

type FilterOption = 'All' | FocusCategory

const HOME_URL = buildCanonicalUrl('/')
const PROJECTS_URL = buildCanonicalUrl('/projects')
const PROJECTS_TITLE = `Projects — ${SITE_PROFILE.name}`
const PROJECTS_DESCRIPTION =
  'Software development, web, networking, and machine learning projects by K Naresh Kumar using Python, Django, Flutter, Node.js, MySQL, and Streamlit.'

const PROJECTS_STRUCTURED_DATA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${PROJECTS_URL}#webpage`,
  url: PROJECTS_URL,
  name: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  isPartOf: {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: HOME_URL,
    name: SITE_NAME,
  },
  author: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_PROFILE.name,
    url: HOME_URL,
  },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: PORTFOLIO_PROJECTS.length,
    itemListElement: PORTFOLIO_PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.title,
        description: project.description,
        author: { '@id': PERSON_ID },
        keywords: project.technologies,
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
      },
    })),
  },
}

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Software & Web',
  'Networking',
  'Machine Learning & Data',
]

export function Projects() {
  usePageMeta({
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    canonicalPath: '/projects',
    structuredData: PROJECTS_STRUCTURED_DATA,
  })

  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === selectedCategory)

  return (
    <div className="space-y-10">
      <SectionHeading
        as="h1"
        eyebrow="Work"
        title="Projects"
        description="Full list of software, web, networking, and data projects, including the two projects featured on my resume."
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
          {filteredProjects.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 70} className="h-full">
              <ProjectCard project={project} headingAs="h2" />
            </Reveal>
          ))}
        </div>
      ) : (
        <p className="portfolio-surface p-6 text-sm text-stone-600">
          No projects listed under {selectedCategory}.
        </p>
      )}
    </div>
  )
}
