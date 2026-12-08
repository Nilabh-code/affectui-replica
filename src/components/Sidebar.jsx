import { useState } from 'react'
import {
  SECTIONS,
  SECTION_PATH,
  categoriesFor,
  searchItems,
  slugify,
} from '../lib/items.js'
import { usePref, setStyle } from '../lib/prefs.js'
import { href } from '../lib/router.js'
import { StylePicker } from './Picker.jsx'
import {
  LogoMark,
  SearchIcon,
  ChevronIcon,
  SparklesIcon,
  BookIcon,
  TagIcon,
  SectionIcon,
} from './Icons.jsx'

export default function Sidebar({ route, collapsed, onToggle }) {
  const { style } = usePref()
  const [q, setQ] = useState('')
  const results = q.trim() ? searchItems(q).slice(0, 8) : []
  const active = route.segments[0]

  return (
    <aside className="sidebar">
      <div className="sidebar__head">
        <a href="#/" className="logo" aria-label="affectUI home">
          <LogoMark />
          <span className="logo__name">affectUI</span>
        </a>
        <button
          type="button"
          className="icon-btn sidebar__collapse"
          aria-label="Collapse sidebar"
          onClick={onToggle}
        >
          <ChevronIcon />
        </button>
      </div>

      <div className="sidebar-search">
        <label className="sidebar-search__field">
          <SearchIcon />
          <input
            placeholder="Search…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && q.trim()) {
                window.location.hash = '/search?q=' + encodeURIComponent(q.trim())
                setQ('')
              }
            }}
          />
        </label>
        {results.length > 0 && (
          <div className="sidebar-results">
            {results.map((it) => (
              <a key={it.slug} href={href('/item/' + it.slug)} onClick={() => setQ('')}>
                <span className="sidebar-results__name">{it.name}</span>
                <span className="sidebar-results__meta">
                  {it.section} · {it.category}
                  {it.tier === 'Pro' ? ' · Pro' : ''}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="sidebar__scroll">
        <nav className="sidebar__nav" aria-label="Main">
          <a
            className={'nav-link' + (active === 'new' ? ' nav-link--active' : '')}
            href={href('/new')}
          >
            <SparklesIcon /> New
          </a>
          <a
            className={'nav-link' + (active === 'docs' ? ' nav-link--active' : '')}
            href={href('/docs')}
          >
            <BookIcon /> Docs
          </a>
          <a
            className={'nav-link' + (active === 'pricing' ? ' nav-link--active' : '')}
            href={href('/pricing')}
          >
            <TagIcon /> Pricing
          </a>
        </nav>

        <nav className="sections" aria-label="Library sections">
          {SECTIONS.map((sec) => {
            const cats = categoriesFor(sec)
            const isActive = SECTION_PATH[sec] === active
            return (
              <div className="section" key={sec}>
                <div className="section__head">
                  <a
                    href={href('/' + SECTION_PATH[sec])}
                    className={'section__label' + (isActive ? ' section__label--active' : '')}
                  >
                    <SectionIcon name={sec} />
                    <span>{sec}</span>
                  </a>
                </div>
                <div className="section__body">
                  <div className="subnav">
                    {cats.map((c) => (
                      <a key={c} className="subnav-link" href={href('/category/' + slugify(c))}>
                        {c}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </nav>

        <div className="sidebar__style">
          <StylePicker wide value={style} onChange={setStyle} />
        </div>
      </div>
    </aside>
  )
}