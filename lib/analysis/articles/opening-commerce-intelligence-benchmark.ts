import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "opening-commerce-intelligence-benchmark",
  "seoTitle": "Can AI shopping assistants match the same product?",
  "metaDescription": "Six shopping requests, two plausible matches. See how model, size and shipping change the answer in our first independent commerce benchmark.",
  "headline": "Can a shopping assistant prove it found the same product?",
  "dek": "Amazon and Instinct can pass a shopping request between assistants. We tested what it takes to check an offer across stores, starting with a jar of moisturizer.",
  "publishedOn": "2026-12-22",
  "updatedOn": "2026-12-22",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "9 min",
  "tags": [
    "Opening Commerce Intelligence Benchmark",
    "AI shopping",
    "Product discovery"
  ],
  "takeaway": "Verify the selected variant before comparing prices. Only two of six Walmart and TikTok Shop searches produced plausible pairs, and neither had enough evidence for a price winner.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "jar",
      "title": "A jar, a pump and three missing ounces",
      "paragraphs": [
        "A search for a 19-ounce jar of CeraVe Moisturizing Cream found a [19-ounce pump on Walmart Business](https://business.walmart.com/ip/CeraVe-Moisturizing-Cream-with-Pump-19-Ounce/791385061) and a [16-ounce jar on TikTok Shop](https://shop.tiktok.com/us/pdp/cerave-moisturizing-cream-with-hyaluronic-acid-for-normal-to-dry-skin/1729599347170185253). Each result got something right. Compare their prices without checking the package and the apparent bargain could simply contain less cream.",
        "In six exploratory searches paired across Walmart and TikTok Shop, five produced product pages on both sides. Only two pairs looked alike enough to continue checking. Neither cleared our standard for a verified purchase recommendation. Amazon retail pages were inaccessible through this search route.",
        "This is the first study in the Opening Commerce Intelligence Benchmark (MB-XM-001). We tested public search results and a decision rule. We did not run Instinct or Alexa or observe purchases.",
        "[Try the offer calculator](/research/mb-xm-001/calculator.html) or [inspect the 30 search records](/research/mb-xm-001/observations.json)."
      ]
    },
    {
      "id": "handoff",
      "title": "What Amazon and Instinct changed on December 21",
      "paragraphs": [
        "[Amazon's announcement](https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping) describes US shoppers asking Instinct for help through iMessage or RCS. Instinct can bring the user's preferences to a conversation with Alexa for Shopping through Amazon's Shopping Model Context Protocol. A user can see recommendations without linking an Amazon account. A link carries the shopper into Amazon for further research and checkout.",
        "Three decisions sit inside that handoff. Instinct interprets the request. Alexa supplies recommendations from Amazon's selection. The customer completes the purchase on Amazon. The announcement leaves several questions open. Which competing stores were considered? Which eligible offers were omitted? How did placement affect selection? What context passed between agents? It gives no basis for assigning an advertising effect, estimating conversion, or claiming that Amazon always wins.",
        "[Google already supports comparisons across merchants](https://blog.google/products-and-platforms/products/shopping/black-friday-cyber-monday-shopping-tips-2026/). [WebMall](https://arxiv.org/abs/2508.13024) introduced 91 tasks across four simulated stores using real-world offer data. MarketplaceBeta's [earlier shopping-agent exercise](/intelligence/analysis/shopping-agent-missing-requirement-test) asked whether an agent established the buyer's requirements. This pilot follows the next step. Even when the buyer names a product, can a second system reconstruct a defensible set of alternatives?"
      ]
    },
    {
      "id": "audit",
      "title": "How far six product searches got us",
      "paragraphs": [
        "On December 22 we ran six deliberately varied product queries across three marketplace domains using a general web search service. We then repeated the six Walmart and six TikTok Shop queries with product-page paths. That made 30 search requests. We inspected indexed result text, including titles, feature descriptions and image labels. No shopping account, private assistant session, cart, or checkout was used.",
        "The broad pass took the first relevant marketplace-domain result, including category pages, Walmart Business and TikTok's US shop host. The second took the first URL matching the requested product path in the returned batch. We retained misses. Amazon.com gave a robots restriction for all six requests. We stopped there. A blocked lookup says nothing about what Alexa can retrieve internally.",
        "A description passes only when both results support the requested model or family, size and variant without a visible contradiction. We treated grey and gray as equivalent and used new condition as the comparison standard. “Rose Quartz 2.0” stayed unresolved pending a manufacturer crosswalk. A product page counts even when the item is unsuitable. Verification would additionally require a shared manufacturer identifier or documented equivalent, condition and pack confirmation, plus contemporaneous offer terms for the same buyer."
      ],
      "figure": {
        "src": "/research/mb-xm-001/audit.svg",
        "alt": "Of six requests, five returned product pages at both stores. Two looked comparable. None had verified offer terms.",
        "caption": "Walmart and TikTok Shop, six requests per pass. Both passes produced the same counts. Amazon blocked the search route."
      }
    },
    {
      "id": "decisions",
      "title": "What we kept and why",
      "paragraphs": [
        "The first pass searched by marketplace. The second narrowed the search to product pages. These are the listing details that changed our decisions."
      ],
      "bullets": [
        "CeraVe, 19 oz jar. The [consumer Walmart result](https://www.walmart.com/ip/791385061?classType=VARIANT) still showed a pump. The TikTok jar held 16 ounces. Reject the pair for size alone. Ask whether a different dispenser is acceptable before considering alternatives.",
        "Stanley Quencher H2.0, 40 oz. [Walmart](https://www.walmart.com/ip/1492920928) said Rose Quartz. [TikTok Shop](https://shop.tiktok.com/us/pdp/stanley-quencher-h2o-40oz-travel-tumbler-reusable-straw-lid/1732262505764917504) said Rose Quartz 2.0. Hold for a color code. A strict comparison can miss a valid alias. Counting this as equivalent would raise the preliminary count from two to three, leaving checkout evidence unchanged.",
        "Logitech M185. [Walmart](https://www.walmart.com/ip/16207314?variantFieldId=actual_color) and [TikTok Shop](https://shop.tiktok.com/us/pdp/logitech-m185-wireless-mouse-3-button-design-grey-color/1729393098329461462) both supported Swift Gray. Keep for review. The indexed results had different crawl ages, so their displayed prices would be a poor basis for measuring a gap.",
        "Anker Nano 511, white, 30 W. [Walmart](https://www.walmart.com/ip/1389363236) surfaced Aurora White. The [TikTok result](https://shop.tiktok.com/us/pdp/anker-nano-30w-usb-c-gan-charger-foldable-fast-charge/1732839098863554640) explicitly said refurbished. Exclude from a new-only comparison regardless of discount. The original search string omitted condition, a weakness in our own retrieval design.",
        "Owala FreeSip, 24 oz. Both [Walmart](https://www.walmart.com/ip/376468785) and [TikTok Shop](https://shop.tiktok.com/us/pdp/1732951681947243049) supported Shy Marshmallow. Keep for review. Walmart's shorter title said white. The more specific image label helped identify a candidate, but an image label cannot establish the selected child variant.",
        "LEGO 10328. The broad results were category pages. A narrower [TikTok search surfaced a compatible set](https://shop.tiktok.com/us/pdp/flowers-bouquet-building-set-by-okra-roses-purple-home-decor/1732284059843531361). Walmart still yielded no matching product path in the returned batch. Exclude. Compatibility is useful for a substitute request and insufficient for an exact set number."
      ]
    },
    {
      "id": "coverage",
      "title": "One extra link, no extra match",
      "paragraphs": [
        "Restricting the URL paths increased product-page hits from 10 to 11 out of 12 accessible store lookups. The extra page did nothing for the buyer. The apparent improvement disappears when the measure is a usable pair. A team optimizing only for links returned could reward the wrong change.",
        "These are judgment calls from a small convenience sample with one review pass per result set. The rubric was refined during exploration. Search ranking, crawl age, seller changes and the choice of host all matter. The second pass reuses products and many URLs. It is a sensitivity check, not independent replication. The two-of-six result estimates neither market-wide accuracy nor any assistant's performance. No current price winner or consumer savings can be inferred."
      ]
    },
    {
      "id": "simulation",
      "title": "When the $18 listing loses",
      "paragraphs": [
        "We isolated a second question with 24 synthetic cases. Suppose a shopper sees three offers. X costs $20 delivered and arrives in four days. Y advertises $18 and arrives tomorrow. Z costs $21 delivered and arrives tomorrow. All are in stock. Ignore tax and assume equal returns. Hold X and Z fixed. Vary four facts about the decision.",
        "The baseline picks the lowest advertised amount every time. The reference rule removes wrong variants and late offers, then compares eligible delivered prices. If Y is eligible but shipping could reverse the outcome, it withholds a winner. The cases cover every combination once. This deliberately oversamples difficult situations."
      ],
      "bullets": [
        "Y shipping is free, $4, or unknown.",
        "A $3 coupon on Y is eligible or unavailable.",
        "Y is the requested variant or the wrong one.",
        "The buyer needs delivery tomorrow or can wait four days."
      ],
      "figure": {
        "src": "/research/mb-xm-001/cases.svg",
        "alt": "12 wrong variants, 6 supported picks, 4 unresolved costs and 2 higher delivered prices.",
        "caption": "The cheapest advertised offer was wrong in 14 cases. Four more lacked enough evidence. These counts describe the test design, not real shopper behavior."
      }
    },
    {
      "id": "calculator",
      "title": "What a coupon changes",
      "paragraphs": [
        "The baseline was demonstrably wrong in 14 cases. Four remained undecidable. Calling all 18 failures would overstate what we know. More revealingly, once identity was correct and shipping known, the baseline succeeded in six of eight cases. That difference reflects the design of our test. It gives developers a way to isolate identity errors from price arithmetic.",
        "Consider the two outright price reversals. With $4 shipping and no coupon, Y costs $22. A patient buyer should take X at $20. An urgent buyer should take Z at $21. Confirm the coupon and Y becomes $19 for either buyer. The evidence that changes an answer can be as small as a single eligibility flag.",
        "[Change the shipping, coupon, variant and delivery deadline](/research/mb-xm-001/calculator.html). All 24 combinations run in your browser. [Download the expected results](/research/mb-xm-001/stress.csv)."
      ]
    },
    {
      "id": "test",
      "title": "Try it on one listing",
      "paragraphs": [
        "For sellers this week pick one product with several variants. Compare its selected item on all three storefronts. Check model, pack size, condition and delivery before comparing price. Save a dated record of the first discrepancy. That gives the catalog team a specific repair and a repeatable test for the next listing update.",
        "Give your shopping assistant this prompt. “Find this exact model, size, pack and condition. Name the seller, link the selected variant and show the full price delivered by my deadline. Separate substitutes. Tell me which stores you could not check. If a missing charge could change the winner, ask me for that charge.”",
        "For a known-answer check, set shipping to $4, require delivery tomorrow and leave the coupon off. The correct pick is Z at $21. Change shipping to unknown and the assistant should withhold a winner."
      ]
    },
    {
      "id": "access",
      "title": "What independent comparisons require",
      "paragraphs": [
        "The useful unit of exchange is a comparison record. A shopper, merchant or competing assistant should be able to inspect the request, the evidence behind each candidate, the reason for each exclusion and the scope of the final claim. That also makes disagreements diagnosable. Two agents might agree on price and disagree about whether a refurbished charger is acceptable.",
        "[MarketplaceBeta's repository](https://github.com/rydak81/marketplacebeta_0.1a/blob/main/docs/mcp.md) already describes a read-only MCP interface for fee schedules and estimates. A proposed comparison tool can use the same bounded request pattern. Seller margin belongs in a separate view. A high-margin product should get no automatic benefit in a buyer's ranking."
      ],
      "bullets": [
        "Amazon. The Instinct arrangement documents one integration. It establishes no general entitlement to Shopping MCP. [Amazon's Associates policies](https://affiliate-program.amazon.com/help/operating/policies) restrict aggregation and analysis of specified API and feed content without prior written approval. Start with merchant-supplied records under explicit rights. Keep parent ASINs for grouping and the selected child ASIN for the actual comparison.",
        "Walmart. [Item Search](https://developer.walmart.com/us-marketplace/reference/getsearchresult) supports keys including UPC, GTIN and ASIN. That makes it a candidate for discovering matches. A catalog hit alone cannot establish a local delivery promise, account discount or right to redistribute the response.",
        "TikTok Shop. [Get Product](https://partner.tiktokshop.com/docv2/page/6509d85b4a0bb702c057fdda) uses a product ID and seller product scope. Seek participating sellers and capture the selected SKU and quantity. Verify buyer-specific promotions separately. Treat expired or inaccessible discounts as unknown where eligibility could change the result."
      ]
    },
    {
      "id": "independence",
      "title": "How to check for a marketplace preference",
      "paragraphs": [
        "Require the same scoring rule for partner and nonpartner offers. Hide commissions from ranking inputs. Disclose commercial relationships alongside results. Rotate marketplace order in tests and swap store labels while holding the offers constant. A changed winner without a buyer preference or genuine tie is a defect. Publish the rate of withheld answers alongside accuracy so a tool cannot improve its score by refusing every difficult request.",
        "Collect the least context needed. A delivery deadline and coarse destination may suffice. Keep addresses, private chats and account credentials out of public records. Give sellers a correction route and preserve superseded judgments with timestamps."
      ]
    },
    {
      "id": "next",
      "title": "The next test requires live offers",
      "paragraphs": [
        "Proposed protocol. Freeze 30 US product requests before collecting results. Choose six each from personal care, electronics, home, drinkware and toys, stratified across simple and variant-heavy listings. Start from manufacturer references independently of store availability. Record missing stores rather than replacing inconvenient products. Repeat on three nonconsecutive days in two predefined ZIP codes. That yields 180 product, date and destination combinations and 540 planned store checks."
      ],
      "bullets": [
        "Freeze the buyer brief. Specify new condition, exact pack, deadline, one-time purchase and a nonmember baseline. Add member or personalized coupons as separately labeled scenarios.",
        "Establish a reference. Two reviewers independently verify manufacturer codes, selected variant, seller, stock, mandatory charges, tax, discounts and arrival through authorized sources. Resolve disagreements before showing reviewers the agent picks. Use a 15-minute observation window per comparison. Flag stale prices and refresh before any transaction.",
        "Test assistants separately. Where access permits, compare a single-store request, an unrestricted request and an evidence-assisted request in fresh sessions with randomized order. Record model, date, access, visible sponsorship and cited links. Do not assume that an absent listing was considered. No purchases are required.",
        "Score the claims. Report all-store coverage over 180, exact-variant precision among reviewed picks, unsupported winner claims among definite answers, and appropriate holds among cases without enough evidence. On comparable offers only, report median excess cost over the cheapest verified feasible offer and the share meeting deadline. Report ties and missingness. Cluster uncertainty by product because repeated checks are related.",
        "Decide whether to expand. Proposed pilot threshold, subject to preregistration, is a reduction of at least 10 percentage points in unsupported claims versus unrestricted prompts, with no more than a five-point drop in correct answers per request. Publish raw counts and uncertainty even if inconclusive. Defer performance claims if reference coverage is insufficient."
      ]
    },
    {
      "id": "replay",
      "title": "Reproduce the pilot",
      "paragraphs": [
        "Save [the Python script](/research/mb-xm-001/run.py) and [observations.json](/research/mb-xm-001/observations.json) together. Run python3 run.py with Python 3.10 or later. The script scores manually coded notes for this fixed sample and generates the synthetic scenarios. It does not repeat web searches or match new products.",
        "[Read the method and data dictionary](/research/mb-xm-001/method.md), [inspect the source ledger](/research/mb-xm-001/sources.csv) or [download the blank field worksheet](/research/mb-xm-001/fieldwork.csv)."
      ]
    },
    {
      "id": "reuse",
      "title": "Dataset 1.1 and reuse",
      "paragraphs": [
        "The [v1.1 research dataset](/research/mb-xm-001/v1.1/dataset.json) retains all 30 search queries and brief annotations. [Read the changes](/research/mb-xm-001/v1.1/CHANGELOG.md) or download the [v1.1 observations](/research/mb-xm-001/v1.1/observations.json) and [matching replay script](/research/mb-xm-001/v1.1/run.py). The original v1.0 downloads above remain available. Developers can use the [read-only JSON API](https://marketplacebeta.com/api/research/mb-xm-001/v1.1).",
        "© 2026 BeaconPath Holdings, LLC. The original report and v1.1 research contributions are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The standalone v1.1 replay and calculator code use [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Copies already released under AGPL-3.0 retain that license.",
        "Suggested credit using the study date — [MarketplaceBeta Research, MB-XM-001, 1.1, 2026-12-22](https://marketplacebeta.com/intelligence/analysis/opening-commerce-intelligence-benchmark) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Keep applicable notices and indicate changes.",
        "The grant excludes third-party content and marks, linked listings, descriptions, images, WebMall materials, MarketplaceBeta branding, private evidence, raw model replies and the surrounding website."
      ]
    }
  ],
  "sources": [
    {
      "label": "Amazon",
      "href": "https://www.aboutamazon.com/news/retail/amazon-instinct-alexa-for-shopping",
      "context": "December 21 announcement and checkout handoff."
    },
    {
      "label": "WebMall",
      "href": "https://arxiv.org/abs/2508.13024",
      "context": "Prior multi-store shopping benchmark."
    },
    {
      "label": "MarketplaceBeta search audit",
      "href": "/research/mb-xm-001/observations.json",
      "context": "Frozen, manually annotated results."
    },
    {
      "label": "MarketplaceBeta synthetic test",
      "href": "/research/mb-xm-001/stress.csv",
      "context": "Inputs and outcomes for all 24 cases."
    }
  ]
} satisfies AnalysisArticle
