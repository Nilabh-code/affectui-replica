import { BY_SLUG, SECTION_PATH, cap } from '../lib/items.js'
import { usePref, setTheme } from '../lib/prefs.js'
import { href } from '../lib/router.js'
import { SunIcon, MoonIcon, StarIcon, MenuIcon } from './Icons.jsx'

function topbarName(route) {
  const [a, b] = route.segments
  if (a === 'item') return BY_SLUG[b]?.name || 'affectUI'
  if (a === 'category') return cap(String(b || '').replace(/-/g, ' '))
  if (a && SECTION_PATH[cap(a)]) return cap(a)
  if (a === 'new') return 'New'
  if (a === 'docs') return 'Docs'
  if (a === 'pricing') return 'Pricing'
  if (a === 'search') return 'Search'
  return 'affectUI'
}

export default function Topbar({ route, onMenu }) {
  const { theme } = usePref()
  return (
    <header className="topbar">
      <button type="button" className="icon-btn topbar__menu" aria-label="Toggle sidebar" onClick={onMenu}>
        <MenuIcon />
      </button>
      <span className="topbar__name">{topbarName(route)}</span>
      <div className="topbar__links">
        <div className="theme-switch theme-switch--top" role="radiogroup" aria-label="Theme">
          <button
            role="radio"
            aria-checked={theme !== 'dark'}
            aria-label="Light theme"
            className="icon-btn"
            onClick={() => setTheme('light')}
          >
            <SunIcon />
          </button>
          <button
            role="radio"
            aria-checked={theme === 'dark'}
            aria-label="Dark theme"
            className="icon-btn"
            onClick={() => setTheme('dark')}
          >
            <MoonIcon />
          </button>
        </div>
        <a
          className="btn btn--secondary topbar__github"
          href="https://github.com/flohoeller/affectui"
          target="_blank"
          rel="noreferrer"
          title="flohoeller/affectui on GitHub"
        >
          <StarIcon /> 1.2k
        </a>
        <a className="btn btn--secondary" href={href('/pricing')}>
          Get Pro
        </a>
        <button type="button" className="btn btn--secondary topbar__login">
          Log In
        </button>
      </div>
    </header>
  )
}