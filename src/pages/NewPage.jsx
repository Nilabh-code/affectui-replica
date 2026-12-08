import { newest, SECTIONS, slugify } from '../lib/items.js'
import ItemCard from '../components/ItemCard.jsx'

export default function NewPage() {
  const fresh = newest(43)
  const groups = SECTIONS.map((sec) => ({
    sec,
    items: fresh.filter((i) => i.section === sec),
  })).filter((g) => g.items.length)

  return (
    <div className="content">
      <section className="hero">
        <h1 className="hero__title">
          Agent-ready UI for AI products – one file each, no dependencies.
        </h1>
      </section>
      {groups.map(({ sec, items }, i) => (
        <section
          key={sec}
          id={'new-' + slugify(sec)}
          className={'library' + (i > 0 ? ' library--next' : '')}
        >
          <h2 className="library__title">
            <span>New {sec.toLowerCase()}</span>
            <span>{items.length}</span>
          </h2>
          <div className="grid">
            {items.map((it) => (
              <ItemCard key={it.slug} item={it} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}