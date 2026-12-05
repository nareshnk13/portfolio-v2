import { Link } from 'react-router-dom'
import { NAV_ITEMS, SITE_PROFILE } from '../../data/portfolioData'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="space-y-1">
          <p className="text-sm font-medium text-stone-900">
            {SITE_PROFILE.name}
          </p>
          <p className="text-xs text-stone-500">
            {currentYear} &middot; Built with React, TypeScript, Tailwind CSS &amp; SCSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-600">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="hover:text-teal-700 hover:underline underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
