import { useState } from 'react'
import LazyPreview from './LazyPreview.jsx'
import { moduleFor } from '../lib/items.js'
import { usePref } from '../lib/prefs.js'
import { SaveIcon, BoltIcon, CopyIcon } from './Icons.jsx'

export default function ItemCard({ item }) {
  const { style } = usePref()
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aui-saved') || '[]').includes(item.slug)
    } catch {
      return false
    }
  })

  const hasClean = item.styles.includes('clean')
  const look = style === 'clean' && hasClean ? 'clean' : 'classic'
  const mod = moduleFor(item, look)
  const cmd = `npx shadcn@latest add https://www.affectui.com/r/${item.slug}.json`

  const toggleSave = () => {
    const next = !saved
    setSaved(next)
    try {
      const list = JSON.parse(localStorage.getItem('aui-saved') || '[]')
      localStorage.setItem(
        'aui-saved',
        JSON.stringify(next ? [...new Set([...list, item.slug])] : list.filter((s) => s !== item.slug)),
      )
    } catch {}
  }

  return (
    <article className="card" id={item.slug}>
      <div className="card__stage">
        <div className="card__preview" data-look={look} aria-hidden="true">
          <LazyPreview module={mod} />
        </div>
        <button
          type="button"
          className="save-btn"
          aria-label={`Save ${item.name}`}
          aria-pressed={saved}
          data-tip="Save"
          onClick={toggleSave}
        >
          <SaveIcon />
        </button>
        <div className="card__badges">
          {item.styles.length > 1 && (
            <span className="card__styles" title="Comes in Classic and Clean">
              {item.styles.length} styles
            </span>
          )}
          {item.tier === 'Pro' && (
            <span className="pro-badge card__pro" title="Part of affectUI Pro – included in this replica">
              <BoltIcon />
            </span>
          )}
        </div>
      </div>
      <div className="card__footer">
        <a href={`#/item/${item.slug}`} className="card__info">
          <h3 className="card__title">{item.name}</h3>
          <p className="card__desc">{item.desc}</p>
        </a>
        <div className="card__actions">
          <button
            type="button"
            className="icon-btn icon-btn--card"
            aria-label={`Copy install command for ${item.name}`}
            title="Copy install command"
            onClick={() => navigator.clipboard?.writeText(cmd)}
          >
            <CopyIcon />
          </button>
        </div>
      </div>
    </article>
  )
}