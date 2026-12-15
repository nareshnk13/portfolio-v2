import { useState } from 'react'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SITE_PROFILE } from '../data/portfolioData'
import { buildCanonicalUrl, PERSON_ID, WEBSITE_ID } from '../data/seo'
import { usePageMeta } from '../hooks/usePageMeta'

const HOME_URL = buildCanonicalUrl('/')
const CONTACT_URL = buildCanonicalUrl('/contact')
const CONTACT_TITLE = `Contact — ${SITE_PROFILE.name}`
const CONTACT_DESCRIPTION =
  'Contact K Naresh Kumar by direct email or view LinkedIn and GitHub profiles for software development and networking opportunities.'

const CONTACT_STRUCTURED_DATA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  '@id': `${CONTACT_URL}#webpage`,
  url: CONTACT_URL,
  name: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_PROFILE.name,
    url: HOME_URL,
    email: `mailto:${SITE_PROFILE.email}`,
    sameAs: [
      'https://www.linkedin.com/in/nareshnk013/',
      'https://github.com/nareshnk13',
    ],
  },
}

export function Contact() {
  usePageMeta({
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    canonicalPath: '/contact',
    structuredData: CONTACT_STRUCTURED_DATA,
  })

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
        description="Reach out directly by email or find me on the platforms listed below."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {/* Email card */}
        <Reveal delayMs={0} className="h-full">
          <section
            aria-labelledby="email-heading"
            className="portfolio-surface flex h-full flex-col justify-between p-6"
          >
          <div className="space-y-3">
            <p className="font-mono-label text-xs font-medium uppercase tracking-wider text-teal-700">
              Direct Email
            </p>
            <h2 id="email-heading" className="text-lg font-semibold text-stone-900">
              {SITE_PROFILE.email}
            </h2>
            <p className="text-sm leading-relaxed text-stone-600">
              Best for software development, networking opportunities, or project inquiries.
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
        </Reveal>

        {/* Professional Profiles card */}
        <Reveal delayMs={80} className="h-full">
          <section
            aria-labelledby="profiles-heading"
            className="portfolio-surface h-full p-6"
          >
          <div className="space-y-3">
            <p className="font-mono-label text-xs font-medium uppercase tracking-wider text-teal-700">
              Profiles
            </p>
            <h2
              id="profiles-heading"
              className="text-lg font-semibold text-stone-900"
            >
              Professional Profiles
            </h2>
          </div>

          <ul className="mt-5 divide-y divide-stone-100">
            {SITE_PROFILE.profileLinks.map((profile) => (
              <li key={profile.platform} className="py-3.5 first:pt-0 last:pb-0">
                {profile.url ? (
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-stone-900 group-hover:text-teal-700">
                        {profile.username}
                      </p>
                      <p className="font-mono-label text-xs text-stone-500">
                        {profile.platform}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-sm text-teal-700 transition-transform group-hover:translate-x-0.5"
                    >
                      &rarr;
                    </span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        {profile.username}
                      </p>
                      <p className="font-mono-label text-xs text-stone-500">
                        {profile.platform}
                      </p>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
        </Reveal>
      </div>
    </div>
  )
}
