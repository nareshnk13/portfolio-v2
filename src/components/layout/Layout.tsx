import { useEffect } from 'react'
import { Outlet, useLocation, useMatch } from 'react-router-dom'
import { PointerEffects } from '../ui/PointerEffects'
import { ScrollToTopButton } from '../ui/ScrollToTopButton'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function Layout() {
  const { pathname } = useLocation()
  const isHomeRoute = Boolean(useMatch('/'))

  // Scroll back to top when navigating between pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="relative flex min-h-screen flex-col bg-gesso text-petrol-deep">
      <PointerEffects />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main
        id="main-content"
        className={
          isHomeRoute
            ? 'relative z-[1] w-full flex-1 py-10 sm:py-14'
            : 'relative z-[1] mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:px-8 sm:py-14'
        }
      >
        <Outlet />
      </main>

      <SiteFooter />
      <ScrollToTopButton />
    </div>
  )
}
