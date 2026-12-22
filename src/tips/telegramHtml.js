// Telegram captions use a small HTML subset. Keep only those tags (and https links),
// drop everything else but its text, so a feed can never inject markup or scripts.
const ALLOWED = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'INS', 'S', 'STRIKE', 'DEL', 'CODE', 'PRE', 'BLOCKQUOTE', 'A', 'BR'])

// Elements dropped together with their contents.
const DROP = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'IFRAME', 'OBJECT', 'NOSCRIPT'])

function clean(node, doc) {
  const out = doc.createDocumentFragment()
  for (const child of node.childNodes) {
    if (child.nodeType === Node.TEXT_NODE) {
      out.append(doc.createTextNode(child.textContent))
    } else if (child.nodeType === Node.ELEMENT_NODE && !DROP.has(child.tagName)) {
      const inner = clean(child, doc)
      if (!ALLOWED.has(child.tagName)) {
        out.append(inner)
        continue
      }
      const el = doc.createElement(child.tagName.toLowerCase())
      if (child.tagName === 'A') {
        const href = child.getAttribute('href') || ''
        if (!/^https:\/\//i.test(href)) {
          out.append(inner)
          continue
        }
        el.setAttribute('href', href)
        el.setAttribute('target', '_blank')
        el.setAttribute('rel', 'noopener noreferrer')
      }
      el.append(inner)
      out.append(el)
    }
  }
  return out
}

// Returns safe HTML for dangerouslySetInnerHTML, and the plain text (for titles and checks).
export function sanitizeTelegramHtml(html) {
  const source = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html')
  const doc = document.implementation.createHTMLDocument('')
  const wrap = doc.createElement('div')
  wrap.append(clean(source.body, doc))
  return { html: wrap.innerHTML.trim(), text: wrap.textContent.trim() }
}
