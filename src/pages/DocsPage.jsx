import { useEffect, useState } from 'react'
import { renderDoc } from '../lib/markdown.js'
import { href } from '../lib/router.js'

const DOCS = import.meta.glob('../docs/*.md?raw')

const FILES = [
  {
    key: 'introduction',
    title: 'Introduction',
    paths: ['../docs/INSTRUCTIONS.md', '../docs/checklist.md'],
  },
  {
    key: 'design-system',
    title: 'Design System',
    paths: ['../docs/theming.md', '../docs/SKILL.md'],
  },
  {
    key: 'skill',
    title: 'Agent Skill',
    paths: ['../docs/SKILL.md', '../docs/checklist.md'],
  },
]

function loaderFor(paths) {
  for (const p of paths) if (DOCS[p]) return DOCS[p]
  return null
}

export default function DocsPage({ doc }) {
  const active = FILES.find((f) => f.key === doc) || FILES[0]
  const loader = loaderFor(active.paths)
  const [md, setMd] = useState('')

  useEffect(() => {
    let on = true
    if (loader) loader().then((m) => on && setMd(m.default || ''))
    else setMd('')
    return () => {
      on = false
    }
  }, [loader])

  const sections = renderDoc(md)

  return (
    <div className="content content--doc">
      <div className="doc">
        <article className="doc__article">
          <nav className="docs-nav" aria-label="Docs">
            {FILES.map((f) => (
              <a
                key={f.key}
                href={href('/docs/' + f.key)}
                className={f.key === active.key ? 'docs-nav__on' : undefined}
              >
                {f.title}
              </a>
            ))}
          </nav>
          <header className="doc__header">
            <div>
              <h1 className="doc__title">{active.title}</h1>
              <p className="doc__lead">
                Docs shipped with the affectUI agent skill – rendered from the same markdown your
                coding agent reads.
              </p>
            </div>
          </header>
          {sections.map((s) => (
            <section className="doc__section" key={s.title}>
              <h2 className="doc__h2">{s.title}</h2>
              <div dangerouslySetInnerHTML={{ __html: s.body }} />
            </section>
          ))}
          <footer className="doc__footer">
            <span>
              affectUI · 175 components · 58 screens · 16 blocks · 31 illustrations · 11 motion
              effects
            </span>
          </footer>
        </article>
      </div>
    </div>
  )
}