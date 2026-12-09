import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SITE_PROFILE } from '../data/portfolioData'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta({
    title: `Page Not Found — ${SITE_PROFILE.name}`,
    description: 'The requested portfolio page could not be found.',
    robots: 'noindex, nofollow',
  })

  return (
    <section
      aria-labelledby="not-found-title"
      className="portfolio-surface max-w-xl space-y-6 p-8"
    >
      <SectionHeading
        id="not-found-title"
        as="h1"
        eyebrow="404"
        title="Page not found"
        description="The page you are looking for does not exist or may have moved."
      />

      <div className="flex flex-wrap gap-3">
        <Link
          to="/"
          className="btn-primary inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium"
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="btn-secondary inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium"
        >
          View Projects
        </Link>
      </div>
    </section>
  )
}
