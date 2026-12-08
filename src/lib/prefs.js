import { useState, useEffect } from 'react'

const subs = new Set()

function read(k, d) {
  try {
    return localStorage.getItem(k) || d
  } catch {
    return d
  }
}

let theme = read('aui-theme', 'light')
let style = read('aui-style', 'clean')

function apply() {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : ''
  }
  subs.forEach((f) => f())
}
apply()

export function getTheme() {
  return theme
}
export function setTheme(t) {
  theme = t
  try {
    localStorage.setItem('aui-theme', t)
  } catch {}
  apply()
}

export function getStyle() {
  return style
}
export function setStyle(s) {
  style = s
  try {
    localStorage.setItem('aui-style', s)
  } catch {}
  apply()
}

export function usePref() {
  const [, force] = useState(0)
  useEffect(() => {
    const f = () => force((x) => x + 1)
    subs.add(f)
    return () => subs.delete(f)
  }, [])
  return { theme, style }
}