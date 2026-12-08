import { useState, useRef, useEffect } from 'react'
import { cap } from '../lib/items.js'
import { PaletteIcon, ChevronIcon } from './Icons.jsx'

// Generic dropdown picker styled like the site's lib-picker.
export default function Picker({ name = 'Style', value, options, onChange, wide }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDoc)
    return () => document.removeEventListener('pointerdown', onDoc)
  }, [open])

  const label = options.find((o) => o.value === value)?.label ?? value

  return (
    <div className={'lib-picker' + (wide ? ' wide' : '')} data-wide={wide ? 'true' : undefined} ref={ref}>
      <button
        type="button"
        className="lib-picker__trigger"
        aria-label={`${name}: ${label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <PaletteIcon />
        <span className="lib-picker__name">{name}</span>
        <span className="lib-picker__value">{label}</span>
        <ChevronIcon />
      </button>
      {open && (
        <div className="lib-picker__menu" role="menu">
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="menuitemradio"
              aria-checked={value === o.value}
              onClick={() => {
                onChange(o.value)
                setOpen(false)
              }}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function StylePicker({ value, onChange, wide }) {
  return (
    <Picker
      wide={wide}
      name="Style"
      value={value}
      onChange={onChange}
      options={[
        { value: 'clean', label: 'Clean' },
        { value: 'classic', label: 'Classic' },
      ]}
    />
  )
}

export function SectionPicker({ value = 'all', onPick }) {
  return (
    <Picker
      name="Section"
      value={value}
      onChange={onPick}
      options={[
        { value: 'all', label: 'All' },
        { value: 'components', label: 'Components' },
        { value: 'screens', label: 'Screens' },
        { value: 'blocks', label: 'Blocks' },
        { value: 'illustrations', label: 'Illustrations' },
        { value: 'motion', label: 'Motion' },
      ]}
    />
  )
}