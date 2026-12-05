import type { LabEntry } from '../../types/portfolio'
import { TagList } from '../ui/TagList'

interface LabCardProps {
  entry: LabEntry
}

export function LabCard({ entry }: LabCardProps) {
  return (
    <article className="portfolio-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-label text-xs font-medium text-teal-700">
          {entry.topic}
        </span>
        <span className="font-mono-label text-xs text-stone-500">
          {entry.dateLabel}
        </span>
      </div>

      <h2 className="mt-3 text-lg font-semibold text-stone-900">
        {entry.title}
      </h2>

      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        {entry.summary}
      </p>

      {entry.keyTakeaways.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-stone-700">
          {entry.keyTakeaways.map((takeaway) => (
            <li key={takeaway}>{takeaway}</li>
          ))}
        </ul>
      )}

      <div className="mt-5 border-t border-stone-100 pt-4">
        <TagList items={entry.tools} label={`${entry.title} tools`} />
      </div>
    </article>
  )
}
