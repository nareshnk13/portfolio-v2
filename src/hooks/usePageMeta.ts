import { useEffect } from 'react'

export interface PageMetaOptions {
  title: string
  description: string
  robots?: string
  ogType?: 'website' | 'profile'
  structuredData?: Record<string, unknown>
}

const JSON_LD_SCRIPT_ID = 'route-structured-data'

function upsertMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
) {
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attributeName}="${attributeValue}"]`,
  )

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attributeName, attributeValue)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

/**
 * Updates browser tab title, meta description, robots directive,
 * Open Graph / Twitter metadata, and optional route-level JSON-LD.
 */
export function usePageMeta({
  title,
  description,
  robots = 'index, follow',
  ogType = 'website',
  structuredData,
}: PageMetaOptions) {
  const serializedStructuredData = structuredData
    ? JSON.stringify(structuredData)
    : null

  useEffect(() => {
    document.title = title

    upsertMetaTag('name', 'description', description)
    upsertMetaTag('name', 'robots', robots)
    upsertMetaTag('property', 'og:type', ogType)
    upsertMetaTag('property', 'og:title', title)
    upsertMetaTag('property', 'og:description', description)
    upsertMetaTag('name', 'twitter:title', title)
    upsertMetaTag('name', 'twitter:description', description)

    const existingScript = document.getElementById(JSON_LD_SCRIPT_ID)

    if (serializedStructuredData) {
      const scriptEl =
        existingScript instanceof HTMLScriptElement
          ? existingScript
          : document.createElement('script')

      scriptEl.id = JSON_LD_SCRIPT_ID
      scriptEl.type = 'application/ld+json'
      scriptEl.textContent = serializedStructuredData

      if (!scriptEl.parentNode) {
        document.head.appendChild(scriptEl)
      }
    } else if (existingScript) {
      existingScript.remove()
    }
  }, [title, description, robots, ogType, serializedStructuredData])
}
