import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { NAV_ITEMS, SITE_PROFILE } from '../../data/portfolioData'
import { SparkIcon } from '../ui/SocialIcons'

export function SiteHeader() {
  const { pathname } = useLocation()
  // Track which route the mobile menu was opened on so navigating closes it automatically
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null)
  const isMobileMenuOpen = menuOpenPath === pathname

  // Close mobile menu on Escape key for keyboard accessibility
  useEffect(() => {
    if (!isMobileMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpenPath(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMobileMenuOpen])

  const handleToggleMenu = () => {
    setMenuOpenPath((current) => (current === pathname ? null : pathname))
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gesso-border bg-gesso/95 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          onClick={() => setMenuOpenPath(null)}
          className="font-display inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight text-petrol transition-colors hover:text-petrol-deep"
        >
          <SparkIcon className="h-4 w-4 text-ember" />
          <span>{SITE_PROFILE.name}</span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-6 whitespace-nowrap lg:gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `nav-link py-1 text-sm ${
                      isActive ? 'nav-link--active' : ''
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="inline-flex min-h-10 items-center justify-center rounded-md border border-gesso-border-strong bg-gesso-surface px-3.5 py-1.5 text-sm font-medium text-petrol hover:border-ember md:hidden"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={handleToggleMenu}
        >
          {isMobileMenuOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-gesso-border bg-gesso-surface px-5 py-3 md:hidden sm:px-8"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpenPath(null)}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2.5 text-sm ${
                      isActive
                        ? 'border-l-2 border-ember bg-gesso font-semibold text-petrol'
                        : 'text-petrol-muted hover:bg-gesso-muted hover:text-petrol'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
