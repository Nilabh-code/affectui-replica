import { href } from '../lib/router.js'

const TIERS = [
  {
    name: 'Components',
    cls: '',
    amount: '$149',
    per: '/once',
    note: 'One-time purchase · The full component set',
    includes: [
      '175 components, yours to keep',
      'Classic and clean styles where both exist',
      'Copy, shadcn CLI or MCP install',
      'Agent skill for your coding agent',
      'Light and dark themes',
      'Every new component, for life',
    ],
    cta: 'Get Components',
    ctaCls: 'btn btn--primary tier__cta',
    ctaHref: href('/components'),
  },
  {
    name: 'Complete',
    cls: ' tier--popular',
    badge: 'Most popular',
    amount: '$179',
    per: '/once',
    note: 'One-time purchase · Everything in affectUI · 🇮🇳 Price adjusted for India – 40% off',
    includes: [
      'Everything in Components, plus:',
      '58 complete app screens',
      'Agent chat, run and inbox screens',
      'Onboarding, settings and billing flows',
      '16 blocks for dashboards and more',
      '31 illustrations',
      '11 motion effects',
      'Pro agent skills',
      'ZIP downloads of the whole library',
      'Every new screen and block, for life',
    ],
    cta: 'Get Pro – $179 once',
    ctaCls: 'btn btn--primary tier__cta',
    ctaHref: href('/pricing'),
  },
  {
    name: 'Team',
    cls: '',
    badge: '10 seats',
    amount: '$699',
    per: '/once',
    note: '$69.90 per seat · Everything in Complete',
    includes: [
      '10 seats on one license',
      'POs and custom invoicing',
      'Priority component requests',
      'Support within 12 hours',
    ],
    cta: 'Get Team',
    ctaCls: 'btn btn--secondary tier__cta',
    ctaHref: href('/pricing'),
  },
  {
    name: 'Free',
    cls: ' tier--free',
    amount: '$0',
    per: '/forever',
    note: 'Start here, upgrade anytime',
    includes: [
      '75 free items, yours to keep',
      'Copy, shadcn CLI or MCP install',
      'Agent skill for your coding agent',
      'Live previews for everything',
      'Light and dark themes',
      'Community support',
    ],
    cta: 'Browse components',
    ctaCls: 'btn btn--secondary tier__cta',
    ctaHref: href('/components'),
  },
]

export default function PricingPage() {
  return (
    <div className="content">
      <section className="hero">
        <h1 className="hero__title">Pricing</h1>
        <p className="hero__sub">
          Pay once, keep everything. 75 items are free forever – and in this replica all 291 are
          already unlocked.
        </p>
      </section>
      <div className="tiers">
        {TIERS.map((t) => (
          <div className={'tier' + t.cls} key={t.name}>
            <div className="tier__name">
              {t.name}
              {t.badge && <span className="tier__badge-pill">{t.badge}</span>}
            </div>
            <div className="tier__amount">
              {t.amount} <small>{t.per}</small>
            </div>
            <div className="tier__note">{t.note}</div>
            <div className="tier__includes">
              {t.includes.map((f) => (
                <div className="tier__check" key={f}>
                  {f}
                </div>
              ))}
            </div>
            <a className={t.ctaCls} href={t.ctaHref}>
              {t.cta}
            </a>
          </div>
        ))}
      </div>
      <p className="pricing-note">
        No account needed – sign in with your checkout email to get your files. See the{' '}
        <a href="#/">license</a>.
      </p>
    </div>
  )
}