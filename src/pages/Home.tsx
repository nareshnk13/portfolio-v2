import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import profilePhoto from '../../certificates/img.png'
import resumePdf from '../../certificates/naresh.res.pdf'
import { ProjectCard } from '../components/projects/ProjectCard'
import { TechnicalSkillsNetwork } from '../components/skills/TechnicalSkillsNetwork'
import { ResumeDownloadModal } from '../components/ui/ResumeDownloadModal'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SparkIcon,
} from '../components/ui/SocialIcons'
import {
  CERTIFICATIONS,
  EDUCATION,
  RESUME_PROJECTS,
  SITE_PROFILE,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from '../data/portfolioData'
import {
  buildCanonicalUrl,
  OG_IMAGE_URL,
  PERSON_ID,
  SITE_NAME,
  WEBSITE_ID,
} from '../data/seo'
import { usePageMeta } from '../hooks/usePageMeta'
import { useSubtleParallax } from '../hooks/useSubtleParallax'

const HOME_URL = buildCanonicalUrl('/')
const HOME_TITLE = `${SITE_PROFILE.name} — Software Development and Networking Portfolio`
const HOME_DESCRIPTION =
  'Portfolio of K Naresh Kumar, Computer Science graduate in Chennai focused on Software Development and Networking, featuring experience, skills, and projects.'

const HOME_STRUCTURED_DATA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: HOME_URL,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${HOME_URL}#webpage`,
      url: HOME_URL,
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      mainEntity: { '@id': PERSON_ID },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
      },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: SITE_PROFILE.name,
      url: HOME_URL,
      jobTitle: 'Technical Associate',
      description: SITE_PROFILE.introSummary,
      email: `mailto:${SITE_PROFILE.email}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'University of Madras',
      },
      alumniOf: EDUCATION.map((edu) => ({
        '@type': 'EducationalOrganization',
        name: edu.institution,
      })),
      hasCredential: CERTIFICATIONS.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.title,
        credentialCategory: 'Certificate',
        recognizedBy: {
          '@type': 'Organization',
          name: cert.issuer,
        },
      })),
      knowsAbout: SKILL_GROUPS.flatMap((group) => group.items),
      sameAs: [
        'https://www.linkedin.com/in/nareshnk013/',
        'https://github.com/nareshnk13',
      ],
    },
  ],
}

export function Home() {
  usePageMeta({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    canonicalPath: '/',
    ogType: 'profile',
    structuredData: HOME_STRUCTURED_DATA,
  })

  const heroParallaxRef = useSubtleParallax<HTMLElement>()
  const resumeButtonRef = useRef<HTMLButtonElement | null>(null)
  const [isResumeDialogOpen, setIsResumeDialogOpen] = useState(false)

  const handleCloseResumeDialog = () => {
    setIsResumeDialogOpen(false)
    window.requestAnimationFrame(() => {
      resumeButtonRef.current?.focus()
    })
  }

  const handleConfirmResumeDownload = () => {
    const link = document.createElement('a')
    link.href = resumePdf
    link.download = 'Naresh-Kumar-Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    handleCloseResumeDialog()
  }

  const nameParts = SITE_PROFILE.name.split(' ')
  const lastName = nameParts.pop()
  const givenNames = nameParts.join(' ')

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Editorial Hero Section */}
      <section
        ref={heroParallaxRef}
        aria-labelledby="intro-heading"
        className="hero-parallax-stage relative mx-auto w-full max-w-5xl overflow-hidden px-5 pt-2 pb-4 sm:px-8"
      >
        <div className="hero-bg-grid" aria-hidden="true" />

        {/* Decorative layered display wordmark inspired by editorial poster typography */}
        <div
          aria-hidden="true"
          className="hero-bg-wordmark pointer-events-none absolute -top-2 right-0 hidden select-none text-right leading-[0.84] md:block"
        >
          <p className="font-display text-6xl font-extrabold tracking-tight text-petrol/10 lg:text-7xl">
            PORTFOLIO
          </p>
          <p className="font-display editorial-outline-ember text-6xl font-extrabold tracking-tight lg:text-7xl">
            PORTFOLIO
          </p>
          <p className="font-display editorial-outline-ember text-6xl font-extrabold tracking-tight opacity-60 lg:text-7xl">
            PORTFOLIO
          </p>
        </div>

        <div className="relative z-10 grid items-center gap-10 md:grid-cols-[minmax(0,1.15fr)_265px] lg:grid-cols-[minmax(0,1.15fr)_310px] lg:gap-12">
          {/* Left column: location, expressive serif name, headline, objective, three links */}
          <Reveal className="space-y-6">
            <p className="font-mono-label inline-flex items-center gap-2 rounded-full border border-gesso-border bg-gesso-surface px-3.5 py-1 text-xs font-medium text-petrol">
              <SparkIcon className="h-3.5 w-3.5 text-ember" />
              <span>{SITE_PROFILE.location}</span>
            </p>

            <div className="space-y-4">
              <h1
                id="intro-heading"
                className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-petrol sm:text-5xl lg:text-6xl"
              >
                {givenNames ? (
                  <>
                    <span>{givenNames}</span>
                    <br className="hidden sm:inline" />{' '}
                    <span>{lastName}</span>
                  </>
                ) : (
                  SITE_PROFILE.name
                )}
              </h1>

              <div className="flex items-center gap-3">
                <span
                  className="inline-block h-0.5 w-8 bg-ember"
                  aria-hidden="true"
                />
                <p className="text-base font-semibold tracking-wide text-petrol-muted sm:text-lg">
                  {SITE_PROFILE.roleHeadline}
                </p>
              </div>

              <p className="max-w-xl text-base leading-relaxed text-petrol-deep sm:text-[1.0625rem]">
                {SITE_PROFILE.introSummary}
              </p>
            </div>

            <nav
              aria-label="Social and contact links"
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="https://www.linkedin.com/in/nareshnk013/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                title="LinkedIn"
                className="hero-icon-link inline-flex h-10 w-10 items-center justify-center rounded-md"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://github.com/nareshnk13"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                title="GitHub"
                className="hero-icon-link inline-flex h-10 w-10 items-center justify-center rounded-md"
              >
                <GitHubIcon />
              </a>
              <Link
                to="/contact"
                aria-label="Contact Me"
                className="btn-primary inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium"
              >
                <MailIcon />
                <span>Contact Me</span>
              </Link>
              <button
                ref={resumeButtonRef}
                type="button"
                onClick={() => setIsResumeDialogOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isResumeDialogOpen}
                className="btn-resume inline-flex h-10 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold"
              >
                <DownloadIcon className="h-4 w-4 text-ember" />
                <span>Resume</span>
              </button>
            </nav>
          </Reveal>

          {/* Right column: asymmetrical Petrol Lacquer block + overlapping portrait + Ember sparks */}
          <div className="relative mx-auto w-full max-w-[260px] pt-3 pr-3 pb-3 md:mx-0 md:max-w-none">
            <SparkIcon className="absolute top-0 left-0 z-20 h-5 w-5 text-ember" />
            <SparkIcon className="absolute right-0 bottom-0 z-20 h-4 w-4 text-ember" />

            <div
              className="hero-photo-backdrop absolute top-6 right-0 bottom-0 left-5 rounded-2xl"
              aria-hidden="true"
            />
            <Reveal delayMs={80}>
              <div className="relative overflow-hidden rounded-2xl border-2 border-gesso-surface bg-gesso-surface shadow-md">
                <img
                  src={profilePhoto}
                  alt="Portrait of K Naresh Kumar, Computer Science graduate focusing on Software Development and Networking"
                  className="aspect-[4/4.3] w-full object-cover object-top"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Color-Blocked Petrol Lacquer Editorial Resume Band (30% palette balance, full-bleed) */}
      <section
        aria-label="Resume overview: education, experience, skills, certifications, and languages"
        className="editorial-resume-band relative w-full overflow-hidden py-12 sm:py-14 lg:py-16"
      >
        <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8">
          {/* Decorative layered RESUME outlined type */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-5 hidden select-none text-right leading-[0.84] sm:right-8 lg:block"
          >
            <p className="font-display editorial-outline-gesso text-6xl font-extrabold tracking-tight">
              RESUME
            </p>
            <p className="font-display editorial-outline-gesso text-6xl font-extrabold tracking-tight opacity-65">
              RESUME
            </p>
          </div>

          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
            {/* Left column: Education, Certifications & Languages */}
            <div className="space-y-8">
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-bold tracking-tight text-gesso sm:text-3xl">
                  Education
                </h2>

                <ul className="space-y-4">
                  {EDUCATION.map((edu, index) => (
                    <Reveal
                      as="li"
                      key={edu.id}
                      delayMs={index * 70}
                      className="flex items-start gap-3.5"
                    >
                      <SparkIcon className="mt-4 h-3.5 w-3.5 shrink-0 text-ember" />
                      {edu.logo && (
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-gesso/25 bg-white p-1 sm:h-12 sm:w-12">
                          <img
                            src={edu.logo}
                            alt={edu.logoAlt ?? `${edu.institution} logo`}
                            className="h-full w-full object-contain"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                      )}
                      <div className="min-w-0 space-y-0.5 pt-0.5">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-mono-label text-xs font-medium text-gesso/80">
                            {edu.period}
                          </span>
                          <h3 className="text-base font-semibold text-gesso">
                            {edu.degree}
                          </h3>
                        </div>
                        <p className="text-sm text-gesso/85">
                          {edu.institution}
                          {edu.score ? ` · ${edu.score}` : ''}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>

              <div className="space-y-5 border-t border-gesso/20 pt-7">
                <h2 className="font-display text-2xl font-bold tracking-tight text-gesso">
                  Certifications
                </h2>

                <ul className="space-y-3.5">
                  {CERTIFICATIONS.map((cert, index) => (
                    <Reveal
                      as="li"
                      key={cert.id}
                      delayMs={index * 60}
                      className="flex items-start gap-3"
                    >
                      <SparkIcon className="mt-1.5 h-3.5 w-3.5 shrink-0 text-ember" />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-gesso">
                            {cert.title}
                          </h3>
                          <span className="font-mono-label text-xs text-gesso/80">
                            {cert.date}
                          </span>
                        </div>
                        <p className="text-xs text-gesso/80">{cert.issuer}</p>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right column: Highlighted Work Experience Block */}
            <div>
              <div className="rounded-2xl border-l-4 border-ember bg-gesso-surface p-6 text-petrol-deep shadow-sm sm:p-7">
                <h2 className="font-display text-2xl font-bold tracking-tight text-petrol sm:text-3xl">
                  Work Experience
                </h2>

                <div className="mt-6 space-y-6 divide-y divide-gesso-border">
                  {WORK_EXPERIENCE.map((item, index) => (
                    <Reveal
                      key={item.id}
                      delayMs={index * 80}
                      className="pt-5 first:pt-0"
                    >
                      <article>
                        <div className="flex items-start gap-3">
                          <SparkIcon className="mt-1.5 h-3.5 w-3.5 shrink-0 text-ember" />
                          <div className="flex-1 space-y-1">
                            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                              <h3 className="text-base font-bold text-petrol">
                                {item.role}
                              </h3>
                              <span className="font-mono-label text-xs text-petrol-muted">
                                {item.period}
                              </span>
                            </div>
                            <p className="text-sm font-medium text-petrol-muted">
                              {item.organization}
                            </p>
                            <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-petrol-deep">
                              {item.highlights.map((highlight) => (
                                <li key={highlight}>{highlight}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Compact Full-Width Technical Skills Bubble Network */}
          <div className="relative z-10 mt-8 space-y-5 border-t border-gesso/20 pt-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-gesso sm:text-3xl">
              Technical Skills
            </h2>

            <Reveal>
              <TechnicalSkillsNetwork groups={SKILL_GROUPS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Resume Projects Selection */}
      <section
        aria-labelledby="featured-heading"
        className="mx-auto w-full max-w-5xl space-y-7 px-5 sm:px-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="featured-heading"
            title="Featured Projects"
          />
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol underline-offset-4 hover:text-petrol-deep hover:underline"
          >
            <span>View full project list</span>
            <span aria-hidden="true" className="text-ember">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {RESUME_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delayMs={index * 80} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      <ResumeDownloadModal
        isOpen={isResumeDialogOpen}
        onConfirm={handleConfirmResumeDownload}
        onCancel={handleCloseResumeDialog}
      />
    </div>
  )
}
