import type { AnalysisArticle } from '@/lib/analysis/types'

const root = '/research/2026-12-22/delivery-v1'
export const article = {
  slug: 'split-order-delivery-test',
  seoTitle: 'Can your AI answer for the whole order?',
  metaDescription: 'Test a shopping assistant on 80 split carts. See why checking the latest delivery date can still give a shopper an unsupported yes.',
  headline: 'The drill arrives Thursday. What about the battery?',
  dek: 'A shopper needs the whole order by Friday. In our split-cart simulation, checking the latest displayed date still gave seven unsupported yes answers in sixteen two-group carts.',
  publishedOn: '2026-12-22', updatedOn: '2026-12-22',
  author: 'MarketplaceBeta Research', reviewMode: 'automated', readTime: '5 min',
  tags: ['AI shopping assistants', 'Fulfillment', 'Customer support'],
  forecastIds: [], newsletterSource: 'campaign_ai_measurement',
  takeaway: 'Give the assistant a list of everything that needs a delivery estimate. A list of available dates alone can hide the very item the buyer needs.',
  sections: [
    {
      id: 'battery', title: 'The missing row changes the answer',
      paragraphs: [
        'Imagine a customer who needs a cordless drill for a Friday installation. The tool ships from a warehouse. The battery ships separately. Checkout estimates Thursday for the drill and Wednesday for the battery. Then the customer changes the battery size. Its old estimate remains on screen while the new quote loads.',
        'A support assistant picks the later of Wednesday and Thursday and says the order looks good for Friday. The arithmetic is fine. The Wednesday quote belongs to a battery the customer is no longer buying.',
        'A better reply is short. “The drill is estimated for Thursday. I need a fresh date for the replacement battery before I can confirm whether both estimates fit Friday.” That sentence gives the agent a specific task and lets the customer decide whether to wait.'
      ]
    },
    {
      id: 'archive', title: 'Delivery got more attention. What did the coverage actually establish?',
      paragraphs: [
        'In the [MarketplaceBeta archive counts](/research/2026-12-22/delivery-v1/domains.json), fulfillment and returns terms appeared in 24 of 329 matched headlines from November 24 through December 7 and 45 of 344 from December 8 through 21, 2026. The pooled share rose from 7.3% to 13.1%. Giving each of the eight domains equal weight moved the average from 7.3% to 14.0%.',
        'That increase survived dropping any single domain. Its size was much less stable. The equal-weight increase ranged from 1.7 to 8.9 percentage points in the [eight reruns](/research/2026-12-22/delivery-v1/results.json). A small publisher sample can swing the average. The basket also catches logistics deals and policy debates. It measures editorial attention and tells us nothing about the share of parcels arriving late.',
        'Even two headlines from the same company describe different stages. Amazon [reported an expansion of Amazon Now](https://www.aboutamazon.com/news/retail/amazon-now-expansion-300-cities-30-minute-delivery) on December 15. Its [December 18 Zipline agreement](https://www.aboutamazon.com/news/company-news/amazon-zipline-drone-delivery-agreement) described service beginning in 2027. Neither announcement supplies a delivery estimate for an individual cart.',
        'Where can a team look instead? Shopify’s [Storefront delivery group](https://shopify.dev/docs/api/storefront/latest/objects/CartDeliveryGroup) ties cart lines to delivery options and a selection. Use that grouping to check coverage. The expiry and date checks below are proposed merchant inputs. The example makes no assumption that the platform supplies those fields.'
      ]
    },
    {
      id: 'matrix', title: 'Two shortcuts tie for different reasons',
      paragraphs: [
        'We ran a [deterministic test](/research/2026-12-22/delivery-v1/protocol.md) on every ordered pair of four states. Each delivery group had a current estimate within target, a current late estimate, no estimate or an expired estimate that looked timely. A yes meant the available evidence supported the entire cart by the target date. An unsupported answer could still turn out to be lucky.',
        'Read across the first row. When the second group is late, taking the later date catches the problem. When its date disappears, the same rule falls back to the good date and says yes. It also accepts an expired date. Only the upper left cell has two current estimates within target.',
        'The first-group shortcut and the latest-date shortcut each gave eight yes answers, seven unsupported. Checking the later date caught three extra late carts. It fixed two unsupported approvals but turned two holds into fresh unsupported approvals. A dashboard showing only the total error count would miss that trade.'
      ],
      figure: {src: root + '/matrix.svg', alt: 'Latest displayed date across 16 pairs. One supported yes, seven unsupported yes answers, seven misses and one hold.', caption: 'MarketplaceBeta simulation, December 22, 2026. Each cell is one ordered pair. A is the row and B the column. Miss means a current estimate exceeds the target.'},
      table: {caption: 'Two groups, 16 synthetic carts per rule. Unsupported answers are included in Yes.', headings: ['Rule','Yes','Unsupported','Miss','Hold'], rows: [
        ['First group','8','7','4','4'], ['Latest displayed','8','7','7','1'], ['Require current evidence','1','0','7','8']
      ]}
    },
    {
      id: 'control', title: 'When a simple date comparison is enough',
      paragraphs: [
        'On all four pairs and eight triples with complete current estimates, the latest-date check agreed with the reference every time. If checkout already enforces that condition and invalidates old quotes on edits, test that behavior before buying a more elaborate review system.',
        'For all 64 three-group combinations, the first rule produced 31 unsupported yes answers and the latest-date rule produced 25. The strict rule produced none by construction and left 26 carts on hold. The [case ledger](/research/2026-12-22/delivery-v1/results.json) gives each combination equal weight. A shop needs its own mix to estimate the resulting support queue.',
        'Our [earlier review-card pilot](/intelligence/analysis/ai-review-card-pilot-ceiling-result) found no accuracy gain from adding a note on its test set. Here the practical question comes before anyone writes a note. Can the reviewer see which quotes are missing?'
      ]
    },
    {
      id: 'pilot', title: 'Give support a refresh queue',
      paragraphs: [
        'Start with a read-only copy of split carts from a single shift. Save the required groups separately from the quote response. If both lists come from the response, a missing battery can vanish from the test too.',
        'Use the [support field card and AI prompt](/research/2026-12-22/delivery-v1/card.md). Ask a support lead to label the same snapshots independently. For every hold, record the group, the reason, who can refresh the estimate and whether it was still open at handoff.',
        'Try deleting the battery quote and reversing the groups. A missing quote should trigger a hold in either order. Restore a valid Saturday estimate and the answer should flag the miss. Restore Friday and both groups now fit. Keep customer replies manual if a single unsupported yes slips through.',
        'Count supported answers alongside holds. An assistant that declines every request looks flawless if the only metric is mistakes. Bring those counts to the [operator tools](/tools) before modeling staffing or changing service levels.'
      ]
    },
    {
      id: 'methods', title: 'Reproduce the audit',
      paragraphs: [
        'AI-assisted research and review. MarketplaceBeta read all 731 records in the two UTC windows ending just before December 22, 2026. Eligibility removed 13, duplicate grouping removed six and the matched-domain rule retained 673 of 712. We required at least five eligible titles per domain in each window. Domains can include aggregators. Seasonal timing and repeated coverage can affect both periods.',
        'Download the [method](/research/2026-12-22/delivery-v1/protocol.md), [aggregate inputs](/research/2026-12-22/delivery-v1/domains.json) and [Python replay](/research/2026-12-22/delivery-v1/replay.py). Compare its output with the [results](/research/2026-12-22/delivery-v1/results.json) and [hashes](/research/2026-12-22/delivery-v1/SHA256SUMS). The test scored rules on fictional carts. No model or carrier was evaluated. Cite MarketplaceBeta Research, MB-DELIVERY-001 v1, this page and December 22, 2026. Keep the simulation label with the results.'
      ]
    }
  ],
  sources: [
    {label:'Amazon Now expansion',href:'https://www.aboutamazon.com/news/retail/amazon-now-expansion-300-cities-30-minute-delivery',context:'December 15, 2026. Current service announcement.'},
    {label:'Amazon and Zipline',href:'https://www.aboutamazon.com/news/company-news/amazon-zipline-drone-delivery-agreement',context:'December 18, 2026. Planned rollout.'},
    {label:'Shopify CartDeliveryGroup',href:'https://shopify.dev/docs/api/storefront/latest/objects/CartDeliveryGroup',context:'Read December 22, 2026. Group membership and options.'},
    {label:'MarketplaceBeta release files',href:root+'/results.json',context:'December 22, 2026. Headline shares and all synthetic cases.'}
  ]
} satisfies AnalysisArticle
