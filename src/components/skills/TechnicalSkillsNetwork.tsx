import type { CSSProperties } from 'react'
import type { SkillGroup } from '../../types/portfolio'
import { SparkIcon } from '../ui/SocialIcons'

interface TechnicalSkillsNetworkProps {
  groups: SkillGroup[]
}

type BubbleSize = 'lg' | 'md' | 'sm'
type BubbleTone = 'cream' | 'mint' | 'peach' | 'sky' | 'sand'

interface BubbleSpec {
  size: BubbleSize
  tone: BubbleTone
  row: number
}

const BUBBLE_SPECS: Record<string, BubbleSpec> = {
  // Languages
  Python: { size: 'lg', tone: 'cream', row: 0 },
  JavaScript: { size: 'md', tone: 'sky', row: 0 },
  PHP: { size: 'sm', tone: 'mint', row: 1 },
  HTML: { size: 'sm', tone: 'peach', row: 1 },
  CSS: { size: 'sm', tone: 'sand', row: 1 },

  // Libraries & Frameworks
  Pandas: { size: 'md', tone: 'mint', row: 0 },
  NumPy: { size: 'md', tone: 'sky', row: 0 },
  OpenCV: { size: 'sm', tone: 'sand', row: 1 },
  'Scikit-learn': { size: 'lg', tone: 'cream', row: 1 },
  DeepFace: { size: 'md', tone: 'peach', row: 1 },
  FER: { size: 'sm', tone: 'sky', row: 2 },
  Streamlit: { size: 'md', tone: 'peach', row: 2 },
  Matplotlib: { size: 'md', tone: 'mint', row: 2 },

  // Databases
  MySQL: { size: 'lg', tone: 'sky', row: 0 },
  SQL: { size: 'md', tone: 'mint', row: 0 },

  // Tools & Platforms
  'Git/GitHub': { size: 'lg', tone: 'peach', row: 0 },
  'VS Code': { size: 'md', tone: 'sky', row: 1 },
  'Power BI': { size: 'md', tone: 'sand', row: 1 },
}

const FLOAT_VARIANTS = [
  { x: '3px', y: '-4px', duration: '6.0s', delay: '-0.6s' },
  { x: '-3px', y: '3px', duration: '7.1s', delay: '-1.9s' },
  { x: '4px', y: '2px', duration: '6.5s', delay: '-3.1s' },
  { x: '-2px', y: '-4px', duration: '7.6s', delay: '-1.2s' },
  { x: '2px', y: '4px', duration: '6.3s', delay: '-4.0s' },
  { x: '-4px', y: '-2px', duration: '6.9s', delay: '-2.5s' },
] as const

const SPHERE_CLASSES: Record<string, string> = {
  languages: 'skill-sphere--languages',
  'libraries-frameworks': 'skill-sphere--libraries',
  databases: 'skill-sphere--databases',
  'tools-platforms': 'skill-sphere--tools',
}

const TRAVELING_PACKETS = [
  // Top horizontal: Languages -> Libraries & Frameworks
  { path: 'M 260 140 L 740 140', dur: '3.6s', begin: '0s', ember: true },
  // Right vertical: Libraries & Frameworks -> Tools & Platforms
  { path: 'M 740 140 L 740 400', dur: '3.2s', begin: '0.8s', ember: false },
  // Bottom horizontal: Tools & Platforms -> Databases
  { path: 'M 740 400 L 260 400', dur: '3.8s', begin: '1.5s', ember: true },
  // Left vertical: Databases -> Languages
  { path: 'M 260 400 L 260 140', dur: '3.0s', begin: '2.1s', ember: false },
  // Diagonal 1: Languages -> Tools & Platforms
  { path: 'M 260 140 L 740 400', dur: '4.4s', begin: '0.4s', ember: true },
  // Diagonal 2: Libraries & Frameworks -> Databases
  { path: 'M 740 140 L 260 400', dur: '4.6s', begin: '2.2s', ember: false },
] as const

const CONSTELLATION_SPARKS = [
  { cx: 430, cy: 140, r: 2, ember: false, delay: '0s' },
  { cx: 500, cy: 140, r: 2.5, ember: true, delay: '1.1s' },
  { cx: 570, cy: 140, r: 1.8, ember: false, delay: '2.2s' },
  { cx: 380, cy: 205, r: 2, ember: false, delay: '0.7s' },
  { cx: 500, cy: 270, r: 3.2, ember: true, delay: '0.3s' },
  { cx: 620, cy: 205, r: 2.2, ember: false, delay: '1.4s' },
  { cx: 380, cy: 335, r: 2, ember: false, delay: '0.9s' },
  { cx: 500, cy: 400, r: 2.2, ember: true, delay: '2.0s' },
  { cx: 620, cy: 335, r: 2, ember: false, delay: '2.9s' },
  { cx: 260, cy: 270, r: 2, ember: false, delay: '1.6s' },
  { cx: 740, cy: 270, r: 2.2, ember: true, delay: '0.5s' },
] as const

export function TechnicalSkillsNetwork({
  groups,
}: TechnicalSkillsNetworkProps) {
  return (
    <div className="skill-constellation relative mx-auto max-w-3xl py-1">
      {/* Constellation lines, orbital ring, twinkling sparks, and node-to-node packets */}
      <svg
        className="skill-constellation__web hidden md:block"
        viewBox="0 0 1000 540"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse
          cx="500"
          cy="270"
          rx="275"
          ry="178"
          className="skill-constellation__orbit"
        />

        {/* Animated dashed connections between sphere nodes */}
        <line
          x1="260"
          y1="140"
          x2="740"
          y2="140"
          className="skill-constellation__line skill-constellation__line--flow-soft"
        />
        <line
          x1="740"
          y1="400"
          x2="260"
          y2="400"
          className="skill-constellation__line skill-constellation__line--flow-soft"
        />
        <line
          x1="260"
          y1="140"
          x2="260"
          y2="400"
          className="skill-constellation__line skill-constellation__line--flow-soft"
        />
        <line
          x1="740"
          y1="140"
          x2="740"
          y2="400"
          className="skill-constellation__line skill-constellation__line--flow-soft"
        />

        <line
          x1="260"
          y1="140"
          x2="740"
          y2="400"
          className="skill-constellation__line skill-constellation__line--flow"
        />
        <line
          x1="740"
          y1="140"
          x2="260"
          y2="400"
          className="skill-constellation__line skill-constellation__line--flow"
        />

        {CONSTELLATION_SPARKS.map((spark, idx) => (
          <circle
            key={idx}
            cx={spark.cx}
            cy={spark.cy}
            r={spark.r}
            style={{ '--spark-delay': spark.delay } as CSSProperties}
            className={`skill-constellation__spark ${
              spark.ember ? 'skill-constellation__spark--ember' : ''
            }`}
          />
        ))}

        {/* Packets traveling smoothly from one cluster node to another */}
        {TRAVELING_PACKETS.map((packet, idx) => (
          <g key={idx} className="skill-constellation__packet">
            <circle
              r="7"
              className={
                packet.ember
                  ? 'skill-constellation__packet-halo--ember'
                  : 'skill-constellation__packet-halo--gesso'
              }
            >
              <animateMotion
                dur={packet.dur}
                begin={packet.begin}
                repeatCount="indefinite"
                path={packet.path}
              />
            </circle>
            <circle
              r="3.2"
              className={
                packet.ember
                  ? 'skill-constellation__packet-core--ember'
                  : 'skill-constellation__packet-core--gesso'
              }
            >
              <animateMotion
                dur={packet.dur}
                begin={packet.begin}
                repeatCount="indefinite"
                path={packet.path}
              />
            </circle>
          </g>
        ))}
      </svg>

      {/* Compact 2x2 sphere constellation on tablet/desktop, stacked cleanly on mobile */}
      <div className="relative z-10 grid grid-cols-1 items-center justify-items-center gap-6 md:grid-cols-2 md:gap-x-8 md:gap-y-7">
        {groups.map((group, groupIndex) => {
          const isBottomRow = groupIndex >= 2
          const sphereModifier = SPHERE_CLASSES[group.id] ?? ''

          const rowsMap = new Map<number, string[]>()
          group.items.forEach((skill) => {
            const rowIndex = BUBBLE_SPECS[skill]?.row ?? 0
            const existing = rowsMap.get(rowIndex) ?? []
            existing.push(skill)
            rowsMap.set(rowIndex, existing)
          })
          const rows = Array.from(rowsMap.entries())
            .sort((a, b) => a[0] - b[0])
            .map((entry) => entry[1])

          const headingEl = (
            <header className="flex items-center justify-center gap-2">
              <SparkIcon className="h-3 w-3 shrink-0 text-ember" />
              <h3
                id={`skill-group-${group.id}`}
                className="font-mono-label text-xs font-semibold uppercase tracking-widest text-gesso"
              >
                {group.title}
              </h3>
            </header>
          )

          return (
            <section
              key={group.id}
              aria-labelledby={`skill-group-${group.id}`}
              className="flex flex-col items-center gap-2.5"
            >
              {!isBottomRow && headingEl}

              <div
                style={
                  {
                    '--sphere-delay': `${groupIndex * -1.8}s`,
                  } as CSSProperties
                }
                className={`skill-sphere ${sphereModifier}`}
              >
                <ul
                  aria-label={group.title}
                  className="flex h-full w-full flex-col items-center justify-center gap-2"
                >
                  {rows.map((rowSkills, rowIdx) => (
                    <li key={rowIdx} className="w-full list-none">
                      <ul className="flex items-center justify-center gap-2">
                        {group.id === 'tools-platforms' && rowIdx === 1 && (
                          <li
                            aria-hidden="true"
                            className="skill-orb skill-orb--micro skill-orb--mint"
                          />
                        )}

                        {rowSkills.map((skill, itemIdx) => {
                          const spec = BUBBLE_SPECS[skill] ?? {
                            size: 'md',
                            tone: 'cream',
                            row: rowIdx,
                          }
                          const floatVariant =
                            FLOAT_VARIANTS[
                              (groupIndex * 5 + rowIdx * 3 + itemIdx) %
                                FLOAT_VARIANTS.length
                            ]
                          const orbStyle = {
                            '--float-x': floatVariant.x,
                            '--float-y': floatVariant.y,
                            '--float-duration': floatVariant.duration,
                            '--float-delay': floatVariant.delay,
                          } as CSSProperties

                          return (
                            <li
                              key={skill}
                              style={orbStyle}
                              className={`skill-orb skill-orb--${spec.size} skill-orb--${spec.tone} font-sans`}
                            >
                              <span className="px-1 text-center leading-tight">
                                {skill}
                              </span>
                            </li>
                          )
                        })}

                        {group.id === 'tools-platforms' && rowIdx === 0 && (
                          <li
                            aria-hidden="true"
                            className="skill-orb skill-orb--micro-lg skill-orb--cream"
                          />
                        )}
                      </ul>
                    </li>
                  ))}
                </ul>

                {group.id === 'tools-platforms' && (
                  <SparkIcon className="skill-sphere__corner-spark h-5 w-5 text-ember" />
                )}
              </div>

              {isBottomRow && headingEl}
            </section>
          )
        })}
      </div>
    </div>
  )
}
