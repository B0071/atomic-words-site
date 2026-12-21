import { useState } from 'react'
import Section from '../components/Section'
import SectionHeader from '../components/SectionHeader'
import Rich from '../components/Rich'
import { useContent, useT } from '../i18n/useI18n'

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
  const t = useT().pricing
  const { pricingTiers } = useContent()
  const [yearly, setYearly] = useState(false)

  return (
    <Section id="pricing">
      <SectionHeader eyebrow={t.eyebrow} label={t.label} face="•_•" title={t.title}>
        <Rich text={t.lead} />
      </SectionHeader>

      <div className="row-wrap mt-16">
        <button type="button" className={`btn-pill${!yearly ? ' active' : ''}`} onClick={() => setYearly(false)}>
          {t.monthly}
        </button>
        <button type="button" className={`btn-pill${yearly ? ' active' : ''}`} onClick={() => setYearly(true)}>
          {t.yearly}
        </button>
      </div>

      <div className="grid-3 mt-20">
        {pricingTiers.map((tier) => (
          <PricingCard key={tier.id} tier={tier} yearly={yearly} />
        ))}
      </div>

      <div className="card-box mt-24">
        <h3>{t.compareTitle}</h3>
        <div className="desktop-table-wrap table-scroll mt-12">
          <table className="mono-table">
            <thead>
              <tr>
                {t.tableHead.map((head) => (
                  <th key={head}>{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.table.map((row) => (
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
          {t.summaries.map(([plan, summary]) => (
            <div key={plan} className="card-flat">
              <strong>{plan}</strong> {summary}
            </div>
          ))}
        </div>
        <p className="mono-label mt-12">{t.terms}</p>
        <p className="muted-copy mt-6">
          <Rich text={t.regional} />
        </p>
      </div>
    </Section>
  )
}
