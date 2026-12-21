import { useState } from 'react'
import Section from '../components/Section'
import { faqs } from '../data/faqs'

function FaqItem({ item, idx }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="faq-item">
      <button
        type="button"
        className="faq-trigger"
        aria-expanded={open}
        aria-controls={`faqBody-${idx}`}
        id={`faqBtn-${idx}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{item.q}</span>
        <span aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div className="faq-body" id={`faqBody-${idx}`} hidden={!open}>
        <p className="faq-answer">{item.a}</p>
      </div>
    </div>
  )
}

export default function Faq() {
  return (
    <Section id="faq">
      <div className="eyebrow-row">
        <span className="eyebrow-tag">■ ACT // FAQ</span>
        <span className="mono-label">STRAIGHT ANSWERS</span>
      </div>
      <h2>Questions learners ask before laying Brick #1.</h2>
      <div className="mt-18">
        {faqs.map((item, idx) => (
          <FaqItem key={item.q} item={item} idx={idx} />
        ))}
      </div>
    </Section>
  )
}
