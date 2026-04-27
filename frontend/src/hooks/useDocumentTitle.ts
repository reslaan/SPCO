import { useEffect } from 'react'

const SUFFIX_EN = 'SPCO Logistics'
const SUFFIX_AR = 'سبكو للخدمات اللوجستية'

/**
 * Sets `document.title` to `"<title> · SPCO Logistics"` while the component
 * is mounted, and restores the previous title on unmount.
 *
 * @param title  The page-specific portion of the title.
 * @param isAr   Whether to use the Arabic suffix.
 */
export function useDocumentTitle(title: string, isAr = false) {
  useEffect(() => {
    const prev = document.title
    document.title = `${title} · ${isAr ? SUFFIX_AR : SUFFIX_EN}`
    return () => { document.title = prev }
  }, [title, isAr])
}
