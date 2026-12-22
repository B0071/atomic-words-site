// Production Telegram bot: users start here, no account needed.
export const BOT_URL = 'https://t.me/atomic_words_bot'

// Props for every link that opens the bot (new tab, no opener leak).
export const botLinkProps = { href: BOT_URL, target: '_blank', rel: 'noopener noreferrer' }

// Tips feed: the Tips posts from the Telegram channel, as JSON.
// Shape: { "tips": [{ "id", "date" (ISO), "title"?, "html" (Telegram caption) or "text", "url"?, "image"?, "lang"? }] }
// Until the app publishes its own feed, the site reads public/tips.json.
// Set VITE_TIPS_FEED_URL at build time to point it at the app's feed.
export const TIPS_FEED_URL = import.meta.env.VITE_TIPS_FEED_URL || `${import.meta.env.BASE_URL}tips.json`

// Public Telegram channel where Tips are posted. Shown as the "Follow the channel" link on the Tips page.
export const CHANNEL_URL = 'https://t.me/atomicwordstips'
