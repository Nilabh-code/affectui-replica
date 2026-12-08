# affectUI replica

1:1 local replica of [affectui.com](https://www.affectui.com/) – the agent-ready React UI
library. Every item is real, readable code; nothing is pre-compiled or minified, and all
216 Pro items are included without a token or subscription.

## What's inside

- **291 items** (175 components, 58 screens, 16 blocks, 31 illustrations, 11 motion effects)
  – 75 free + 216 Pro, all unlocked.
- `src/items/` – 480 readable React modules (classic + clean style where both exist),
  extracted from the site's own lazy chunks and prettier-formatted. Imports rewired to
  `src/vendor/`.
- `src/vendor/` – 205 modules: react/jsx-runtime interop, ~115 icon modules, DemoStage,
  shared component chunks.
- `src/source/` – the 128 original hand-written `.tsx` files from
  [flohoeller/affectui](https://github.com/flohoeller/affectui) (free items).
- `src/docs/` – the 488-file affectUI agent skill (per-item docs, catalog, theming).
- `src/data/items.json` – the 291-item catalog (section, category, tier, styles, added, order).
- `src/site.css` – the site's own stylesheet (214 KB), reused wholesale; components inject
  their own demo styles, so the chrome is pixel-identical.
- `public/assets/` – self-hosted Inter variable font.

## Run

```bash
npm install
npm run dev        # http://127.0.0.1:5177
npm run build      # dist/
```

## Routes (hash router)

`#/` home · `#/components|screens|blocks|illustrations|motion` library ·
`#/category/<slug>` · `#/item/<slug>` detail (live preview + code + docs) ·
`#/new` · `#/pricing` · `#/docs` · `#/search?q=`

Global Style (Clean/Classic) and Light/Dark theme prefs persist in localStorage and apply
to every card and preview.