// Mini markdown renderer for the affectUI agent-skill docs.
// Handles the docs format: `# title`, `- Meta:` bullets, `### Section`,
// `- bullets`, ``` fences, | tables |, paragraphs, and inline
// `code` / **bold** / [link](url). Emits affectUI doc__* class HTML.

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
}

export function renderDoc(md) {
  const lines = String(md || '').split('\n')
  const sections = []
  let cur = null
  const meta = []
  let list = null
  let fence = null
  let table = null
  let para = []

  const flushList = () => {
    if (list && cur) {
      cur.body += `<ul class="doc__list">${list.map((li) => `<li>${inline(li)}</li>`).join('')}</ul>`
    }
    list = null
  }
  const flushPara = () => {
    if (para.length && cur) cur.body += `<p class="doc__p">${inline(para.join(' '))}</p>`
    para = []
  }
  const flushTable = () => {
    if (table && cur) {
      const head = table.head.length
        ? `<thead><tr>${table.head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>`
        : ''
      const rows = table.rows
        .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
        .join('')
      cur.body += `<div class="doc__example"><table>${head}<tbody>${rows}</tbody></table></div>`
    }
    table = null
  }

  for (const line of lines) {
    if (line.startsWith('```')) {
      if (fence === null) {
        flushList()
        flushPara()
        flushTable()
        fence = []
      } else {
        if (cur) cur.body += `<div class="doc__example"><pre><code>${esc(fence.join('\n'))}</code></pre></div>`
        fence = null
      }
      continue
    }
    if (fence !== null) {
      fence.push(line)
      continue
    }
    if (/^#{2,3}\s+/.test(line)) {
      flushList()
      flushPara()
      flushTable()
      cur = { title: line.replace(/^#{2,3}\s+/, ''), body: '' }
      sections.push(cur)
      continue
    }
    if (/^#\s+/.test(line)) continue // page title lives in the doc__header
    const li = line.trim().match(/^[-*]\s+(.*)/)
    if (li) {
      flushPara()
      flushTable()
      if (!cur) {
        meta.push(li[1])
        continue
      }
      ;(list ||= []).push(li[1])
      continue
    }
    if (/^\|/.test(line.trim())) {
      flushList()
      flushPara()
      const t = line.trim().replace(/^\||\|$/g, '')
      const cells = t.split('|').map((c) => c.trim())
      if (cells.every((c) => /^:?-{2,}:?$/.test(c.replace(/\s/g, '')) || c === '')) continue
      if (!table) table = { head: [], rows: [] }
      if (table.head.length === 0 && table.rows.length === 0) table.head = cells
      else table.rows.push(cells)
      continue
    }
    if (!line.trim()) {
      flushList()
      flushPara()
      flushTable()
      continue
    }
    flushList()
    flushTable()
    para.push(line.trim())
  }
  flushList()
  flushPara()
  flushTable()

  const installBody = meta.length
    ? `<ul class="doc__list">${meta
        .map((m) => {
          const mm = m.match(/^(\w+):\s*(.*)$/)
          if (!mm) return `<li>${inline(m)}</li>`
          const [, k, v] = mm
          if (k === 'Install') {
            const cmds = [...v.matchAll(/`([^`]+)`/g)].map((x) => x[1])
            return `<li>Install: ${cmds.length ? cmds.map((c) => `<code>${esc(c)}</code>`).join(' or ') : inline(v)}</li>`
          }
          return `<li><b>${esc(k)}:</b> ${inline(v.replace(/`/g, ''))}</li>`
        })
        .join('')}</ul>`
    : ''

  const out = installBody ? [{ title: 'Installation', body: installBody }, ...sections] : sections
  return out.filter((s) => s.title && s.body.trim())
}