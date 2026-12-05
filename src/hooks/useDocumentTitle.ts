import { useEffect } from 'react'

/**
 * Updates the browser tab title and meta description for the current route.
 */
export function useDocumentTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title

    if (!description) return

    let metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )

    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.name = 'description'
      document.head.appendChild(metaDescription)
    }

    metaDescription.content = description
  }, [title, description])
}
