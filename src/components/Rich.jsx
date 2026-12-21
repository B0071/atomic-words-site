// Renders a translated string with light inline markup:
//   [[text]]  key phrase, underlined
//   __text__  emphasis
//   **text**  bold
// Translators keep the markers and translate the words between them.
const TOKEN = /(\[\[.+?\]\]|__.+?__|\*\*.+?\*\*)/g

export default function Rich({ text }) {
  if (!text) return null
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('[[') && part.endsWith(']]'))
      return (
        <span key={i} className="key-u">
          {part.slice(2, -2)}
        </span>
      )
    if (part.startsWith('__') && part.endsWith('__') && part.length > 4) return <em key={i}>{part.slice(2, -2)}</em>
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}
