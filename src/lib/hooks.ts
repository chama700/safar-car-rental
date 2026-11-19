import { useEffect, useState } from 'react'

export function useMediaQuery(query: string) {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false)
  const [matches, setMatches] = useState(get)
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export const useIsMobile = () => useMediaQuery('(max-width: 860px)')
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine)')

/** Lock page scroll (used by drawers, menus, lightboxes). */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    const lenis = window.__lenis
    lenis?.stop()
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
      lenis?.start()
    }
  }, [locked])
}

export function useKey(key: string, handler: (e: KeyboardEvent) => void, active = true) {
  useEffect(() => {
    if (!active) return
    const fn = (e: KeyboardEvent) => {
      if (e.key === key) handler(e)
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [key, handler, active])
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — SAFAR Grand Touring Maroc` : 'SAFAR — Grand Touring Maroc'
  }, [title])
}
