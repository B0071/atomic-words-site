import Section from './Section'

// A page section that can also sit inside another section.
// With `embedded`, it renders as a sub-part of the section around it
// instead of a full-width section of its own; the id stays, so links to it still work.
export default function Part({ id, embedded = false, className = '', onEnter, children }) {
  if (embedded) {
    return (
      <div id={id} className={`sub-part ${className}`.trim()}>
        {children}
      </div>
    )
  }
  return (
    <Section id={id} className={className} onEnter={onEnter}>
      {children}
    </Section>
  )
}
