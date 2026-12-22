import { useEffect, useState } from 'react'
import { TIPS_FEED_URL } from '../links'
import { sanitizeTelegramHtml } from './telegramHtml'

// One request per page load, shared by the strip and the Tips page.
let feedPromise = null

function loadFeed() {
  if (!feedPromise) {
    feedPromise = fetch(TIPS_FEED_URL, { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`Tips feed: HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => normalize(Array.isArray(data) ? data : data?.tips))
      .catch((err) => {
        feedPromise = null // allow a retry on the next mount
        throw err
      })
  }
  return feedPromise
}

// Channel posts end with sign-off lines (bot and channel handles) and hashtags.
// They make sense in Telegram, not on the site, so drop them from the end of the caption.
const FOOTER_LINE = /@atomic_words_bot|@atomicwordstips|^(#[\p{L}\p{N}_]+\s*)+$/u
const stripTags = (line) => line.replace(/<[^>]*>/g, '').trim()

function trimFooter(html) {
  const lines = html.split('\n')
  while (lines.length && (!stripTags(lines.at(-1)) || FOOTER_LINE.test(stripTags(lines.at(-1))))) lines.pop()
  return lines.join('\n')
}

const firstLine = (text) => text.split('\n').find((l) => l.trim())?.trim() || ''

const safeUrl = (u) => {
  if (typeof u !== 'string' || !u.trim()) return null
  try {
    const url = new URL(u, window.location.href)
    return url.protocol === 'https:' || url.origin === window.location.origin ? url.href : null
  } catch {
    return null
  }
}

// Keep only well-formed tips, newest first.
// A tip has either `html` (a Telegram caption, sanitised before display) or plain `text`.
function normalize(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((t) => t && t.id != null && !Number.isNaN(Date.parse(t.date)))
    .map((t) => {
      const fromHtml = typeof t.html === 'string' && t.html.trim() ? sanitizeTelegramHtml(trimFooter(t.html)) : null
      const text = fromHtml ? fromHtml.text : typeof t.text === 'string' ? t.text.trim() : ''
      if (!text) return null
      let title = typeof t.title === 'string' && t.title.trim() ? t.title.trim() : firstLine(text)
      // Plain text: if the title is just the first line, don't repeat it in the body.
      const body = !fromHtml && text.startsWith(title) ? text.slice(title.length).trim() : text
      if (!title) title = body.slice(0, 80)
      return {
        id: String(t.id),
        date: new Date(t.date),
        title,
        body,
        html: fromHtml?.html || null,
        image: safeUrl(t.image),
        url: typeof t.url === 'string' && /^https:\/\//.test(t.url) ? t.url : null,
        lang: typeof t.lang === 'string' ? t.lang : null,
      }
    })
    .filter(Boolean)
    .sort((a, b) => b.date - a.date)
}

// Tips in the visitor's language plus tips with no language set.
// If none match, show everything rather than an empty list.
export function forLanguage(tips, lang) {
  const matching = tips.filter((t) => !t.lang || t.lang === lang)
  return matching.length ? matching : tips
}

export function useTips() {
  const [state, setState] = useState({ status: 'loading', tips: [] })

  useEffect(() => {
    let alive = true
    loadFeed().then(
      (tips) => alive && setState({ status: 'ready', tips }),
      () => alive && setState({ status: 'error', tips: [] }),
    )
    return () => {
      alive = false
    }
  }, [])

  return state
}

export const tipAnchor = (id) => `tip-${id}`
