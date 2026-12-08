import { useState } from 'react'

export default function Consent() {
  const [seen, setSeen] = useState(() => {
    try {
      return !!localStorage.getItem('aui-consent')
    } catch {
      return false
    }
  })
  if (seen) return null
  return (
    <div className="consent" role="region" aria-label="Cookies">
      <p className="consent__title">Cookies</p>
      <p className="consent__text">
        With your OK we use Google Analytics, Google Ads and the Meta pixel to see how the site
        is used. <a href="#/">Privacy policy</a>.
      </p>
      <div className="consent__actions">
        <button
          type="button"
          className="btn btn--secondary consent__btn"
          onClick={() => {
            try {
              localStorage.setItem('aui-consent', 'no')
            } catch {}
            setSeen(true)
          }}
        >
          Decline
        </button>
        <button
          type="button"
          className="btn btn--primary consent__btn"
          onClick={() => {
            try {
              localStorage.setItem('aui-consent', 'yes')
            } catch {}
            setSeen(true)
          }}
        >
          Accept
        </button>
      </div>
    </div>
  )
}