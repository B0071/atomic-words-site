// Production Telegram bot: users start here, no account needed.
export const BOT_URL = 'https://t.me/atomic_words_bot'

// Props for every link that opens the bot (new tab, no opener leak).
export const botLinkProps = { href: BOT_URL, target: '_blank', rel: 'noopener noreferrer' }
