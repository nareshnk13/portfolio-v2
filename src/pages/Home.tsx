import { Link } from 'react-router-dom'
import { ProjectCard } from '../components/projects/ProjectCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { TagList } from '../components/ui/TagList'
import { FOCUS_AREAS, PROJECTS, SITE_PROFILE } from '../data/portfolioData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  useDocumentTitle(
    `${SITE_PROFILE.name} — Portfolio`,
    'Developer portfolio focused on software development, web applications, computer networking, and Linux.',
  )

  const featuredProjects = PROJECTS.slice(0, 2)

  return (
    <div className="space-y-16">
      {/* Hero / Introduction */}
      <section aria-labelledby="intro-heading" className="space-y-6">
        <p className="font-mono-label inline-block rounded-md border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
          {SITE_PROFILE.availability}
        </p>

        <div className="space-y-4">
          <h1
            id="intro-heading"
            className="text-3xl font-semibold tracking-tight text-stone-900 sm:text-5xl sm:leading-tight"
          >
            {SITE_PROFILE.name}
          </h1>
          <p className="text-lg font-medium text-teal-800 sm:text-xl">
            {SITE_PROFILE.roleHeadline}
          </p>
          <p className="max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
            {SITE_PROFILE.introSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/projects"
            className="btn-primary inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium"
          >
            View Projects
          </Link>
          <Link
            to="/contact"
            className="btn-secondary inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium"
          >
            Contact Me
          </Link>
          <Link
            to="/labs"
            className="px-2 py-2 text-sm font-medium text-stone-600 underline-offset-4 hover:text-teal-700 hover:underline"
          >
            Read Labs &amp; Write-ups &rarr;
          </Link>
        </div>
      </section>

      {/* Skills & Areas of Interest */}
      <section aria-labelledby="areas-heading" className="space-y-6">
        <SectionHeading
          id="areas-heading"
          eyebrow="Focus Areas"
          title="Skills & Areas of Interest"
          description="Core areas I am building hands-on experience in across software, web apps, and systems."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {FOCUS_AREAS.map((area) => (
            <article
              key={area.id}
              className="portfolio-surface flex flex-col justify-between p-6"
            >
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-stone-900">
                  {area.title}
                </h3>
                <p className="text-sm leading-relaxed text-stone-600">
                  {area.summary}
                </p>
              </div>
              <div className="mt-5 border-t border-stone-100 pt-4">
                <TagList items={area.topics} label={`${area.title} topics`} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section aria-labelledby="featured-heading" className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="featured-heading"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Sample layout with editable placeholders—replace with your real projects in src/data/portfolioData.ts."
          />
          <Link
            to="/projects"
            className="text-sm font-medium text-teal-700 underline-offset-4 hover:text-teal-800 hover:underline"
          >
            See all projects &rarr;
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  )
}
