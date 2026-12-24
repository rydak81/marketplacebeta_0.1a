import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  slug: 'tiktok-shop-weekly-report-mix-test',
  seoTitle: 'TikTok Shop weekly report: check the video mix',
  metaDescription: 'Both video groups improved, yet value per thousand views fell. Test a TikTok Shop weekly report with a free calculator before ordering a reshoot.',
  headline: 'Your TikTok Shop numbers fell. Should you reshoot the video?',
  dek: 'In our fictional shop, merchandise value per thousand views fell from $84 to $46 while both sets of videos improved. A change in which videos got the views explains the apparent contradiction.',
  publishedOn: '2026-12-24', updatedOn: '2026-12-24',
  author: 'MarketplaceBeta Research', reviewMode: 'automated', readTime: '5 min',
  tags: ['TikTok Shop', 'Seller analytics', 'Ecommerce AI'],
  newsletterSource: 'campaign_ai_measurement', forecastIds: [],
  takeaway: 'Before paying for a new cut, recalculate this week’s rate using last week’s view shares. If the decline disappears, investigate where the views went first.',
  sections: [
    {
      id: 'decision', title: 'The Monday production meeting',
      paragraphs: [
        'Imagine you sell a compact drill guide. Your demo videos show how the jig keeps a bit straight. A second set shows the finished shelf. Between them they get 10,000 views each week. The merchandise value attributed to those videos drops from $840 to $460. Your editor has a slot tomorrow. Which set should she remake?',
        'Start by asking for the view counts behind the weekly summary. The [TikTok Shop Weekly Report guide](https://seller-us.tiktok.com/university/essay?knowledge_id=3068864036783880) describes reviews of content, creators and products that can lead to tasks. The [December 18 AI Workbench guide](https://seller-us.tiktok.com/university/essay?knowledge_id=649190931056402) describes a gradual US rollout to eligible shops. You can do the following check outside the tool with comparable records. This is our own exercise, independent of how TikTok generates its recommendations.',
        'Keep the product fixed. In this example each video belongs to one group and each attributed order counts once. Divide the group’s attributed merchandise value by its views and multiply by 1,000. The result is a rate in dollars. The table shows the [fictional ledger](/public/research/2026-12-24/mix-v1/sample.csv) in dollars instead of cents.'
      ],
      table: { caption: 'One SKU. Each row covers a disjoint set of videos in one week. USD per 1,000 views is rounded here to whole dollars without loss.',
        headings: ['Week / set','Views','Value','Per 1k'], rows: [
          ['A · Demo','8,000','$800','$100'],['A · Shelf','2,000','$40','$20'],
          ['B · Demo','2,000','$220','$110'],['B · Shelf','8,000','$240','$30']
        ] }
    },
    {
      id: 'mix', title: 'Run the same week with the old split',
      paragraphs: [
        'The demo improved by $10 per thousand views. So did the shelf video group. But the demo’s share of views fell from 80% to 20%. The shelf group now accounted for most views at a much lower rate.',
        'Keep the new rates and give the demo its old 80% share. Its contribution is 0.80 × $110, or $88. The shelf contributes 0.20 × $30, or $6. Together that makes $94 per thousand views. That is $10 above the first week. Moving from the old split to the actual new split takes $48 away, leaving the observed $46.',
        'That $48 is an accounting difference. It does not tell us what those extra demo views would have earned. The next viewers could have very different intentions. Check whether a demo stopped running, a promotion ended or a variant went out of stock before spending the production slot.'
      ],
      figure: {src:'/public/research/2026-12-24/mix-v1/mix.svg',alt:'Synthetic dollars per thousand views. Week A was 84, Week B was 46, and Week B at Week A shares was 94.',caption:'The bottom bar holds view shares constant. Only the first two bars describe the fictional ledger as recorded.'}
    },
    {
      id: 'stress', title: 'How far do views have to move?',
      paragraphs: [
        'The gap between these two rates is $80. Every percentage point of views shifted from demo to shelf therefore costs $0.80 in the blended rate at fixed Week B rates. A shift of 12.5 percentage points exactly cancels the $10 improvement. A ten-point shift still leaves a $2 gain. A fifteen-point shift produces a $2 decline.',
        'We ran the [calculator](/public/research/2026-12-24/mix-v1/replay.py) with the demo share set anywhere from 10% to 90% in five-point steps for each week. Of the 289 possible pairs of splits, 105 showed a decline despite both groups improving. With neither group improving and both rates flat, 136 showed a decline. In all 17 cases where shares stayed put, the improvement came through in full in the first test.',
        'These are deliberately chosen scenarios. The count cannot tell you how often this happens on TikTok. You can inspect [every result and the flat-rate control](/public/research/2026-12-24/mix-v1/results.json).'
      ]
    },
    {
      id: 'pilot', title: 'Give the assistant a checkable job',
      paragraphs: [
        'Use two closed weeks with the same time for orders to be attributed. Reconcile the video groups to the video totals, keeping creator and channel reports separate so the same order cannot enter twice. If one set has no views or a new video has no comparable history, separate it and narrow the claim. A missing rate is unknown.',
        'Try this prompt on the example first. “Use only my table. Show each group’s value per thousand views. Apply the earlier view shares to the later rates. Split the observed change into the change at fixed shares and the remaining mix effect. Stop for missing denominators. Do not edit campaigns.”',
        'Expect $84, $46 and $94. Delete the demo view count and check that the assistant stops. The [review card](/public/research/2026-12-24/mix-v1/operator.md) includes the full instructions, sample checks and a local scoring workflow. Our [inbox repeatability study](/intelligence/analysis/ai-inbox-repeatability) explains why the cases that pass matter as much as the total.',
        'If a specific video group also deteriorated, inspect the offer, stock and audience alongside the footage. Log your intended decision before and after this review. If a reshoot still makes sense, change one element and specify the next comparison before filming. Use the [seller tools](/tools) for a separate margin check. Merchandise value alone cannot pay the editor’s bill.'
      ]
    },
    {
      id: 'methods', title: 'Method and reuse',
      paragraphs: [
        'AI-assisted research and review. MarketplaceBeta ran this deterministic simulation on December 24, 2026. All 289 pairs were complete. We used the earlier mix as the reference. When groups improve by different amounts, choosing the later mix can change the allocation between effects. No seller accounts or live AI recommendations were tested.',
        'Cite MarketplaceBeta Research, MB-MIX-001 v1, December 24, 2026 and this page. Keep the synthetic label. See the [protocol](/public/research/2026-12-24/mix-v1/README.md) and [checksums](/public/research/2026-12-24/mix-v1/SHA256SUMS) to reproduce the calculation.'
      ]
    }
  ],
  sources: [
    {label:'TikTok Shop US · Weekly Report',href:'https://seller-us.tiktok.com/university/essay?knowledge_id=3068864036783880',context:'Updated November 4, 2026. Review sections and workflow, checked December 24.'},
    {label:'TikTok Shop US · AI Workbench',href:'https://seller-us.tiktok.com/university/essay?knowledge_id=649190931056402',context:'Updated December 18, 2026. Eligibility and weekly reporting, checked December 24.'},
    {label:'MarketplaceBeta · MB-MIX-001 v1',href:'/public/research/2026-12-24/mix-v1/README.md',context:'December 24, 2026. Original simulation and reuse instructions.'}
  ]
} satisfies AnalysisArticle
