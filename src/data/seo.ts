export const SITE_URL = 'https://portfolio-v2-e81.pages.dev'
export const SITE_NAME = 'K Naresh Kumar — Portfolio'
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`
export const OG_IMAGE_ALT =
  'K Naresh Kumar — Software Development and Networking Portfolio'

export const WEBSITE_ID = `${SITE_URL}/#website`
export const PERSON_ID = `${SITE_URL}/#person`

export function buildCanonicalUrl(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`
  return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`
}
