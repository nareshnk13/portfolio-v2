import { useState } from 'react'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SITE_PROFILE } from '../data/portfolioData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Contact() {
  useDocumentTitle(
    `Contact — ${SITE_PROFILE.name}`,
    'Direct email and professional profile links.',
  )

  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-10">
      <SectionHeading
        as="h1"
        eyebrow="Get in Touch"
        title="Contact"
        description="Reach out directly by email or connect through the professional profiles below. All details shown here are editable placeholders until you add your own."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Email card */}
        <section
          aria-labelledby="email-heading"
          className="portfolio-surface flex flex-col justify-between p-6"
        >
          <div className="space-y-3">
            <p className="font-mono-label text-xs font-medium uppercase tracking-wider text-teal-700">
              Direct Email
            </p>
            <h2 id="email-heading" className="text-lg font-semibold text-stone-900">
              {SITE_PROFILE.email}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              Best for internships, entry-level software/networking roles, or project questions.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE_PROFILE.email}`}
              className="btn-primary inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium"
            >
              Send Email
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium"
            >
              {copied ? 'Copied' : 'Copy Email'}
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>
          </div>
        </section>

        {/* Professional Profiles card */}
        <section
          aria-labelledby="profiles-heading"
          className="portfolio-surface p-6"
        >
          <div className="space-y-3">
            <p className="font-mono-label text-xs font-medium uppercase tracking-wider text-teal-700">
              Profiles
            </p>
            <h2
              id="profiles-heading"
              className="text-lg font-semibold text-stone-900"
            >
              Professional Links
            </h2>
          </div>

          <ul className="mt-5 divide-y divide-stone-100">
            {SITE_PROFILE.profileLinks.map((profile) => (
              <li key={profile.label} className="py-3.5 first:pt-0 last:pb-0">
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-semibold text-stone-900 group-hover:text-teal-700">
                      {profile.label}
                    </p>
                    <p className="font-mono-label text-xs text-stone-500">
                      {profile.handle}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-sm text-teal-700 transition-transform group-hover:translate-x-0.5"
                  >
                    &rarr;
                  </span>
                </a>
                {profile.note && (
                  <p className="mt-1 text-xs text-stone-500">{profile.note}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
