import { useState } from 'react'
import { LabCard } from '../components/labs/LabCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { LAB_ENTRIES, SITE_PROFILE } from '../data/portfolioData'
import { buildCanonicalUrl, PERSON_ID, WEBSITE_ID } from '../data/seo'
import { usePageMeta } from '../hooks/usePageMeta'
import type { FocusCategory } from '../types/portfolio'

type TopicFilter = 'All' | FocusCategory

const HOME_URL = buildCanonicalUrl('/')
const LABS_URL = buildCanonicalUrl('/labs')
const LABS_TITLE = `Labs & Write-ups — ${SITE_PROFILE.name}`
const LABS_DESCRIPTION =
  'Technical experiments, networking notes, and software learning write-ups by K Naresh Kumar.'

const LABS_STRUCTURED_DATA: Record<string, unknown> = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${LABS_URL}#webpage`,
  url: LABS_URL,
  name: LABS_TITLE,
  description: LABS_DESCRIPTION,
  isPartOf: { '@id': WEBSITE_ID },
  author: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_PROFILE.name,
    url: HOME_URL,
  },
  ...(LAB_ENTRIES.length > 0
    ? {
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: LAB_ENTRIES.length,
          itemListElement: LAB_ENTRIES.map((entry, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'TechArticle',
              headline: entry.title,
              description: entry.summary,
              keywords: entry.tools,
            },
          })),
        },
      }
    : {}),
}

const TOPIC_OPTIONS: TopicFilter[] = [
  'All',
  'Networking',
  'Software & Web',
  'Machine Learning & Data',
]

export function Labs() {
  usePageMeta({
    title: LABS_TITLE,
    description: LABS_DESCRIPTION,
    canonicalPath: '/labs',
    structuredData: LABS_STRUCTURED_DATA,
  })

  const [selectedTopic, setSelectedTopic] = useState<TopicFilter>('All')

  const filteredLabs =
    selectedTopic === 'All'
      ? LAB_ENTRIES
      : LAB_ENTRIES.filter((entry) => entry.topic === selectedTopic)

  return (
    <div className="space-y-10">
      <SectionHeading
        as="h1"
        eyebrow="Notes & Experiments"
        title="Labs & Write-ups"
        description="A space for hands-on networking experiments, troubleshooting notes, and software write-ups."
      />

      {LAB_ENTRIES.length > 0 && (
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter lab write-ups by topic"
        >
          {TOPIC_OPTIONS.map((topic) => {
            const isSelected = selectedTopic === topic
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTopic(topic)}
                className={`filter-pill rounded-md px-3.5 py-1.5 text-sm ${
                  isSelected ? 'filter-pill--active' : ''
                }`}
              >
                {topic}
              </button>
            )
          })}
        </div>
      )}

      {filteredLabs.length > 0 ? (
        <div className="space-y-5">
          {filteredLabs.map((entry) => (
            <LabCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <p className="portfolio-surface p-6 text-sm text-stone-600">
          {LAB_ENTRIES.length === 0
            ? 'No lab write-ups published yet.'
            : `No write-ups listed under ${selectedTopic}.`}
        </p>
      )}
    </div>
  )
}
