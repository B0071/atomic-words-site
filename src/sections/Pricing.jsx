import { useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import { pricingTiers } from '../data/pricing'

const PLAN_TABLE = [
  ['Active bricks & daily pace', 'Up to 50 bricks · 3 new/day', 'Unlimited bricks · up to 15 new/day', 'Unlimited bricks · custom pacing'],
  [
    'Health X-Rays',
    '2 X-rays (Memory Stages, Daily Goal) + 4 locked previews',
    'All 6 X-rays + Workload Forecast',
    'All 6 X-rays + early beta analytics',
  ],
  [
    'Import & Export',
    'Concierge import up to 50 words',
    'Unlimited concierge + self-serve CSV/Anki export',
    'Priority concierge import + export',
  ],
  [
    'Essays, Drills & Word Families',
    '1–2 mini-games · word-family preview',
    '20 word-family unlocks/mo · 10 Essays · 50 Drills/mo',
    'Unlimited word families, Essays & Drills',
  ],
]

const PLAN_SUMMARIES = [
  ['Free ($0):', 'Up to 50 bricks (3/day), 2 X-rays (+4 locked previews), concierge import up to 50 words, 1–2 mini-games.'],
  [
    'Pro ($5/mo or $48/yr):',
    'Unlimited bricks (up to 15/day), all 6 X-rays, CSV/Anki import & export, 20 word families/mo, 10 Essays & 50 Drills/mo.',
  ],
  [
    'Believer ($10/mo or $96/yr):',
    'Everything in Pro + early beta access, unlimited word families/Essays/Drills, roadmap voting, founder Discord, quarterly merch pack, price lock.',
  ],
]

function PricingCard({ tier, yearly }) {
  return (
    <article className={`pricing-card${tier.inverted ? ' believer-card' : ''}`}>
      <div>
        <div className="row-between">
          <h3>{tier.name}</h3>
          <span className="eyebrow-tag">{tier.badge}</span>
        </div>
        <div className="price-num">{yearly ? tier.priceYearly : tier.priceMonthly}</div>
        <p className="muted-copy m-0">{tier.sub}</p>
        <ul className="pricing-features">
          {tier.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
      <a href="#final-cta" className="btn-solid w-full">
        {tier.cta}
      </a>
    </article>
  )
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <Section id="pricing">
      <SectionHeader
        eyebrow="ACT VII // PICK YOUR FOUNDATION"
        label="AD-FREE BY DESIGN"
        face="•_•"
        title="Free to start. $5/mo when you’re serious."
      >
        Many free apps make money from ads and engagement.{' '}
        <span className="key-u">Atomic Words is funded by subscribers</span>, so we have nothing to sell you except the
        method. Free is ad-free too.
      </SectionHeader>

      <div className="row mt-16">
        <button type="button" className={`btn-pill${!yearly ? ' active' : ''}`} onClick={() => setYearly(false)}>
          Monthly
        </button>
        <button type="button" className={`btn-pill${yearly ? ' active' : ''}`} onClick={() => setYearly(true)}>
          Yearly (2 months free)
        </button>
      </div>

      <div className="grid-3 mt-20">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.id} tier={tier} yearly={yearly} />
        ))}
      </div>

      <div className="card-box mt-24">
        <h3>Compare plans</h3>
        <div className="desktop-table-wrap table-scroll mt-12">
          <table className="mono-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Free ($0)</th>
                <th>Pro ($5/mo or $48/yr)</th>
                <th>Believer ($10/mo or $96/yr)</th>
              </tr>
            </thead>
            <tbody>
              {PLAN_TABLE.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mobile-stack-cards mt-12">
          {PLAN_SUMMARIES.map(([plan, summary]) => (
            <div key={plan} className="card-flat">
              <strong>{plan}</strong> {summary}
            </div>
          ))}
        </div>
        <p className="mono-label mt-12">Cancel anytime · 7-day Pro trial · 30-day refund</p>
        <p className="muted-copy mt-6">
          <strong>Student / regional pricing:</strong> Verified students and learners in lower-income regions can request
          adjusted Pro rates through Talk To Us.
        </p>
      </div>
    </Section>
  )
}
