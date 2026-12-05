interface SectionHeadingProps {
  id?: string
  eyebrow?: string
  title: string
  description?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  as = 'h2',
}: SectionHeadingProps) {
  const HeadingTag = as

  return (
    <div className="space-y-2">
      {eyebrow && (
        <p className="font-mono-label text-xs font-medium uppercase tracking-wider text-teal-700">
          {eyebrow}
        </p>
      )}
      <HeadingTag
        id={id}
        className={
          as === 'h1'
            ? 'text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl'
            : 'text-2xl font-semibold tracking-tight text-stone-900'
        }
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-stone-600">
          {description}
        </p>
      )}
    </div>
  )
}
