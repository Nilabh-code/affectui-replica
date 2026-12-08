import { useState } from 'react'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import Footer from './Footer.jsx'
import Consent from './Consent.jsx'
import { BoltIcon, CloseIcon } from './Icons.jsx'

function OfferBanner() {
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem('aui-offer') !== 'closed'
    } catch {
      return true
    }
  })
  if (!open) return null
  return (
    <div className="offer-banner" role="region" aria-label="affectUI Pro">
      <a href="#/pricing" className="offer-banner__link">
        <BoltIcon />
        <span className="offer-banner__long">
          <strong>Agent Activity Log, Token Forecast</strong> and 214 more in Pro
        </span>
        <span className="offer-banner__short">
          <strong>Agent Activity Log</strong> + 215 more in Pro
        </span>
        <span className="offer-banner__arrow" aria-hidden="true">
          →
        </span>
      </a>
      <button
        type="button"
        className="offer-banner__close"
        aria-label="Close"
        onClick={() => {
          setOpen(false)
          try {
            localStorage.setItem('aui-offer', 'closed')
          } catch {}
        }}
      >
        <CloseIcon />
      </button>
    </div>
  )
}

export default function Shell({ route, children }) {
  const isHome = route.segments.length === 0
  const [collapsed, setCollapsed] = useState(false)

  if (isHome) {
    return (
      <>
        <Consent />
        <OfferBanner />
        <div className="lp">
          {children}
          <Footer />
        </div>
      </>
    )
  }

  return (
    <>
      <Consent />
      <div className={'shell' + (collapsed ? ' shell--collapsed' : '')}>
        <Sidebar route={route} collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
        <div className="main-col">
          <div className="frame-edge frame-edge--top" />
          <main className="panel">
            <Topbar route={route} onMenu={() => setCollapsed((v) => !v)} />
            <div className="skip-target" />
            {children}
          </main>
          <div className="frame-edge frame-edge--bottom" />
          <Footer />
        </div>
      </div>
    </>
  )
}