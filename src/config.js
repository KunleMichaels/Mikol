// Edit everything about the site's content from this one file.

export const site = {
  brand: 'Mikol',
  email: 'kunlemichaels4@gmail.com',
  location: 'London, UK',
  tagline: {
    lead: 'Software that ships,',
    accent: 'systems that hold.',
  },
  lede:
    'Mikol is a senior software consultancy for teams building fintech, payments, and developer-facing products. Fullstack engineering, developer experience, and the unglamorous architecture decisions that keep them running.',
}

export const services = [
  { tag: 'fullstack', title: 'Fullstack delivery', body: 'End-to-end feature work across React, TypeScript, Node and Python — from data model to shipped UI, tested and observable.' },
  { tag: 'dx', title: 'Developer experience', body: 'API design, documentation, internal tooling and SDKs that make your platform faster to integrate and easier to adopt.' },
  { tag: 'fintech', title: 'Payments & fintech', body: "Integration work, experimentation infrastructure and reliability for payment flows where correctness isn't optional." },
  { tag: 'experiments', title: 'Experimentation', body: 'Feature-flag rollouts and A/B infrastructure done right — clean audiences, trustworthy metrics, decisions you can defend.' },
  { tag: 'architecture', title: 'Architecture review', body: 'A senior second opinion on a system design, a scaling bottleneck, or a migration before you commit engineering months to it.' },
  { tag: 'advisory', title: 'Technical advisory', body: 'Ongoing, part-time senior input for founders and teams without a principal engineer in the room yet.' },
]

export const stack = [
  'TypeScript', 'React', 'Node.js', 'Python', 'Next.js', 'PostgreSQL',
  'REST & GraphQL', 'AWS', 'CI / CD', 'Optimizely', 'Amplitude',
  'Contentful', 'Observability', 'System design',
]

export const steps = [
  { n: '01', title: 'Scope', body: 'A short, honest conversation about the problem and what "done" looks like. No engagement starts without a clear success line.' },
  { n: '02', title: 'Plan', body: 'A written approach — the design, the trade-offs, and the risks I can see. You approve the direction before code is written.' },
  { n: '03', title: 'Build', body: "Delivered in reviewable increments, tested and observable, against your standards. You're never waiting on a black box." },
  { n: '04', title: 'Hand over', body: "Documented, so the work outlives the engagement. Your team owns it fully when I'm gone — that's the point." },
]

export const bootLines = [
  { html: '<span class="term-prompt">$</span> mikol --status', d: 0 },
  { html: '<span class="term-dim">initialising consultancy services...</span>', d: 520 },
  { html: '<span class="term-ok">✓</span> fullstack engineering        <span class="term-dim">ready</span>', d: 900 },
  { html: '<span class="term-ok">✓</span> developer experience         <span class="term-dim">ready</span>', d: 1180 },
  { html: '<span class="term-ok">✓</span> payments &amp; fintech           <span class="term-dim">ready</span>', d: 1460 },
  { html: '<span class="term-ok">✓</span> architecture &amp; advisory       <span class="term-dim">ready</span>', d: 1740 },
  { html: '<span class="term-prompt">$</span> availability<span class="cursor"></span>', d: 2200 },
  { html: '<span class="term-ok">● accepting new engagements</span> — London / remote', d: 2600 },
]
