import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  slug: 'product-photo-qa-accuracy-trap',
  seoTitle: 'AI product photo QA: the 91% accuracy trap',
  metaDescription: 'Try a 1,000-SKU synthetic photo audit, see what random checks miss and calculate when a second shot pays for itself.',
  headline: 'The 91% accuracy trap in AI product photography',
  dek: 'A simulated edit matched 910 of 1,000 originals while losing every hidden mark. Try the test and build a reshoot list before your next edit.',
  publishedOn: '2026-12-21', updatedOn: '2026-12-21',
  author: 'MarketplaceBeta Research', reviewMode: 'automated', readTime: '6 min',
  tags: ['Product photography', 'Catalog operations', 'AI image editing'],
  forecastIds: [], newsletterSource: 'campaign_ai_measurement',
  takeaway: 'Ask for a reference while the item is still on the studio bench. Once it ships back to the client, a missing angle can turn a simple question into a second shoot.',
  sections: [
    {
      id: 'bench', title: 'Would you sign off on the drill on the left?',
      paragraphs: [
        'A used drill arrives with a price tag on its side. The retoucher removes the tag. The reviewer checks the lighting, the edge and the grain of the yellow plastic. Everything looks right. Then the photographer sends a second shot. There was a mark under the tag.',
        'In this illustration the smooth patch makes a specific promise to a buyer. It says the casing is unmarked there. Which file in the job folder supports that promise?',
        'Try the [interactive photo lab](/research/photo-qa-v1/lab.html). Switch from the tagged photo to guessed fill, then reveal the reference. Move the marking halfway out. Two of its four cells are visible, enough to flag a problem but insufficient to reconstruct its shape. The [original visibility test](/intelligence/analysis/ai-product-photo-hidden-detail-test) explains why another generation cannot supply the missing observation.'
      ],
      figure: {src:'/research/photo-qa-v1/drill.svg',alt:'A tag covers a yellow drill. Plain fill removes the four dark squares that a second view reveals.',caption:'Illustration of a hypothetical edit. Both possible casings look identical under the opaque tag.'}
    },
    {
      id:'mix', title:'How a spreadsheet can give a bad edit a good score',
      paragraphs:[
        'We built a catalog with one photo per fictional child SKU. In 400 photos the obstruction sits entirely on the backdrop. We assume those edits preserve the outline. Of 600 tags over the product, 510 cover plain casing and 90 cover a mark. The editing rule fills every covered surface with plain casing.',
        'That rule gets 910 images right without identifying a single mark. The 91% comes directly from the mix we chose. In a second catalog with the same 600 surface edits but twice as many concealed marks, the very same rule would score 82%. Comparing the two studios on raw accuracy would penalize the studio that received the harder work.',
        'There is a second trap. Draw ten images uniformly without replacement. Even with a perfect reference check, the chance of drawing zero errors is 38.8%. At 32 images it falls to 4.7%. We calculated the fraction of all possible samples drawn entirely from the 910 correct images. These sample fractions depend on this exact batch. A reviewer who sees only the finished image may miss even an error in the sample.'
      ]
    },
    {
      id:'review', title:'The studio still has 174 images to resolve',
      paragraphs:[
        'Require a second view for every product overlap. In our middle scenario, every fifth surface lacks one. That puts 120 images on hold, including 18 with hidden marks. Of the 72 remaining marked surfaces, a reviewer catches three in four. That sends 54 edits back and leaves 18 errors among 826 released images.',
        'A manager quoting the job needs both numbers. The client gets 808 correct images on the first pass. The studio owes 120 reference checks and 54 corrections. Even perfect review would still leave 90 rejected edits to replace. Count [complete galleries](/intelligence/analysis/ai-product-gallery-release-yield) before promising a launch date.'
      ],
      table:{caption:'First decisions for the same 1,000 synthetic images. Each row sums to 1,000. No rework included.',headings:['Review','Correct release','Wrong release','Hold','Reject'],rows:[
        ['Unchecked','910','90','0','0'],['80% references, 75% detection','808','18','120','54'],['Ideal verification','910','0','0','90']
      ]}
    },
    {
      id:'zones', title:'Put the three zones on the shot list',
      paragraphs:[
        'At intake, outline each proposed removal on a copy of the original. Ask the editor to write one buyer question beside each covered area. For the drill, use “Is there a model mark below the vents?” That gives the photographer a target for the next frame.',
        'Use the [agency field card and AI prompt](/research/photo-qa-v1/kit.md) to collect the original, marked copy, reference where required and exact final export. A missing reference means hold. A visible mismatch means reject. A human signs off on the specific revision. If the second shot is good enough, use it directly.'
      ],
      bullets:[
        'A · Backdrop only. Edit, then inspect the silhouette against the original. Look for a clipped chuck or missing accessory.',
        'B · Product surface. Pause. Move the tag and photograph the same unit from the same angle, with the vents in frame.',
        'C · Uncertain edge. Widen the shot until the entire outline is visible. If the item has left the studio, choose an unobstructed original or keep the view pending.'
      ]
    },
    {
      id:'cost', title:'What would the second shot have to prevent?',
      paragraphs:[
        'In a hypothetical 90-day job, allow two minutes per background edit and six per surface edit at $45 an hour. That is 4,400 minutes, or $3,300. Add reshoots and delay costs before quoting. At 50 orders per affected SKU, the 90 wrong images represent 4,500 orders. Assume an extra 12 percentage points of returns from those errors. That gives 540 extra returns.',
        'Suppose corrections prevent half of them and sales volume holds. At $13 of avoidable cash outflow per return, 270 avoided returns save $3,510, leaving only $210 after labor. An extra $300 shoot would put cash $90 underwater. Under an alternative $29.50 total contribution swing, the same 270 returns yield $4,665 after labor, before the extra shoot. The contribution view already includes the direct loss.',
        'At half prevention, cash breaks even at 11.28 extra percentage points. At five points, the expected cash result is a loss of $1,837.50. Use the [calculator](/research/photo-qa-v1/lab.html#model) to change the inputs. Its default repairs every intercepted defect, equivalent to 80% prevention here. Set prevention after repair to 62.5% to reproduce the half-prevention example. Benefit divided by cost gives the multiple. Subtract cost before dividing for net ROI.'
      ]
    },
    {
      id:'pilot', title:'Run a blind check on your next shoot',
      paragraphs:[
        'Select a consecutive batch before editing. Record the child SKU, physical unit, condition, angle and revision. Capture an unobstructed reference for each, then keep it from the editor. Save the normal release decision before a second reviewer uses the reference. Keep the trial offline.',
        'Score each final as matching, conflicting or unobservable. Record proposed releases that conflict with known details, holds on verifiable items, minutes and complete galleries. Stop on any proposed release with a material mismatch or unresolved product detail. Investigate the cause before expanding. If there are no concealed details in the batch, add a separate challenge set and report it separately.',
        'For a custom workflow, bring the [field card](/research/photo-qa-v1/kit.md) and one sanitized example to [the operator tools](/tools). Start with a read-only shot request queue.'
      ]
    },
    {
      id:'method', title:'Reproduce the test',
      paragraphs:[
        'AI-assisted research and review. On December 21, 2026 we replayed the December 9 SQL and implemented the Gemini-assisted scenario as deterministic rules. All 1,000 records have assigned truth. Missing references are simulated. No image model or human reviewer was scored. The cost inputs are hypothetical. The test cannot estimate suppression, returns or seller savings.',
        'Download the [protocol](/research/photo-qa-v1/protocol.md), [Python replay](/research/photo-qa-v1/replay.py) and [SQL](/research/photo-qa-v1/hidden-detail-test-2026-12-09.sql). Compare your output with the [case file](/research/photo-qa-v1/cases.csv), [results](/research/photo-qa-v1/results.json) and [file hashes](/research/photo-qa-v1/SHA256SUMS). Cite MarketplaceBeta Research, this URL, December 21, 2026 and photo-qa-v1. Keep the synthetic label with reused figures.'
      ]
    }
  ],
  sources:[
    {label:'MarketplaceBeta visibility experiment',href:'/intelligence/analysis/ai-product-photo-hidden-detail-test',context:'December 9, 2026. Original paired grid and shot list.'},
    {label:'Photo QA v1 results',href:'/research/photo-qa-v1/results.json',context:'December 21, 2026. Frozen batch, sampling probabilities and six economic scenarios.'},
    {label:'Gallery release worksheet',href:'/intelligence/analysis/ai-product-gallery-release-yield',context:'December 15, 2026. Required views by child SKU.'}
  ]
} satisfies AnalysisArticle
