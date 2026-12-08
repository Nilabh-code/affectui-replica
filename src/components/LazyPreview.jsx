import { useState, useEffect, useRef, Suspense, lazy } from 'react'

const itemMods = import.meta.glob('../items/*.js')

// IntersectionObserver-gated lazy mount of one affectUI item module.
// `module` is a repo-relative path like "items/agent-activity-log.js".
export default function LazyPreview({ module, className }) {
  const [vis, setVis] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setVis(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVis(true)
            io.disconnect()
          }
        }
      },
      { rootMargin: '400px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const holder = (inner) => (
    <div ref={ref} className={'lazy-preview' + (className ? ' ' + className : '')}>
      {inner}
    </div>
  )

  if (!vis) return holder(null)
  const loader = itemMods['../' + module]
  if (!loader) return holder(null)
  const Comp = lazy(loader)
  return holder(
    <Suspense fallback={null}>
      <Comp />
    </Suspense>,
  )
}