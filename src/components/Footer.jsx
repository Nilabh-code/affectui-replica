import { LogoMark, XIcon } from './Icons.jsx'

const COLS = [
  {
    heading: 'Site',
    links: [
      ['Home', '#/'],
      ['Components', '#/components'],
      ['Screens', '#/screens'],
      ['Blocks', '#/blocks'],
      ['Illustrations', '#/illustrations'],
      ['Motion', '#/motion'],
      ['Pricing', '#/pricing'],
      ['Changelog', '#/'],
    ],
  },
  {
    heading: 'Docs',
    links: [
      ['Introduction', '#/docs'],
      ['Installation', '#/docs'],
      ['Design System', '#/docs/design-system'],
      ['Accessibility', '#/docs'],
    ],
  },
  {
    heading: 'Guides',
    links: [['Compare', '#/']],
  },
  {
    heading: 'Legal & Account',
    links: [
      ['Account', '#/'],
      ['License', '#/'],
      ['Terms', '#/'],
      ['Privacy', '#/'],
      ['Refund', '#/'],
      ['Imprint', '#/'],
      ['Cookie settings', '#/'],
      ['Contact', '#/'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <a href="#/" className="logo footer__logo">
            <LogoMark />
            <span className="logo__name">affectUI</span>
          </a>
          <p>Agent-ready React UI for AI products – one file each, no dependencies.</p>
          <div className="footer__social">
            <a
              className="footer__social-link"
              href="https://x.com/affectui"
              target="_blank"
              rel="noreferrer"
              aria-label="affectUI on X"
              title="@affectui on X"
            >
              <XIcon />
            </a>
          </div>
        </div>
        <nav className="footer__cols" aria-label="Footer">
          {COLS.map((col) => (
            <div className="footer__col" key={col.heading}>
              <span className="footer__heading">{col.heading}</span>
              {col.links.map(([label, to]) => (
                <a key={label} href={to}>
                  {label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <p className="footer__credit">
        Created by{' '}
        <a href="https://x.com/flohoeller" target="_blank" rel="noreferrer">
          Flo
        </a>
      </p>
    </footer>
  )
}