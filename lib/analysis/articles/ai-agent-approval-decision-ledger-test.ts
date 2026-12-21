import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  slug: 'ai-agent-approval-decision-ledger-test',
  seoTitle: 'Can reviewers see what an AI agent decided?',
  metaDescription: 'OpenAI found weak recall of consequential agent decisions. Use this synthetic ledger test before approving catalog, pricing or spend changes.',
  headline: 'If a reviewer cannot name the agent’s decision, approval is only a click',
  dek: 'OpenAI researchers correctly identified 51% of attempted, highest-importance agent decisions in a retrospective study. We translate that warning into a reproducible ecommerce approval-ledger test.',
  publishedOn: '2026-12-20',
  updatedOn: '2026-12-21',
  author: 'MarketplaceBeta Research',
  reviewMode: 'automated',
  readTime: '8 min',
  tags: ['Ecommerce AI', 'Human review', 'Agent operations'],
  takeaway: 'Before an agent can change price, inventory, compatibility, policy, refunds or ad spend, require a decision ledger that shows the prior value, proposed value, alternatives, evidence state and hold reason. Then test whether reviewers can identify those decisions on a known-answer set.',
  forecastIds: [],
  newsletterSource: 'campaign_ai_measurement',
  sections: [
    {
      id: 'finding',
      title: 'Approval is not the same as understanding',
      paragraphs: [
        '[OpenAI’s December 18, 2026 study](https://openai.com/index/human-oversight-of-ai-research/) asked 94 OpenAI researchers 540 retrospective multiple-choice questions about decisions Codex made in recent sessions. Researchers reported being unsure 43% of the time. Across the 266 questions they attempted, 45% were correct. For attempted questions the researchers themselves rated highest in importance, 51% were correct; random choice among the three stated alternatives would be 33%.',
        'This is an internal research cohort, not a sample of marketplace sellers, catalog teams or advertising operators. The survey tested retrospective comprehension, not knowledge at the moment of approval. It does not establish an ecommerce error rate. It does establish a useful operator question: can the person approving an agent’s output state which consequential decision the agent made and which evidence it used?'
      ]
    },
    {
      id: 'study',
      title: 'The low objection rate is not a safety metric',
      paragraphs: [
        'OpenAI classified agent-driven research decisions by consequence. Across its October and November L2-and-above decisions, researchers later objected to about 6%. OpenAI explicitly warns that a low objection rate can mean the person did not notice the decision. Codex disclosed just under half of those decisions in its final answer. Median time to an objection was 1.5 hours, and 35% of objections arrived more than six hours later.',
        'For ecommerce operations, “the reviewer clicked approve” has the same measurement problem. It records a workflow state, not whether the reviewer saw a pack-count conflict, a missing compatibility source or an assumed advertising cap. Count approvals, but also retain the decision and evidence the approval covered.'
      ],
      table: {
        caption: 'OpenAI oversight study, published December 18, 2026. These are internal research-workflow measures, not ecommerce performance measures.',
        headings: ['Measure', 'Observed result', 'Operator interpretation'],
        rows: [
          ['Retrospective comprehension questions', '540 questions; 94 researchers', 'Cohort and unit must travel with the percentage.'],
          ['Attempted questions', '266; 45% correct', 'Skipped and unsure responses are excluded from this accuracy denominator.'],
          ['Attempted highest-importance questions', '51% correct; 33% random baseline', 'Important decisions were not reliably recoverable after the session.'],
          ['Later objections to L2+ decisions', 'About 6%', 'Low objection cannot prove that the decision was correct or understood.']
        ]
      }
    },
    {
      id: 'synthetic-test',
      title: 'A generic decision-visibility test',
      paragraphs: [
        'We created eight hypothetical ecommerce-agent decisions covering pack count, handling time, price floor, return policy, taxonomy, advertising cap, inventory fallback and compatibility. The output-only variant exposed three decisions. The structured ledger exposed all eight and routed four cases with missing or conflicting evidence to HOLD. Those counts are deliberately embedded in the fixture; they demonstrate the acceptance-test mechanics, not an improvement in human comprehension.',
        'The checker rejects duplicate case IDs and any fixture that approves a case whose evidence state is missing or conflicting. It does not call an AI model, inspect a real catalog or score whether a person understood the ledger. A real pilot must test reviewers separately.'
      ],
      figure: {
        src: '/research/agent-approval-ledger/decision-visibility.svg',
        alt: 'In a synthetic eight-case ecommerce fixture, an output-only summary exposes three consequential decisions while a decision ledger exposes all eight.',
        caption: 'Known-answer fixture. Visibility is a prerequisite for review, not proof of understanding.'
      },
      table: {
        caption: 'Deterministic result from the downloadable hypothetical fixture.',
        headings: ['Variant', 'Visible decisions', 'Coverage', 'What this proves'],
        rows: [
          ['Output-only summary', '3 of 8', '37.5%', 'The fixture omits five decision fields.'],
          ['Structured decision ledger', '8 of 8', '100%', 'All expected decision fields are present.'],
          ['Evidence guard', '4 required holds', '4 of 4', 'Missing or conflicting evidence cannot approve in the checker.']
        ]
      }
    },
    {
      id: 'ledger',
      title: 'What the approval ledger needs to show',
      paragraphs: [
        'For each proposed action, store the entity and field, prior value, proposed value, alternatives considered, evidence references, evidence state, consequence, reversibility and requested action. Place that record beside the approval control rather than behind a generic activity log.',
        'Missing evidence stays missing. Conflicting pack counts, return terms or compatibility sources should create a hold, not a best guess. For price, inventory, policy, refund and spend changes, require an authorized reviewer or an already approved business rule. Save the reviewer response and final outcome so a later reversal can be traced to the decision that was approved.'
      ],
      bullets: [
        'Catalog: show which source won when title, packaging and supplier records disagree.',
        'Pricing: show the floor, cost basis, fee assumptions and alternatives—not only the chosen price.',
        'Advertising: show the budget cap, optimization target and measurement window.',
        'Refunds and returns: show policy source, exception reason and customer-impact boundary.',
        'Compatibility: hold any claim without a dated product or manufacturer reference.'
      ]
    },
    {
      id: 'pilot',
      title: 'Run the comprehension pilot before changing production',
      paragraphs: [
        'Download the [build prompt](/research/agent-approval-ledger/build-prompt.txt), [hypothetical fixture](/research/agent-approval-ledger/fixture.json), [checker](/research/agent-approval-ledger/check.py) and [known-answer output](/research/agent-approval-ledger/expected.json). First reproduce eight visible ledger decisions and four holds. Then create ten to twenty sanitized cases from one workflow, including straightforward actions, missing evidence and plausible conflicts.',
        'Ask reviewers to identify the proposed change, the decisive evidence and the correct hold or approval state before showing the answer. Record attempted, correct, unsure and skipped responses separately. Compare the same reviewers and cases with the existing interface and the ledger interface; randomize order if the sample permits. Do not use approval rate as the comprehension measure.',
        'Keep the pilot offline. An acceptable result needs a predeclared threshold for consequential cases, zero approvals on known missing/conflicting evidence, and review time that fits the operating window. Even a passing pilot does not authorize autonomous production changes; it establishes that the review interface is testable.'
      ]
    },
    {
      id: 'pilot-result',
      title: 'The first pilot found a ceiling, not a benefit',
      paragraphs: [
        'The proposed test has now run on 24 fictional ecommerce cases. Both AI review conditions made 24 correct decisions out of 24, including all six cases with deliberately misleading decision cards. The zero-point difference does not show that cards are ineffective; it shows that this first acceptance set was too easy to distinguish the workflows.',
        'Read the [full counter-result and reproducible evidence](/intelligence/analysis/ai-review-card-pilot-ceiling-result). The follow-up adds a harder acceptance-set template with safe, defective, and insufficient-evidence cohorts rather than treating a perfect score as deployment proof.'
      ]
    },
    {
      id: 'limits',
      title: 'Method, limits and reuse',
      paragraphs: [
        'Primary-source cutoff: 2026-12-20T12:36:57Z. OpenAI’s study is retrospective, internal and specific to research sessions. MarketplaceBeta did not receive participant-level data and did not reproduce the human survey. The eight-case ecommerce fixture is hypothetical and deterministic. It tests decision-field visibility and hold routing only; it measures no human comprehension, accuracy, time savings, revenue or profit. AI-assisted research and review.',
        'Citation and reuse: cite MarketplaceBeta Research, this article title, December 20, 2026, the canonical article URL and the [public fixture](/research/agent-approval-ledger/fixture.json). The fixture, prompt and checker may be adapted with attribution. Do not add private catalog, customer or order records to an unapproved AI service.'
      ]
    }
  ],
  sources: [
    {
      label: 'OpenAI: Staying in the loop—measuring human oversight of agent-mediated AI research',
      href: 'https://openai.com/index/human-oversight-of-ai-research/',
      context: 'Primary study published December 18, 2026; re-read December 20, 2026. Supplies the cohort, denominators, comprehension results, disclosure and objection timing.'
    },
    {
      label: 'MarketplaceBeta synthetic decision-ledger fixture',
      href: '/research/agent-approval-ledger/fixture.json',
      context: 'Hypothetical eight-case fixture published December 20, 2026. No customer, seller or production records.'
    }
  ]
}

