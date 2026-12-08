import { searchItems } from '../lib/items.js'
import ItemCard from '../components/ItemCard.jsx'

export default function SearchPage({ q }) {
  const results = searchItems(q)
  return (
    <div className="content">
      <section className="hero">
        <h1 className="hero__title">Search: "{q}"</h1>
      </section>
      {results.length ? (
        <section className="library">
          <h2 className="library__title">
            <span>Results</span>
            <span>{results.length}</span>
          </h2>
          <div className="grid">
            {results.map((it) => (
              <ItemCard key={it.slug} item={it} />
            ))}
          </div>
        </section>
      ) : (
        <section className="library">
          <p className="doc__p">
            Nothing found for "{q}". Try "agent", "chat", "approval" or "onboarding".
          </p>
        </section>
      )}
    </div>
  )
}