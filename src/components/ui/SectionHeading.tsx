import { SparkIcon } from './SocialIcons'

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
    <div className="space-y-2.5">
      {eyebrow && (
        <p className="font-mono-label flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-petrol-muted">
          <SparkIcon className="h-3.5 w-3.5 text-ember" />
          <span>{eyebrow}</span>
        </p>
      )}
      <HeadingTag
        id={id}
        className={
          as === 'h1'
            ? 'font-display text-3xl font-bold tracking-tight text-petrol sm:text-5xl'
            : 'font-display text-2xl font-bold tracking-tight text-petrol sm:text-3xl'
        }
      >
        {title}
      </HeadingTag>
      {description && (
        <p className="max-w-2xl text-base leading-relaxed text-petrol-deep">
          {description}
        </p>
      )}
    </div>
  )
}
