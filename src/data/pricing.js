// Pricing tiers.

export const pricingTiers = [
  {
    id: "free",
    name: "Free",
    badge: "NO ADS",
    priceMonthly: "$0",
    priceYearly: "$0",
    sub: "Ad-free forever. Up to 50 active bricks.",
    inverted: false,
    cta: "Start free",
    features: [
      "Up to 50 active bricks, 3 new bricks/day",
      "Basic spaced reviews",
      "2 Health X-rays: Memory Stages and Daily Brick Goal",
      "1–2 Discover mini-games",
      "Other 4 X-rays shown as blurred previews with lock",
      "Word-family unlocks: preview only"
    ]
  },
  {
    id: "pro",
    name: "Pro",
    badge: "MOST POPULAR",
    priceMonthly: "$5/mo",
    priceYearly: "$48/yr",
    sub: "Billed monthly or $48/yr (2 months free).",
    inverted: false,
    cta: "Go Pro",
    features: [
      "Unlimited bricks, daily goal up to 15 new bricks/day",
      "Full adaptive spaced scheduling",
      "All 6 Health X-rays and the workload forecast",
      "All Discover mini-games and spelling traps",
      "Word-family unlocks (20/month)",
      "Atomic Essays: 10 feedback checks/month; Atomic Drills: 50 prompts/month",
      "Anki/CSV import and export"
    ]
  },
  {
    id: "believer",
    name: "Believer",
    badge: "FOUNDING TIER",
    priceMonthly: "$10/mo",
    priceYearly: "$96/yr",
    sub: "Everything in Pro, plus you help build it.",
    inverted: true,
    cta: "Become a Believer",
    features: [
      "Early access to beta features, 2–4 weeks before public release",
      "Unlimited word-family unlocks, Atomic Essays feedback and Atomic Drills",
      "Vote on the roadmap + private Discord channel with the founders",
      "Name on the 'Founding Believers' wall (opt-in)",
      "Quarterly Believer merch pack",
      "Priority support & early-adopter price lock for life"
    ]
  }
]
