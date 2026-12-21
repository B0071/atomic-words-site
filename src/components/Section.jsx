import { useReveal } from '../hooks/useReveal'

// A full-width page section with the standard container.
// `reveal` fades it in when it first scrolls into view.
export default function Section({ id, className = '', reveal = true, onEnter, children, ...rest }) {
  const [ref, visible] = useReveal(onEnter)
  const classes = ['section-block', className, reveal && 'reveal', reveal && visible && 'is-visible']
    .filter(Boolean)
    .join(' ')

  return (
    <section id={id} ref={reveal ? ref : undefined} className={classes} {...rest}>
      <div className="container">{children}</div>
    </section>
  )
}
