import { useEffect, useState } from 'react'
import { TIPS_FEED_URL } from '../links'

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

const firstLine = (text) => text.split('\n').find((l) => l.trim())?.trim() || ''

// Keep only well-formed tips, newest first. Text is shown as plain text, never as HTML.
function normalize(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((t) => t && t.id != null && typeof t.text === 'string' && t.text.trim() && !Number.isNaN(Date.parse(t.date)))
    .map((t) => {
      const text = t.text.trim()
      const title = typeof t.title === 'string' && t.title.trim() ? t.title.trim() : firstLine(text)
      // If the title is just the text's first line, don't repeat it in the body.
      const body = text.startsWith(title) ? text.slice(title.length).trim() : text
      return {
        id: String(t.id),
        date: new Date(t.date),
        title,
        body,
        url: typeof t.url === 'string' && /^https:\/\//.test(t.url) ? t.url : null,
        lang: typeof t.lang === 'string' ? t.lang : null,
      }
    })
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
