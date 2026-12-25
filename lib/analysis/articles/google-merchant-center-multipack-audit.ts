import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  slug: 'google-merchant-center-multipack-audit',
  seoTitle: 'Google Merchant Center multipacks: audit AI feed edits',
  metaDescription: 'A 12-count title can imply six different feed decisions. Run a free offline checker and catch the errors that two matching records can hide.',
  headline: 'Should your AI put 12 in the multipack field?',
  dek: 'Two sellers can ship the same twelve cable clips and need different Google Merchant Center entries. Before approving an AI feed edit, ask what the packer actually picks.',
  publishedOn: '2026-12-25', updatedOn: '2026-12-25',
  author: 'MarketplaceBeta Research', reviewMode: 'automated', readTime: '5 min',
  tags: ['Google Merchant Center', 'Catalog operations', 'Ecommerce AI'],
  forecastIds: [], newsletterSource: 'campaign_ai_measurement',
  takeaway: 'Ask the warehouse for the number of intact manufacturer units in the offer. If the only evidence is a piece count in the title, hold the edit.',
  sections: [
    {
      id: 'pick', title: 'Follow a single order to the shelf',
      paragraphs: [
        'Imagine your listing says “Cable clips, 12 count.” The picker takes two sealed cards of six from a bin. An assistant copies 12 into the multipack field. Another assistant proposes 2. Both can quote a true number. Only the second has counted the units your shop combined.',
        'Under [Google’s multipack guidance](https://support.google.com/merchants/answer/6324488?hl=en), the retailer counts identical manufacturer-defined products grouped for sale. If the manufacturer packages a dozen clips together and you sell that pack unchanged, leave this field out. If your shop combines a dozen individually sold clips, 12 is the right proposal.',
        'That makes the picker’s next question surprisingly useful. “Do I pick a dozen loose sales units, or does a dozen arrive ready to sell?” A case used to replenish a shelf can hold many sales units. Check the unit offered to the buyer before treating a shipping carton as the answer.'
      ],
      figure: {src:'/research/2026-12-25/pack-v1/packs.svg',alt:'Twelve clips. One factory pack of twelve means omit. Two sixes, three fours, four threes, six pairs and twelve singles give 2, 3, 4, 6 and 12.',caption:'Each outlined box represents a manufacturer sales unit. The same twelve dots lead to six decisions in this synthetic example.'}
    },
    {
      id: 'limit', title: 'How much can the title tell you?',
      paragraphs: [
        'We built a [synthetic catalog](/research/2026-12-25/pack-v1/results.json) with every total from 2 through 24 clips. For each total we tried every way to sell intact, identical units of equal size. Twelve has six arrangements. A total of 11 has only two, a factory pack or eleven singles. Even there the title cannot decide the field.',
        'There were 83 arrangements for 23 different totals. For a given total, each arrangement requires a different answer. A rule that sees only that total and always gives the same answer can get at most one arrangement right per total. Giving it a more elaborate prompt cannot recover the missing packing record.',
        'An uneven catalog could make a shortcut look much better. A shop selling only unchanged manufacturer packs would get every example in that narrower catalog right by always omitting the field. Keep a deliberately mixed test set alongside a sample of your actual work.'
      ],
      table:{caption:'Correct proposals in the offline replay. Each arrangement counts once.',headings:['Rule','Correct'],rows:[
        ['Copy piece count','23 / 83'],['Always omit','23 / 83'],['Matched, accurate records','83 / 83'],['Matching but wrong records','0 / 83']
      ]}
    },
    {
      id: 'copied', title: 'When the warehouse and the feed agree for the wrong reason',
      paragraphs: [
        'We gave the [offline checker](/research/2026-12-25/pack-v1/check.py) a factory count and a packing instruction tied to an offer and revision. For each arrangement we separately removed a count, changed the number to pick, substituted another offer and supplied an old revision. It held all 332 damaged records.',
        'Then we changed both counts together. For example, the order really contains two cards of six. A bad import says three cards of four, and the assembly sheet copies the import. The total still comes to twelve. The checker proposes 3. The same trick passed the arithmetic with the wrong result in all 83 deliberately corrupted pairs.',
        'Ask a picker who has not seen the proposed value to report what leaves the bin. Check that against a manufacturer record outside the feed import. If the packing sheet and the listing come from the same spreadsheet, treat them as one source.'
      ]
    },
    {
      id: 'pilot', title: 'Run the check without touching a listing',
      paragraphs: [
        'Download the [example records](/research/2026-12-25/pack-v1/examples.json) and the checker into one folder. Run python3 check.py examples.json there. Expect OMIT, 2, HOLD and HOLD. The last two cases have a missing count and an inconsistent total. HOLD and OMIT are review instructions. Never upload those words as values.',
        'Give your assistant this first task. “Read these records offline. For each offer, identify the manufacturer unit and the number the seller combines. Cite a current source for each fact. Flag shared origins, conflicting versions and missing counts. Return a proposed integer, an omission or a hold with the next check. Do not change the feed.”',
        'Score the answer and the evidence separately. A model that guesses 2 from a title alone has failed the evidence check even if the picker later confirms 2. Conversely, a different current document may establish the same fact. Ask what the citation proves before marking it wrong.',
        'Use the [review card](/research/2026-12-25/pack-v1/review.md) to compare the assistant with an independent answer key. Include the copied error and require a reviewer to catch it before expanding the pilot. Our [review-card experiment](/intelligence/analysis/ai-review-card-pilot-ceiling-result) explains why easy cases can hide failures. For version changes, use the [late-result test](/intelligence/analysis/catalog-agent-out-of-order-results) alongside the [seller tools](/tools).'
      ]
    },
    {
      id: 'scope', title: 'What the test measures',
      paragraphs: [
        'AI-assisted research and review. MarketplaceBeta ran this deterministic exercise on December 25, 2026. All 83 clean arrangements were included. Mixed kits, opened packs and single-piece offers were outside scope. The reference key and clean inputs share a construction, so the perfect clean result checks the code. We measured neither a live model nor Google approvals. The review controls are our proposal.',
        'Cite MarketplaceBeta Research, MB-PACK-001 v1, December 25, 2026 and this article. Keep the synthetic label. The [protocol](/research/2026-12-25/pack-v1/README.md) and [checksums](/research/2026-12-25/pack-v1/SHA256SUMS) let you verify the files and repeat the results.'
      ]
    }
  ],
  sources:[
    {label:'Google Merchant Center Help · Multipack',href:'https://support.google.com/merchants/answer/6324488?hl=en',context:'Undated live field definition and examples, checked December 25, 2026.'},
    {label:'MarketplaceBeta · Packing arrangements',href:'/research/2026-12-25/pack-v1/results.json',context:'December 25, 2026. Complete synthetic rows, controls and decisions.'}
  ]
} satisfies AnalysisArticle
