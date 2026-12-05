interface TagListProps {
  items: string[]
  label?: string
}

export function TagList({ items, label = 'Technologies' }: TagListProps) {
  if (items.length === 0) return null

  return (
    <ul className="flex flex-wrap gap-2" aria-label={label}>
      {items.map((item) => (
        <li
          key={item}
          className="font-mono-label rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1 text-xs text-stone-700"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
