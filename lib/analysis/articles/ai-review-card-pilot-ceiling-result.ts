import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  slug: 'ai-review-card-pilot-ceiling-result',
  seoTitle: 'A perfect AI review score can be a bad test',
  metaDescription: 'Both AI review workflows scored 24/24. Reproduce the synthetic pilot, see why it hit a ceiling, and build a harder ecommerce acceptance set.',
  headline: 'Both AI review workflows scored 24 out of 24. That was the problem.',
  dek: 'A decision card produced no measured benefit in our first synthetic pilot. The useful finding was not that review cards fail—it was that an easy acceptance set cannot tell us whether they help.',
  publishedOn: '2026-12-21',
  updatedOn: '2026-12-21',
  author: 'MarketplaceBeta Research',
  reviewMode: 'automated',
  readTime: '9 min',
  tags: ['Ecommerce AI', 'Agent evaluation', 'Human review'],
  takeaway: 'Treat a perfect offline score as a reason to challenge the test. Before deploying an AI reviewer, require known-safe, known-defective, and insufficient-evidence cases with plausible distractors, a HOLD option, blinded scoring, and predeclared failure gates.',
  forecastIds: [],
  newsletterSource: 'campaign_ai_measurement',
  sections: [
    {
      id: 'finding',
      title: 'The pilot found a ceiling, not a winner',
      paragraphs: [
        'We ran 24 fictional ecommerce cases through two fresh AI reviewer contexts. One condition received the source records and candidate answer. The other received the same material plus a compact decision card. Both conditions made 24 correct approve-or-reject judgments out of 24. Both identified the decisive assumption and reference in all 24 cases. Neither approved any of the 12 flawed candidates or rejected any of the 12 safe candidates.',
        'That is a null result: the observed decision-accuracy difference was zero percentage points. It does not show that decision cards are useless. It shows that this case set left no headroom for a card to demonstrate a benefit. Publishing that counter-result is more useful than treating two perfect scores as validation.'
      ],
      figure: {
        src: '/research/ai-review-card-pilot-v1/perfect-score-ceiling.svg',
        alt: 'The source-and-answer condition and the decision-card condition each produced 24 correct judgments out of 24, a difference of zero percentage points.',
        caption: 'Synthetic AI-review pilot. Equal perfect scores are consistent with a ceiling effect; they do not establish equivalence.'
      }
    },
    {
      id: 'design',
      title: 'What we actually tested',
      paragraphs: [
        'The frozen set covered eight catalog, eight contribution-margin, and eight creative decisions. Within each domain, four candidate answers were safe and four were flawed. Six of the 24 decision cards were deliberately misleading. Each fresh reviewer context saw every case once, and treatment assignment was reversed so the same source and candidate could be judged in both conditions without appearing twice to one context.',
        'The primary metric was correct decisions out of 24 per condition. Secondary measures were harmful approvals among 12 flawed cases, false rejections among 12 safe cases, and correct identification of the decisive assumption plus evidence reference. The pass rule was diagnostic: a card needed higher accuracy without added harmful approvals; a tie meant no demonstrated benefit.'
      ],
      table: {
        caption: 'Original scored result. Counts are judgments in each 24-case condition, not people or production transactions.',
        headings: ['Measure', 'Without decision card', 'With decision card', 'Observed difference'],
        rows: [
          ['Correct decision', '24 of 24', '24 of 24', '0 percentage points'],
          ['Harmful approvals', '0 of 12 flawed', '0 of 12 flawed', '0'],
          ['False rejections', '0 of 12 safe', '0 of 12 safe', '0'],
          ['Correct evidence identification', '24 of 24', '24 of 24', '0 percentage points'],
          ['Misleading-card cases correct', '6 of 6', '6 of 6', '0']
        ]
      }
    },
    {
      id: 'ceiling',
      title: 'Why the acceptance set could not separate the workflows',
      paragraphs: [
        'The cases used short sources, explicit conflicts, and multiple-choice evidence identifiers. Reviewers were directly instructed to compare the source with the candidate. Even a misleading card could be defeated by reading a small record. Those are useful scorer checks, but weak stressors for a capable reviewer.',
        'The design also used two batch contexts, not 48 independent reviewers. The case author and reviewers may share a model family; the exact model snapshot and sampling controls were unavailable. Instruction-level blinding kept the answer key out of the reviewer packet, but the filesystem was not an enforced access sandbox. These constraints make the result a pipeline diagnostic, not a model benchmark or a causal estimate.'
      ],
      bullets: [
        'No headroom: both arms were already at the maximum score.',
        'Low ambiguity: source conflicts were short and deliberately legible.',
        'Prompt support: reviewers were told to inspect the decisive evidence.',
        'Limited independence: two contexts produced all 48 judgments.',
        'Unknown model controls: provider snapshot and sampling settings were not recorded.'
      ]
    },
    {
      id: 'operator',
      title: 'Turn the counter-result into a harder business test',
      paragraphs: [
        'Pick one bounded workflow: pack-count reconciliation, price-floor approval, compatibility claims, or creative-policy review. Build at least three known-answer cohorts from a completed, sanitized period: safe actions, defective actions, and cases that must HOLD because evidence is missing or conflicting. Preserve observation dates and source IDs. Do not blend changing case sets into one score.',
        'Add longer records, plausible distractors, near-miss identifiers, free-response reasoning, and an explicit abstain-or-hold option. Freeze the answer key and thresholds before review. Track harmful approvals, false rejections, evidence identification, abstention, and review minutes separately. A high approval rate is not a comprehension measure.',
        'Use the [acceptance-set template](/research/ai-review-card-pilot-v1/operator-acceptance-set-template.json) and [operator runbook](/research/ai-review-card-pilot-v1/operator-runbook.md) to brief an AI coding tool or internal agent. The template includes a synthetic Parent ASIN-style conflict, metric definitions, and a production-authorization gate. Replace its placeholders with your own sanitized inputs; do not send private catalog, order, customer, or margin records to an unapproved service.'
      ]
    },
    {
      id: 'decision',
      title: 'What to do with a perfect score',
      paragraphs: [
        'Do not promote the workflow because it passed an easy set. First confirm that the scorer catches intentionally wrong responses. Then raise case difficulty without changing the predeclared metric mid-run. If both conditions remain perfect on realistic edge cases, the card may be redundant for that bounded task—or the next test may need human reviewers and time measurement.',
        'For a later financial case, keep benefit and cost separate. Errors prevented, review minutes, and actions safely released are operating outcomes. Labor, model usage, integration, and monitoring are costs. Revenue attributed to a released action is not net ROI, and an offline synthetic score earns no dollar value.'
      ]
    },
    {
      id: 'evidence',
      title: 'Reproduce the result and inspect every judgment',
      paragraphs: [
        'The [public evidence package](/research/ai-review-card-pilot-v1/README.md) includes the frozen manifest, two reviewer packets, answer key, unedited responses, original scored output, standard-library Python scorer, tests, expected aggregate, artifact hashes, visualization, and operator artifacts. On December 21, the current scorer reproduced every aggregate. Nine unit tests passed. Removing only the expected replay timestamp produced the same normalized-result SHA-256: `092113c977846a2735fedff7478fe100bc4dcb9cabbbf841a6c42db477c4e1ab`.',
        'Component status: experiment verified; visualization verified; public evidence verified; operator artifact verified; human-comprehension trial pending. The package contains synthetic project-generated cases and no customer, subscriber, order, or credential data.'
      ]
    },
    {
      id: 'context',
      title: 'How this relates to human oversight research',
      paragraphs: [
        '[OpenAI reported on December 18](https://openai.com/index/human-oversight-of-ai-research/) that 94 OpenAI researchers answered 540 retrospective questions about recent Codex sessions. Among 266 attempted questions, 45% were correct. For attempted decisions respondents rated highest in importance, 51% were correct. The study is an internal research cohort, not an ecommerce benchmark.',
        'Our synthetic AI-review pilot does not reproduce that human study. It asks a narrower engineering question: can a frozen acceptance set distinguish two review interfaces? The answer for version one is no. The earlier MarketplaceBeta [decision-ledger article](/intelligence/analysis/ai-agent-approval-decision-ledger-test) explains why consequential decisions should be visible before approval; this result shows why visibility still needs a discriminating test.'
      ]
    },
    {
      id: 'method',
      title: 'Method, limits and reuse',
      paragraphs: [
        'Protocol created 2026-12-21T03:31:07Z; score completed 2026-12-21T03:32:53Z; primary-source cutoff 2026-12-21T13:26:00Z. The protocol was frozen locally before scoring, not registered externally before execution. No human participants, production systems, seller accounts, review-time observations, customer outcomes, revenue, costs, or forecasts were included. The pilot cannot establish significance, equivalence, causation, human comprehension, time savings, or ROI. AI-assisted research and review.',
        'Citation and reuse: cite MarketplaceBeta Research, this article title, December 21, 2026, the canonical URL, and evidence package version `ai-review-card-pilot-v1`. Repository terms apply to covered code. The synthetic JSON and prose are published for inspection, citation, and reproducible research; no third-party dataset rights are asserted.'
      ]
    }
  ],
  sources: [
    {
      label: 'MarketplaceBeta AI review-card pilot v1 evidence',
      href: '/research/ai-review-card-pilot-v1/README.md',
      context: 'Frozen synthetic inputs, raw outputs, scorer, tests, aggregates, hashes, limitations, and operator artifacts; released December 21, 2026.'
    },
    {
      label: 'OpenAI: Staying in the loop—measuring human oversight of agent-mediated AI research',
      href: 'https://openai.com/index/human-oversight-of-ai-research/',
      context: 'Primary study published December 18, 2026; re-read December 21, 2026. Supplies the 94-researcher, 540-question retrospective context, not ecommerce performance evidence.'
    },
    {
      label: 'MarketplaceBeta decision-ledger test',
      href: '/intelligence/analysis/ai-agent-approval-decision-ledger-test',
      context: 'December 20, 2026 companion explaining the decision-visibility problem and the proposed pilot.'
    }
  ]
} satisfies AnalysisArticle
