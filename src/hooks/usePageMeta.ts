import { useEffect } from 'react'
import {
  buildCanonicalUrl,
  OG_IMAGE_ALT,
  OG_IMAGE_URL,
  SITE_NAME,
} from '../data/seo'

export interface PageMetaOptions {
  title: string
  description: string
  canonicalPath?: string
  robots?: string
  ogType?: 'website' | 'profile'
  ogImage?: string
  ogImageAlt?: string
  structuredData?: Record<string, unknown>
}

const JSON_LD_SCRIPT_ID = 'route-structured-data'

function upsertMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
  content: string,
) {
  const existingTags = Array.from(
    document.querySelectorAll<HTMLMetaElement>(
      `meta[${attributeName}="${attributeValue}"]`,
    ),
  )

  const primaryTag = existingTags[0] ?? document.createElement('meta')
  primaryTag.setAttribute(attributeName, attributeValue)
  primaryTag.setAttribute('content', content)

  if (!primaryTag.parentNode) {
    document.head.appendChild(primaryTag)
  }

  // Remove any accidental duplicate meta tags with the same key
  existingTags.slice(1).forEach((duplicate) => duplicate.remove())
}

function removeMetaTag(
  attributeName: 'name' | 'property',
  attributeValue: string,
) {
  document
    .querySelectorAll<HTMLMetaElement>(
      `meta[${attributeName}="${attributeValue}"]`,
    )
    .forEach((node) => node.remove())
}

function syncCanonicalLink(canonicalUrl: string | null) {
  const existingLinks = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  )

  if (!canonicalUrl) {
    existingLinks.forEach((link) => link.remove())
    return
  }

  const primaryLink = existingLinks[0] ?? document.createElement('link')
  primaryLink.setAttribute('rel', 'canonical')
  primaryLink.setAttribute('href', canonicalUrl)

  if (!primaryLink.parentNode) {
    document.head.appendChild(primaryLink)
  }

  // Ensure no duplicate canonical tags exist in <head>
  existingLinks.slice(1).forEach((duplicate) => duplicate.remove())
}

/**
 * Updates browser tab title, canonical URL, meta description, robots directive,
 * Open Graph / Twitter metadata, and optional route-level JSON-LD.
 */
export function usePageMeta({
  title,
  description,
  canonicalPath,
  robots = 'index, follow',
  ogType = 'website',
  ogImage = OG_IMAGE_URL,
  ogImageAlt = OG_IMAGE_ALT,
  structuredData,
}: PageMetaOptions) {
  const canonicalUrl = canonicalPath ? buildCanonicalUrl(canonicalPath) : null
  const serializedStructuredData = structuredData
    ? JSON.stringify(structuredData)
    : null

  useEffect(() => {
    document.title = title

    syncCanonicalLink(canonicalUrl)

    upsertMetaTag('name', 'description', description)
    upsertMetaTag('name', 'robots', robots)
    upsertMetaTag('property', 'og:type', ogType)
    upsertMetaTag('property', 'og:site_name', SITE_NAME)
    upsertMetaTag('property', 'og:title', title)
    upsertMetaTag('property', 'og:description', description)
    upsertMetaTag('property', 'og:image', ogImage)
    upsertMetaTag('property', 'og:image:width', '1200')
    upsertMetaTag('property', 'og:image:height', '630')
    upsertMetaTag('property', 'og:image:alt', ogImageAlt)

    if (canonicalUrl) {
      upsertMetaTag('property', 'og:url', canonicalUrl)
    } else {
      removeMetaTag('property', 'og:url')
    }

    upsertMetaTag('name', 'twitter:card', 'summary_large_image')
    upsertMetaTag('name', 'twitter:title', title)
    upsertMetaTag('name', 'twitter:description', description)
    upsertMetaTag('name', 'twitter:image', ogImage)
    upsertMetaTag('name', 'twitter:image:alt', ogImageAlt)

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
  }, [
    title,
    description,
    canonicalUrl,
    robots,
    ogType,
    ogImage,
    ogImageAlt,
    serializedStructuredData,
  ])
}
