import { useEffect, useMemo, useState } from 'react'
import { BY_SLUG, SECTION_PATH, moduleFor, slugify, cap } from '../lib/items.js'
import { usePref } from '../lib/prefs.js'
import { href } from '../lib/router.js'
import { renderDoc } from '../lib/markdown.js'
import LazyPreview from '../components/LazyPreview.jsx'
import {
  SaveIcon,
  BoltIcon,
  CopyIcon,
  SunIcon,
  MoonIcon,
  EyeIcon,
  CodeIcon,
  ResetIcon,
} from '../components/Icons.jsx'

const DOCS = import.meta.glob('../docs/references/items/*.md?raw')
const SRCS = import.meta.glob('../source/*.tsx?raw')
const MODS = import.meta.glob('../items/*.js?raw')

export default function ItemPage({ slug }) {
  const item = BY_SLUG[slug]
  const { style: globalStyle } = usePref()
  const [style, setStyle] = useState(null)
  const [theme, setTheme] = useState('light')
  const [tab, setTab] = useState('preview')
  const [saved, setSaved] = useState(false)
  const [md, setMd] = useState('')
  const [code, setCode] = useState('')

  useEffect(() => {
    setStyle(null)
    setTheme('light')
    setTab('preview')
  }, [slug])

  const effStyle = style || (item && item.styles.includes(globalStyle) ? globalStyle : 'classic')

  const docKey =
    item && effStyle === 'clean' && item.styles.includes('clean') ? slug + '-clean' : slug
  const docLoader = item ? DOCS[`../docs/references/items/${docKey}.md`] : null
  const mod = item ? moduleFor(item, effStyle) : null
  const srcLoader = item ? SRCS[`../source/${slug}.tsx`] || MODS[`../${mod}?raw`] : null

  useEffect(() => {
    let on = true
    if (docLoader) docLoader().then((m) => on && setMd(m.default || ''))
    else setMd('')
    return () => {
      on = false
    }
  }, [docLoader])

  useEffect(() => {
    let on = true
    if (srcLoader) srcLoader().then((m) => on && setCode(m.default || ''))
    return () => {
      on = false
    }
  }, [srcLoader])

  const sections = useMemo(() => renderDoc(md), [md])

  if (!item) {
    return (
      <div className="content">
        <p className="doc__p">
          No item called "{slug}". <a href="#/components">Browse the library</a>.
        </p>
      </div>
    )
  }

  const cmd = `npx shadcn@latest add https://www.affectui.com/r/${item.slug}.json`
  const toggleSave = () => {
    const next = !saved
    setSaved(next)
    try {
      const list = JSON.parse(localStorage.getItem('aui-saved') || '[]')
      localStorage.setItem(
        'aui-saved',
        JSON.stringify(
          next ? [...new Set([...list, item.slug])] : list.filter((s) => s !== item.slug),
        ),
      )
    } catch {}
  }

  return (
    <div className="content content--doc">
      <div className="doc">
        <article className="doc__article">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href={href('/' + SECTION_PATH[item.section])}>{item.section}</a>
            <span aria-hidden="true">/</span>
            <a href={href('/category/' + slugify(item.category))}>{item.category}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{item.name}</span>
          </nav>

          <header className="doc__header">
            <div>
              <h1 className="doc__title">
                {item.name}
                {item.tier === 'Pro' && (
                  <span className="pro-badge" title="Part of affectUI Pro – included in this replica">
                    <BoltIcon /> Pro
                  </span>
                )}
              </h1>
              <p className="doc__lead">{item.desc}</p>
              <div className="doc__install">
                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={() => navigator.clipboard?.writeText(cmd)}
                  title="Copy install command"
                >
                  <CopyIcon />
                  <code>npx shadcn@latest add https://www.affectui.com/r/{item.slug}.json</code>
                </button>
                <button
                  type="button"
                  className={'save-btn save-btn--label' + (saved ? ' save-btn--on' : '')}
                  aria-pressed={saved}
                  onClick={toggleSave}
                >
                  <SaveIcon />
                  <span>{saved ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </header>

          <section className="doc__section doc__section--preview">
            <div className="preview-bar">
              <div className="segmented" role="tablist" aria-label={`${item.name} view`}>
                <button role="tab" aria-selected={tab === 'preview'} onClick={() => setTab('preview')}>
                  <EyeIcon />
                  <span className="preview-bar__tab-label">Preview</span>
                </button>
                <button role="tab" aria-selected={tab === 'code'} onClick={() => setTab('code')}>
                  <CodeIcon />
                  <span className="preview-bar__tab-label">Code</span>
                </button>
              </div>
              <div className="preview-bar__end">
                <div className="preview-bar__controls">
                  <div className="preview-bar__sets">
                    {item.styles.length > 1 && (
                      <div className="preview-bar__set">
                        <span className="preview-bar__set-label">Style</span>
                        <div className="stage__theme" role="radiogroup" aria-label="Component style">
                          {item.styles.map((s) => (
                            <button
                              key={s}
                              type="button"
                              role="radio"
                              aria-checked={effStyle === s}
                              aria-label={`${cap(s)} style`}
                              data-tip={`${cap(s)} style`}
                              className="stage__theme-btn stage__theme-btn--text"
                              onClick={() => setStyle(s)}
                            >
                              {cap(s)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="preview-bar__set">
                      <span className="preview-bar__set-label">Theme</span>
                      <div className="stage__theme" role="radiogroup" aria-label="Preview theme">
                        <button
                          type="button"
                          role="radio"
                          aria-checked={theme !== 'dark'}
                          aria-label="Light theme"
                          data-tip="Light"
                          className="stage__theme-btn"
                          onClick={() => setTheme('light')}
                        >
                          <SunIcon />
                        </button>
                        <button
                          type="button"
                          role="radio"
                          aria-checked={theme === 'dark'}
                          aria-label="Dark theme"
                          data-tip="Dark"
                          className="stage__theme-btn"
                          onClick={() => setTheme('dark')}
                        >
                          <MoonIcon />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="preview-bar__sep" aria-hidden="true" />
                <button
                  type="button"
                  className="stage__theme-btn"
                  aria-label="Reset preview"
                  data-tip="Reset"
                  onClick={() => {
                    setStyle(null)
                    setTheme('light')
                    setTab('preview')
                  }}
                >
                  <ResetIcon />
                </button>
              </div>
            </div>

            {tab === 'preview' ? (
              <div className="stage" data-theme={theme === 'dark' ? 'dark' : undefined}>
                <div className="stage__look" data-look={effStyle}>
                  <LazyPreview module={mod} key={mod} />
                </div>
              </div>
            ) : (
              <div className="stage">
                <div className="stage__look stage__look--code">
                  <pre className="doc__code">
                    <code>{code}</code>
                  </pre>
                  {item.tier === 'Pro' && (
                    <p className="doc__note">
                      Formatted from affectUI's shipped build – the Pro ZIP includes the original
                      .tsx files.
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>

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