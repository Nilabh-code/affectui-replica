import raw from '../data/items.json'

export const ITEMS = raw
export const SECTIONS = ['Components', 'Screens', 'Blocks', 'Illustrations', 'Motion']
export const SECTION_PATH = {
  Components: 'components',
  Screens: 'screens',
  Blocks: 'blocks',
  Illustrations: 'illustrations',
  Motion: 'motion',
}

export const BY_SLUG = Object.fromEntries(ITEMS.map((i) => [i.slug, i]))

export function ordered(items) {
  return [...items].sort((a, b) => (a.order ?? 9999) - (b.order ?? 9999))
}

export function sectionItems(section) {
  return ordered(ITEMS.filter((i) => i.section === section))
}

export function categoriesFor(section) {
  return [...new Set(sectionItems(section).map((i) => i.category))].sort()
}

export function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function cap(s) {
  return s ? s[0].toUpperCase() + s.slice(1) : s
}

export function categoryItems(catSlug) {
  const name = String(catSlug).replace(/-/g, ' ').toLowerCase()
  return ordered(ITEMS.filter((i) => i.category.toLowerCase() === name))
}

export function searchItems(q) {
  const s = String(q).trim().toLowerCase()
  if (!s) return []
  return ITEMS.filter((i) =>
    `${i.name} ${i.desc} ${i.category} ${i.section}`.toLowerCase().includes(s),
  ).sort((a, b) => {
    const ai = a.name.toLowerCase().indexOf(s)
    const bi = b.name.toLowerCase().indexOf(s)
    return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi) || a.name.localeCompare(b.name)
  })
}

export function newest(n = 43) {
  return [...ITEMS]
    .sort((a, b) => String(b.added || '').localeCompare(String(a.added || '')))
    .slice(0, n)
}

export function moduleFor(item, style) {
  if (style === 'clean' && item.clean_module) return item.clean_module
  return item.module
}