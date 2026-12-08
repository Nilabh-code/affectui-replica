import { SECTIONS, SECTION_PATH, sectionItems, categoryItems, cap, slugify } from '../lib/items.js'
import { usePref, setStyle } from '../lib/prefs.js'
import { href } from '../lib/router.js'
import ItemCard from '../components/ItemCard.jsx'
import { StylePicker, SectionPicker } from '../components/Picker.jsx'
import { SparklesIcon } from '../components/Icons.jsx'

export default function LibraryPage({ section, category }) {
  const { style } = usePref()

  if (category) {
    const items = categoryItems(category)
    return (
      <div className="content">
        <section className="hero">
          <h1 className="hero__title">
            Agent-ready UI for AI products – one file each, no dependencies.
          </h1>
        </section>
        <section className="library" id={'category-' + category}>
          <h2 className="library__title">
            <span>{cap(String(category).replace(/-/g, ' '))}</span>
            <span>{items.length}</span>
          </h2>
          <div className="grid">
            {items.map((it) => (
              <ItemCard key={it.slug} item={it} />
            ))}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="content">
      <section className="hero">
        <h1 className="hero__title">
          Agent-ready UI for AI products – one file each, no dependencies.
        </h1>
      </section>
      <nav className="lib-tabs" aria-label="Library sections">
        <div className="lib-tabs__row">
          <div className="lib-pickers">
            <a className="lib-new" href={href('/new')}>
              <SparklesIcon />
              New
              <span className="lib-new__count">43</span>
            </a>
            <SectionPicker
              value={section || 'all'}
              onPick={(v) => {
                window.location.hash = '/' + (v === 'all' ? section || 'components' : v)
              }}
            />
            <StylePicker value={style} onChange={setStyle} />
          </div>
        </div>
      </nav>
      {SECTIONS.map((sec, i) => {
        const items = sectionItems(sec)
        return (
          <section
            key={sec}
            id={SECTION_PATH[sec]}
            className={'library' + (i > 0 ? ' library--next' : '')}
          >
            <h2 className="library__title">
              <a href={href('/' + SECTION_PATH[sec])}>{sec}</a>
              <span>{items.length}</span>
            </h2>
            <div className="grid">
              {items.map((it) => (
                <ItemCard key={it.slug} item={it} />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}