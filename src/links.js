// Production Telegram bot: users start here, no account needed.
export const BOT_URL = 'https://t.me/atomic_words_bot'

// Props for every link that opens the bot (new tab, no opener leak).
export const botLinkProps = { href: BOT_URL, target: '_blank', rel: 'noopener noreferrer' }

// Public, read-only API of the app (the atomic-words-public Worker): no admin UI, no login.
// One base address for every public feed; set it here or with VITE_PUBLIC_API_URL at build time.
// If a custom domain (e.g. api.<domain>) is added later, only this value changes.
export const PUBLIC_API_URL = (import.meta.env.VITE_PUBLIC_API_URL || '').replace(/\/+$/, '') || null

// Tips feed: the posts from the Telegram channel, newest first.
// Shape: { "tips": [{ "id", "date" (ISO), "title"?, "html" (Telegram caption) or "text", "url"?, "image"?, "lang"? }] }
// Without a public API address the site reads the local, empty public/tips.json.
export const TIPS_FEED_URL = PUBLIC_API_URL ? `${PUBLIC_API_URL}/tips` : `${import.meta.env.BASE_URL}tips.json`

// Public Telegram channel where Tips are posted. Shown as the "Follow the channel" link on the Tips page.
export const CHANNEL_URL = 'https://t.me/atomicwordstips'
