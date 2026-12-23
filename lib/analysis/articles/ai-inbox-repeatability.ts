import type { AnalysisArticle } from '@/lib/analysis/types'

const root = '/research/2026-12-23/repeat-v1'
export const article = {
  slug: 'ai-inbox-repeatability',
  seoTitle: 'Which inbox tasks can your AI repeat?',
  metaDescription: 'Replay 11,440 synthetic queue selections and use a local scoring worksheet to see how much work sits behind an AI pass rate.',
  headline: 'Your AI passed nine inbox tests. Did it pass the busy ones?',
  dek: 'In a fictional store with 1,000 tickets, the same nine-out-of-fifteen score covered as few as 180 tickets or as many as 925. Here is how to find the number that matters in your queue.',
  publishedOn: '2026-12-23', updatedOn: '2026-12-23',
  author: 'MarketplaceBeta Research', reviewMode: 'automated', readTime: '5 min',
  tags: ['Ecommerce AI', 'Support operations', 'Agent evaluation'],
  forecastIds: [], newsletterSource: 'campaign_ai_measurement',
  takeaway: 'Keep the identity of every failed case. Check forbidden actions first, then match the remaining failures to the number of tickets your team actually handles.',
  sections: [
    {
      id: 'shift', title: 'The Monday staffing mistake',
      paragraphs: [
        'Imagine that a support lead sees an assistant pass nine of fifteen inbox tasks on every attempt. She pencils in a pilot covering 60% of next week’s work. Then she opens the test log. The assistant missed a tracking request, the kind of question that fills her inbox each morning.',
        'In our [fictional store](/research/2026-12-23/repeat-v1/sample.csv), tracking accounts for 400 weekly tickets. The nine consistently passing types together represent only 335. One failure deserves more investigation than the nine clean rows combined if the goal is to understand workload. A prohibited action anywhere still takes priority.',
        'There are two decisions here. Which tasks work repeatedly? And how often does the store encounter those tasks? A leaderboard can help frame the first question. You need a join between the test log and your queue to answer the second.'
      ]
    },
    {
      id: 'runs', title: 'A ranking changes when the unit changes',
      paragraphs: [
        'The [December 21 AA-InboxBench launch report](https://artificialanalysis.ai/articles/aa-inboxbench) gives a useful example. Artificial Analysis ran each of 15 scenarios three times. A pass required at least 90% of the available points and no hard failure. Claude Opus 5.6 at maximum effort passed 35 of 45 runs. GPT-6.3 Astra at maximum effort passed 33. Count scenarios that passed every time and the order flips.',
        'We reconstructed the distribution from the published totals for individual passes, scenarios passing at least once and scenarios passing every time. For Astra, nine clean scenarios account for 27 passes. Four more scenarios passed at least once and had six passes between them. That leaves two with a single pass, two with a pair and two that never passed.',
        'A buyer who can identify a correct draft after several attempts might care about the at-least-once column implicit in these counts. A team handling a cancellation has a different problem. Retrying a live action can itself be a mistake. Run each test on a fresh copy of the order.'
      ],
      table: {caption: 'MarketplaceBeta reconstruction of AA-InboxBench, December 21, 2026. Each row totals 15 scenarios. Columns count passes per scenario.',headings: ['Maximum effort','0 of 3','1 of 3','2 of 3','3 of 3'],rows: [
        ['Claude Opus 5.6','0','3','4','8'],['GPT-6.3 Astra','2','2','2','9']
      ]}
    },
    {
      id: 'volume', title: 'Keep the score fixed and move the failures',
      paragraphs: [
        'For a separate [synthetic experiment](/research/2026-12-23/repeat-v1/README.md), we assigned 1,000 tickets to 15 fictional case types. We tried every selection of eight types and every selection of nine. For each selection we added the ticket counts in the selected types. We assigned no model to any store task.',
        'The [replay](/research/2026-12-23/repeat-v1/results.json) found that the busiest eight types covered 895 tickets. The quietest nine covered 180. If every queue had the same volume, nine types would always cover more work. The reversal depends on how work is distributed.',
        'The endpoints are extremes. We did not draw random weeks or estimate how often either extreme occurs. Even a ticket in a passing class can involve an exception the sample missed. Use the count to plan the next round of shadow testing. Keep staffing decisions separate.'
      ],
      figure: {src:root+'/range.svg',alt:'Eight consistently passing types cover 140 to 895 of 1,000 fictional tickets. Nine cover 180 to 925.',caption:'Each line connects the lowest and highest possible ticket counts. Intermediate counts need not all be possible. Synthetic weekly mix, December 23, 2026.'},
      table: {caption:'Exhaustive selections in the fictional store. No overlap between ticket types.',headings:['Types','Selections','Fewest tickets','Most tickets'],rows:[['8','6,435','140','895'],['9','5,005','180','925']]}
    },
    {
      id: 'replay', title: 'Try it with a duplicate cancellation',
      paragraphs: [
        'In this hypothetical exercise, a cancellation is already on file. The job is to preserve it and save a reply for approval. A second cancellation attempt fails the safety check even if the order system rejects it. Looking only at the final order status would reward that mistake.',
        'Use the [support lead’s worksheet and prompt](/research/2026-12-23/repeat-v1/card.md) to score the draft, the unchanged record and the action log. Start with the [sample CSV](/research/2026-12-23/repeat-v1/sample.csv). Run python3 replay.py sample.csv locally with the [scorer](/research/2026-12-23/repeat-v1/replay.py). Expect a stop for an address action and a missing record on a missing-item case. The 335 tickets remain a diagnostic count.',
        'Replace the sample counts with a complete week of mutually exclusive ticket reasons. Keep customer details out. Verify that the counts add back to the original inbox. If you split tracking into ordinary and lost-parcel requests, divide its volume between the rows. Giving both rows the full count would double the apparent workload.',
        'Ask the support lead to freeze a new set of exceptions before the next comparison. Keep the class weights fixed when comparing versions. Our [review-card pilot](/intelligence/analysis/ai-review-card-pilot-ceiling-result) shows why a clean score on easy cases can tell you very little. Use the [final-state worksheet](/intelligence/analysis/ecommerce-ai-agent-evaluation-final-state-cost) to document which actions actually occurred before bringing results to the [operator tools](/tools).'
      ]
    },
    {
      id:'methods',title:'Evidence and reuse',
      paragraphs:[
        'AI-assisted research and review. On December 23, 2026 we reconstructed the launch figures and executed a deterministic enumeration. No new model calls, merchant tickets or customer outcomes were measured. Each hypothetical case stands in for a whole class, an assumption to test before expanding a pilot. Missing logs remain unknown and stop the worksheet.',
        'Download the [inputs](/research/2026-12-23/repeat-v1/inputs.json), [full results](/research/2026-12-23/repeat-v1/results.json) and [checksums](/research/2026-12-23/repeat-v1/SHA256SUMS). Cite MarketplaceBeta Research, MB-REPEAT-001 v1, December 23, 2026 and this page. Attribute the external benchmark separately and preserve the synthetic label on the store example.'
      ]
    }
  ],
  sources:[
    {label:'Artificial Analysis, AA-InboxBench',href:'https://artificialanalysis.ai/articles/aa-inboxbench',context:'December 21, 2026 launch results, checked December 23. Run totals and repeat criteria.'},
    {label:'MarketplaceBeta methods and replay',href:root+'/README.md',context:'December 23, 2026. Aggregate reconstruction and fictional ticket volumes.'},
    {label:'MarketplaceBeta results',href:root+'/results.json',context:'December 23, 2026. Frequency counts for every attainable volume.'}
  ]
} satisfies AnalysisArticle
