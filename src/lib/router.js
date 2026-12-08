import { useState, useEffect } from 'react'

export function parseHash() {
  const h = (window.location.hash || '#/').replace(/^#/, '')
  const [pathPart, queryPart] = h.split('?')
  const segments = (pathPart || '/').split('/').filter(Boolean)
  return { path: pathPart || '/', segments, query: new URLSearchParams(queryPart || '') }
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash)
  useEffect(() => {
    const on = () => {
      setRoute(parseHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export function href(to) {
  return '#' + (to.startsWith('/') ? to : '/' + to)
}