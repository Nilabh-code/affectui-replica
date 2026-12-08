import LazyPreview from '../components/LazyPreview.jsx'
import { BY_SLUG, ITEMS } from '../lib/items.js'
import { usePref, setTheme } from '../lib/prefs.js'
import { href } from '../lib/router.js'
import { LogoMark, SunIcon, MoonIcon, StarIcon } from '../components/Icons.jsx'

const FEATURED = [
  'agent-activity-log',
  'agent-board',
  'agent-tree',
  'agent-inbox',
  'trace-waterfall',
  'agent-checkpoints',
]

const QUOTES = [
  {
    brand: 'OpenRouter',
    name: 'Matt Apperson',
    quote: [
      'I normally cringe at paid component libraries.',
      'But these feel truly innovative.',
    ],
  },
  {
    brand: 'Toolfolio',
    name: 'dudu',
    quote: [
      'I described what I needed and the right piece landed as one file.',
      'No bundle to fight, nothing to uninstall.',
    ],
  },
  {
    brand: 'GitBook',
    name: 'Viktor Renkema',
    quote: [
      'Real code I can read and change.',
      'Every screen feels like it was drawn for our product.',
    ],
  },
]

const FAQ = [
  [
    'What is affectUI?',
    'A library of hand-designed React components, blocks, illustrations and motion effects. Every piece is one file you copy into your project and own from then on.',
  ],
  [
    'Do I need Tailwind or another UI library?',
    'No. Each piece only imports from React and brings its own styles, so it works in any React setup – with or without Tailwind.',
  ],
  [
    'How do I install a component?',
    'Copy the file from the site, or install it with the shadcn CLI. Either way you end up with a single TSX file in your project.',
  ],
  [
    'Does it work with Claude Code, Cursor or Codex?',
    'Yes. Connect the affectUI MCP server once, or point your agent at affectui.com/llms.txt – or use the Copy prompt bar on any page.',
  ],
  [
    'Does it work in light and dark mode?',
    'Yes. Every piece follows your theme, and motion respects the reduced-motion setting of your visitors.',
  ],
  [
    'What is free and what is Pro?',
    '75 items are free to copy and keep. Pro unlocks every item with source and all future updates – you pay once, there is no subscription.',
  ],
  [
    'Can I use it in client projects?',
    'Yes. Pro includes a commercial license for unlimited projects, for you and your clients.',
  ],
]

function FeaturedCard({ slug }) {
  const item = BY_SLUG[slug]
  if (!item) return null
  return (
    <a className="lp-lib__card" href={href('/item/' + slug)}>
      <div className="card__preview" aria-hidden="true">
        <LazyPreview module={item.module} />
      </div>
      <h3>{item.name}</h3>
    </a>
  )
}

function BaApp() {
  const rows = [
    ['Working', '11h 28m', '34%', 34],
    ['Tool calls', '9h 12m', '27%', 27],
    ['Waiting on you', '8h 41m', '26%', 26],
    ['Idle', '4h 39m', '14%', 14],
  ]
  return (
    <div className="ba-agent__app">
      <div className="ba-agent__bar">
        <span className="ba-agent__crumb">
          Acme / <b>Dashboard</b>
        </span>
        <span className="ba-agent__avatar" />
      </div>
      <div className="ba-stats">
        <div className="ba-stats__head">
          <b>Agent time this week</b>
          <span className="ba-stats__total">34h 00m</span>
        </div>
        {rows.map(([label, time, pct, w]) => (
          <div className="ba-stats__row" key={label}>
            <span className="ba-stats__label">{label}</span>
            <span className="ba-stats__bar">
              <i style={{ width: w + '%' }} />
            </span>
            <span className="ba-stats__time">{time}</span>
            <span className="ba-stats__pct">{pct}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function HomePage() {
  const { theme } = usePref()
  const composer = BY_SLUG['chat-composer']
  const screens = ITEMS.filter((i) => i.section === 'Screens')
    .slice(0, 3)
    .map((i) => i.slug)

  return (
    <>
      <header className="lp-nav">
        <div className="lp-nav__left">
          <a href="#/" className="logo lp-nav__logo" aria-label="affectUI home">
            <LogoMark />
            <span className="logo__name">affectUI</span>
          </a>
          <nav className="lp-nav__links" aria-label="Main">
            <a href={href('/components')}>Library</a>
            <a href={href('/docs')}>Docs</a>
            <a href={href('/pricing')}>Pricing</a>
          </nav>
        </div>
        <div className="lp-nav__right">
          <div className="theme-switch" role="radiogroup" aria-label="Theme">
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
            className="btn btn--secondary"
            href="https://github.com/flohoeller/affectui"
            target="_blank"
            rel="noreferrer"
          >
            <StarIcon /> 1.2k
          </a>
          <button type="button" className="btn btn--secondary">
            Log In
          </button>
          <a className="btn btn--primary" href={href('/components')}>
            Browse library
          </a>
        </div>
      </header>

      <main className="skip-target">
        <section className="lp-hero2">
          <div className="lp-hero2__copy">
            <a className="lp-hero2__eyebrow" href={href('/components')}>
              <span className="lp-hero2__new">75 free</span>
              290+ components, screens &amp; blocks
              <span className="lp-hero2__more">, screens &amp; blocks</span>
              <span aria-hidden="true"> →</span>
            </a>
            <h1 className="lp-hero2__title">UI for AI agents</h1>
            <p className="lp-hero2__sub">
              React components for agent runs, tool calls, approvals and chat.
            </p>
            <div className="lp-hero__ctas">
              <a className="btn btn--primary lp-btn lp-btn--lg" href={href('/components')}>
                Browse library
              </a>
              <a className="btn btn--secondary lp-btn lp-btn--lg" href={href('/docs')}>
                Get started
              </a>
            </div>
          </div>
          <div className="lp-show" data-side="left">
            <div className="lp-show__stage">
              <div className="lp-show__main">
                {composer && <LazyPreview module={composer.module} />}
              </div>
            </div>
          </div>
          <div className="lp-trust">
            <span>Used by developers at</span>
            <div className="lp-trust__names">
              <span>OpenRouter</span>
              <span>Combinator</span>
              <span>Beacons</span>
            </div>
          </div>
        </section>

        <section className="lp-section lp-section--library">
          <div className="lp-lib__head">
            <h2 className="lp-lead">
              Agents first,
              <br />
              the rest of your app too
            </h2>
            <p className="lp-lib__sub">
              Live interfaces for agents at work – trees, inboxes, traces and approvals – plus the
              screens, blocks and motion around them. One file each, yours to change.
            </p>
          </div>
          <div className="lp-lib">
            {FEATURED.map((s) => (
              <FeaturedCard key={s} slug={s} />
            ))}
          </div>
        </section>

        <section className="rcards" aria-label="What customers say">
          <div className="rcards__row">
            {QUOTES.map((q) => (
              <figure
                className="rcards__card"
                key={q.brand}
                data-brand={q.brand.toLowerCase()}
                data-open="true"
              >
                <blockquote className="rcards__quote">
                  {q.quote.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < q.quote.length - 1 && <br />}
                    </span>
                  ))}
                </blockquote>
                <figcaption className="rcards__person">
                  <span className="rcards__who">
                    <span className="rcards__logo" aria-label={q.brand}>
                      {q.brand[0]}
                    </span>
                    <span className="rcards__rule" />
                    <span className="rcards__names">
                      <strong>{q.name}</strong>
                      <span>{q.brand}</span>
                    </span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="lp-section lp-section--library lp-screens">
          <div className="lp-lib__head">
            <h2 className="lp-lead">
              Complete screens,
              <br />
              not just parts
            </h2>
            <p className="lp-lib__sub">
              Whole app screens – chat, workflows, agent runs and boards – built from the same
              pieces. Every one is live: click around, then drop it into your app.
            </p>
          </div>
          <div className="lp-lib">
            {screens.map((s) => (
              <FeaturedCard key={s} slug={s} />
            ))}
          </div>
        </section>

        <section className="lp-cta">
          <div className="lp-cta__card">
            <div className="lp-cta__inner">
              <div className="lp-cta__copy">
                <h2>Every screen, ready to ship</h2>
                <p>
                  Lifetime access to all Pro screens, components and blocks. Pay once, get every
                  update.
                </p>
              </div>
              <div className="lp-cta__actions">
                <a className="btn btn--primary lp-btn lp-btn--lg" href={href('/pricing')}>
                  Get Pro – $179 once
                </a>
                <a className="btn btn--secondary lp-btn" href={href('/screens')}>
                  Browse screens
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-ab">
          <div className="lp-lib__head">
            <h2 className="lp-lead">Built for agents, code you own</h2>
            <p className="lp-lib__sub">
              Connect once and your agent finds and adds the right piece. Each one lands as a
              single React file – yours to change, light and dark built in.
            </p>
          </div>
          <div className="lp-ab__grid">
            <div className="lp-ab__card lp-ab__card--wide">
              <div className="ba-agent">
                <div className="ba-agent__window">
                  <div className="ba-agent__side">
                    <div className="ba-agent__head">
                      <span className="ba-agent__mark">
                        <i data-on="" />
                        <i data-on="" />
                        <i />
                        <i />
                      </span>
                      <b>Assistant</b>
                    </div>
                    <div className="ba-agent__thread">
                      <p className="ba-agent__you">Add an onboarding checklist to the dashboard</p>
                      <div className="ba-agent__answer">
                        <span className="ba-agent__status">Searching the library…</span>
                        <div className="ba-agent__done">
                          <span className="ba-agent__used">Used 3 tools</span>
                          <p className="ba-agent__reply">
                            Added the <b>Progress Tracker</b> above your charts. It follows your
                            theme.
                          </p>
        </div>
                      </div>
                    </div>
                  </div>
                  <BaApp />
                </div>
              </div>
            </div>
            <div className="lp-ab__card">
              <div className="ba-mini">
                <div className="ba-mini__prompt">
                  <span className="ba-mini__dot" />
                  Add a progress tracker to my dashboard
                </div>
              </div>
              <div className="ba-card__copy">
                <h3>Your agent finds and adds the right piece</h3>
                <p>Ask in plain words – it searches, reads the docs and installs it for you.</p>
              </div>
            </div>
            <div className="lp-ab__card">
              <pre className="ba-mini__code">{`{
  "mcpServers": {
    "affectui": {
      "url": "https://www.affectui.com/api/mcp"
    }
  }
}`}</pre>
              <div className="ba-card__copy">
                <h3>Connect in one line, any MCP client</h3>
                <p>Claude Code, Cursor, VS Code, Codex – no key needed for the free pieces.</p>
              </div>
            </div>
            <div className="lp-ab__card">
              <div className="ba-term">
                <div className="ba-term__bar">
                  <i />
                  <i />
                  <i />
                  <span>Terminal</span>
                </div>
                <div className="ba-term__cmd">
                  <span>$</span> npx shadcn add tooltip
                </div>
                <div className="ba-term__file">tooltip.tsx</div>
                <pre className="ba-term__code">{`1  import { useState } from "react";
2
3  export function Tooltip({ label, children }) {
4    const [open, setOpen] = useState(false);
5    return (
6      <span className="tip" onMouseEnter={() => setOpen(true)}>
7        {children}
8        {open && <span className="tip__bubble">{label}</span>}
9      </span>
10    );
11  }`}</pre>
              </div>
              <div className="ba-card__copy">
                <h3>One command, one file</h3>
                <p>Install with the shadcn CLI or copy it. One TSX file, styles included.</p>
              </div>
            </div>
            <div className="lp-ab__card">
              <div className="ba-edit">
                <div className="ba-edit__controls">
                  <span className="ba-edit__chip ba-edit__chip--on">Primary</span>
                  <span className="ba-edit__swatch" style={{ background: '#0060e2' }} />
                  <span className="ba-edit__hex">#0060E2</span>
                  <span className="ba-edit__chip">Radius</span>
                  <span className="ba-edit__hex">6px</span>
                </div>
                <div className="ba-edit__preview">
                  <span className="ba-edit__button" style={{ background: '#0060e2' }}>
                    Button
                  </span>
                  <span className="ba-edit__ghost">Cancel</span>
                </div>
              </div>
              <div className="ba-card__copy">
                <h3>Yours to change</h3>
                <p>Plain React and CSS variables. Change a radius or a color, keep the rest.</p>
              </div>
            </div>
            <div className="lp-ab__card">
              <div className="ba-theme">
                <div className="ba-theme__half ba-theme__half--light">
                  <span className="ba-theme__btn" />
                  <span className="ba-theme__line" />
                  <span className="ba-theme__line ba-theme__line--short" />
                </div>
                <div className="ba-theme__half ba-theme__half--dark">
                  <span className="ba-theme__btn" />
                  <span className="ba-theme__line" />
                  <span className="ba-theme__line ba-theme__line--short" />
                </div>
              </div>
              <div className="ba-card__copy">
                <h3>Light and dark, built in</h3>
                <p>Every piece follows your theme and respects reduced motion.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-faq">
          <h2 className="lp-lead">FAQ</h2>
          <div className="faq__list">
            {FAQ.map(([q, a]) => (
              <details className="faq__item" key={q}>
                <summary className="faq__q">{q}</summary>
                <div className="faq__panel">
                  <p className="faq__a">{a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}