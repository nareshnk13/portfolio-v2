import { useState } from 'react'
import { LabCard } from '../components/labs/LabCard'
import { SectionHeading } from '../components/ui/SectionHeading'
import { LAB_ENTRIES, SITE_PROFILE } from '../data/portfolioData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { FocusCategory } from '../types/portfolio'

type TopicFilter = 'All' | FocusCategory

const TOPIC_OPTIONS: TopicFilter[] = [
  'All',
  'Networking',
  'Linux & Systems',
  'Software & Web',
]

export function Labs() {
  useDocumentTitle(
    `Labs & Write-ups — ${SITE_PROFILE.name}`,
    'Technical experiments, networking lab notes, Linux troubleshooting, and learning write-ups.',
  )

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
        description="A calm space for hands-on networking experiments, Linux configuration notes, and lessons learned while building software. Replace the sample entries below with your own notes."
      />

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

      {filteredLabs.length > 0 ? (
        <div className="space-y-5">
          {filteredLabs.map((entry) => (
            <LabCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <p className="portfolio-surface p-6 text-sm text-stone-600">
          No write-ups listed under {selectedTopic} yet.
        </p>
      )}
    </div>
  )
}
