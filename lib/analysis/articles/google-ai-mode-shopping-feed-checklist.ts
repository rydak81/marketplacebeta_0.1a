import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  "slug": "google-ai-mode-shopping-feed-checklist",
  "seoTitle": "Google AI Mode shopping: feed checklist",
  "metaDescription": "Google publishes no ranking factors for products in AI Mode, but it says what feeds it. A checklist for Merchant Center price, stock, facts and reviews.",
  "headline": "Google AI Mode shopping: what decides which products get shown, and a feed checklist",
  "dek": "Google hasn't published a list of ranking factors for products in AI Mode. Its own pages do say where the product data comes from and what keeps it accurate, so your Merchant Center feed is the part you can fix today.",
  "publishedOn": "2026-12-31",
  "updatedOn": "2026-12-31",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "10 min",
  "tags": [
    "AI and commerce",
    "Google"
  ],
  "takeaway": "Before paying for any AI Mode optimization service, make the price, stock and key facts in your Merchant Center feed match your product pages exactly, then add highlights and real buyer questions to your best sellers.",
  "forecastIds": [
    "F12"
  ],
  "newsletterSource": "campaign_kw_google_ai_mode_shopping",
  "cover": {
    "src": "/images/analysis-covers/google-ai-mode-shopping-feed-checklist.jpg",
    "alt": "A blue daypack with a $74 sale tag. In this illustrative example the product feed still lists the same pack at $89.",
    "caption": "A hypothetical 30-liter daypack. The seller can check the feed price against the sale page before investigating its visibility in AI shopping."
  },
  "sections": [
    {
      "id": "what-changed",
      "title": "What changed?",
      "paragraphs": [
        "Imagine you sell a 30-liter waterproof daypack from your own online store and send it to Google through Merchant Center. This is a hypothetical. A shopper asks Google's AI Mode for a waterproof daypack that fits a 16-inch laptop and works as a carry-on. Your bag does all three. But your feed title says \"Trail Pack 30L, Black,\" the description says \"weather-resistant,\" the laptop sleeve size is printed only on your third image, and your feed still says $89 while a weekend sale has the site at $74. Nothing in that feed tells Google the bag fits the request, and the price doesn't match the page.",
        "That gap is what this piece is about. Google [announced shopping in AI Mode](https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/) on May 20, 2025, describing it as Gemini working with its Shopping Graph, which Google said holds more than 50 billion product listings, with more than 2 billion refreshed every hour. In its [November 13, 2025 update](https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/), Google said AI Mode shopping answers pull together details like price, reviews and inventory, and can show a side-by-side comparison table that includes insights from reviews.",
        "Through 2026, Google added tools aimed at sellers. On [January 11, 2026](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/), it announced dozens of new Merchant Center data attributes for conversational shopping, including answers to common product questions and compatible accessories or substitutes. Its [Merchant Center Help page on conversational attributes](https://support.google.com/merchants/answer/17085370?hl=en) now lists six of them. On [September 16, 2026](https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/), Google made AI performance insights in Merchant Center generally available in Australia, Canada, India, New Zealand and the US. And Google's [Search Central guide to generative AI features](https://developers.google.com/search/docs/appearance/ai-features), last updated December 2, 2026, spells out what does and doesn't matter for AI Overviews and AI Mode.",
        "What Google has not published is a list of ranking factors that decide which products AI Mode shows. We looked. The guidance it does publish points one way: the product data you send, and the pages that data points to.",
        "If you're working on other AI channels too, our [ChatGPT shopping product feed checklist](/intelligence/analysis/chatgpt-shopping-product-feed-checklist) covers OpenAI's feed, our [guide to agentic commerce protocols](/intelligence/analysis/agentic-commerce-protocols-for-sellers) covers checkout, including Google's Universal Commerce Protocol, and our [Rufus listing guide](/intelligence/analysis/optimize-amazon-listings-for-rufus) covers Amazon's assistant. This piece stays on Google."
      ]
    },
    {
      "id": "why-should-i-care",
      "title": "Why should I care?",
      "paragraphs": [
        "Google's [Search Central guide](https://developers.google.com/search/docs/appearance/ai-features) says its generative AI features, AI Mode included, are rooted in its core Search ranking and quality systems. It describes query fan-out: the model runs several related searches at the same time to gather more results. Google's own shopping example is a travel bag. Asked for a bag for a rainy May trip to Portland, Oregon, Google says AI Mode works out what makes a bag good for rain and long journeys, then suggests waterproof options with easy-access pockets.",
        "Our reading is that this is where the hypothetical daypack loses. If \"waterproof\" and \"fits a 16-inch laptop\" aren't written anywhere Google can read them, the facts that match the shopper's criteria aren't there to match. Google's guide says you don't need to chase every keyword variation, because its AI systems understand synonyms and general meanings. But a fact that's missing can't be understood in any wording.",
        "On products specifically, the guide says that where appropriate, AI responses can include product listings and product information, and that \"Using products like Merchant Center (such as Merchant Center feeds) and Google Business Profiles can help your products and services to be visible in both AI responses and other Google Search results.\" That's the closest Google comes to a direct instruction for sellers.",
        "Google also tells you what to skip. The same guide says you don't need an LLMS.txt file, because Google Search ignores it; you don't need to break content into small chunks or rewrite it for AI; and structured data isn't required for generative AI search, with no special schema.org markup needed. It still recommends structured data as part of your wider SEO, because it helps with rich results.",
        "Shoppers also ask longer questions in AI Mode. In an [October 28, 2026 post](https://blog.google/products/ads-commerce/ads-in-ai-mode-global/), Google said AI Mode queries are on average three times longer than traditional searches, citing its own US report from May 2026. The same post said click-through rates are already similar between sponsored and organic product list items in AI Mode, so unpaid listings show there alongside ads. Those are Google's figures, and we can't check them independently."
      ]
    },
    {
      "id": "what-does-this-mean",
      "title": "What does this mean for my business?",
      "paragraphs": [
        "Since Google won't say how it weighs one product against another in AI Mode, the useful question is narrower: what does Google say about the product data it uses, and what does it say gets a product disapproved or dropped? On that, its Merchant Center pages are specific.",
        "Price and stock come first. The [product data specification](https://support.google.com/merchants/answer/7052112?hl=en) says your feed price must match the price on your landing page, in your structured data and at checkout, and that any customer must be able to buy at that price without signing up for a membership program. Availability has to match your landing page, checkout pages and structured data too, and if an item is out of stock, the price must still be clearly visible on the page.",
        "Freshness is next. Google's [expiration date page](https://support.google.com/merchants/answer/6324499?hl=en) says all products expire from Merchant Center 30 days after their last refresh, unless you added them directly in Merchant Center. Google's [automatic updates](https://support.google.com/merchants/answer/3246284?hl=en) can correct price, sale price, availability and condition from your landing page. But Google says they aren't a replacement for regular updates, may not work for products whose price or stock changes more than once a day, and that a product may be disapproved instead of updated if Google finds a mismatch. For frequent changes, Google points to the Merchant API.",
        "The conversational attributes are optional, and Google says adding them won't affect the approval status of your existing products. It recommends adding them through a supplemental data source, and says you don't need to repeat details you already send in the description, product highlight or product detail fields. In its [September 16, 2026 post](https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/), Google said that during testing with lululemon, the brand's conversational attributes were incorporated 50% of the time in relevant product recommendations in AI Mode. That's one retailer in a Google test. It shows the data gets used in answers. It doesn't show a ranking lift.",
        "The same post said that, on average, merchants adopting core Merchant Center feed best practices see a 5% increase in conversions the following month. Google doesn't say that figure is specific to AI Mode, and we don't treat it that way.",
        "There's also a dated change. Google's [2026 product data specification update](https://support.google.com/merchants/answer/16989427?hl=en) raises the minimum resolution for product images to 500 by 500 pixels across all product categories, with enforcement starting January 31, 2027. Google says it began warning on April 14, 2026, and that it will optimize some smaller images itself and flag them in the Needs attention section.",
        "If you sell only on Amazon, Etsy or eBay, most of this isn't your lever. Our reading is that the marketplace decides what product data reaches Google for its listings. The checklist below is for sellers with their own store and a Merchant Center account."
      ],
      "table": {
        "caption": "What Google documents about AI Mode shopping, and what it doesn't",
        "headings": [
          "Question",
          "What Google's own pages say",
          "Our reading"
        ],
        "rows": [
          [
            "Is there a list of AI Mode ranking factors?",
            "None published",
            "Treat any such list as someone's guess"
          ],
          [
            "Where do product results come from?",
            "Gemini plus the Shopping Graph; Merchant Center feeds help",
            "Your feed is the main input you control"
          ],
          [
            "Do I need special markup or an LLMS.txt file?",
            "No. Structured data isn't required; LLMS.txt is ignored",
            "Spend that time on feed accuracy"
          ],
          [
            "Do conversational attributes get used?",
            "In a lululemon test, 50% of the time in relevant recommendations",
            "Worth testing on best sellers; not proof of rank"
          ],
          [
            "What if feed and page prices differ?",
            "Prices must match; a mismatch can mean disapproval",
            "Fix mismatches before anything else"
          ]
        ]
      }
    },
    {
      "id": "what-can-i-do-today",
      "title": "What can I do about it today?",
      "paragraphs": [
        "Start with your ten best sellers in Merchant Center and run each one through the checklist below. Most rows come straight from Google's Merchant Center and Search Central pages. Where a row is our suggestion rather than Google's rule, the last column says so.",
        "Here's how the hypothetical daypack scores. It passes 7 of the 14 checks, which is 50%. The fails are the ones a shopper's question would hit: the wrong price, and the missing facts."
      ],
      "table": {
        "caption": "Google AI Mode feed checklist: mark each row pass or fail",
        "headings": [
          "Check",
          "Where",
          "Pass when",
          "Source"
        ],
        "rows": [
          [
            "Price matches",
            "price, sale_price, page, checkout",
            "Same price everywhere, no membership needed",
            "Product data spec"
          ],
          [
            "Stock matches",
            "availability",
            "Feed, page and markup agree; price shown if out of stock",
            "Product data spec"
          ],
          [
            "Feed stays fresh",
            "Scheduled uploads or Merchant API",
            "Refreshed well inside 30 days; API if prices change daily",
            "Expiration date help"
          ],
          [
            "Automatic updates on",
            "Merchant Center automations",
            "On for price and stock, as a backup only",
            "Automatic updates help"
          ],
          [
            "Identifiers",
            "gtin, brand, mpn",
            "Real GTIN where one exists; no \"Generic\" brand",
            "Product data spec"
          ],
          [
            "Buyer facts in text",
            "title, description",
            "Key specs written out, not only in images",
            "Our suggestion"
          ],
          [
            "Highlights",
            "product_highlight",
            "2 to 100 highlights, max 150 characters, no keywords",
            "Product data spec"
          ],
          [
            "Buyer Q&A",
            "question_and_answer",
            "Real buyer questions answered, not a repeat of the description",
            "Conversational attributes help"
          ],
          [
            "Variants",
            "item_group_id, variant_option",
            "Each variant names its size, color or other option",
            "Conversational attributes help"
          ],
          [
            "Related items",
            "related_product",
            "Accessories, required parts and substitutes linked",
            "Conversational attributes help"
          ],
          [
            "Images",
            "image_link",
            "At least 500 by 500 pixels before January 31, 2027",
            "2026 spec update"
          ],
          [
            "Reviews",
            "Product reviews data source",
            "At least 50 reviews collected, then submitted",
            "Product reviews help"
          ],
          [
            "Page markup",
            "Product structured data",
            "Price and availability match the feed",
            "Merchant listing guide"
          ],
          [
            "Page can be shown",
            "Indexing",
            "Product page indexed, crawlable and eligible for a snippet",
            "Search Central AI guide"
          ]
        ]
      },
      "bullets": [
        "Worked example, hypothetical daypack: passes stock, freshness, automatic updates, identifiers, variants, images and page indexing; fails price, buyer facts, highlights, Q&A, related items, reviews (32 collected, under 50) and page markup. That's 7 of 14, or 50%.",
        "Fix price and markup mismatches first. Of everything here, that's the one Google's pages tie to disapproval.",
        "Then write the facts buyers ask about into the title, description and product highlights. For the daypack: the waterproof claim, the laptop sleeve size and the carry-on dimensions.",
        "Add a few question_and_answer pairs to each best seller, taken from real customer emails and reviews. Use a supplemental data source, as Google recommends, so your main feed stays as it is. How many pairs to start with is our suggestion, not Google's.",
        "Check the Needs attention section for the warning \"Image too small for upcoming enforcement\" before January 31, 2027.",
        "If AI performance insights is available in your country, Google says the report includes an attribute completeness score showing which products are missing structured attributes shoppers search for. Read our [note on Google AI share of voice](/intelligence/analysis/google-ai-share-of-voice-impressions) before reporting a share gain as a win.",
        "Be wary of anyone selling a list of AI Mode ranking factors. Google hasn't published one, and its own guide tells site owners to review third-party advice on AI search carefully."
      ]
    },
    {
      "id": "faq",
      "title": "Questions sellers ask",
      "paragraphs": [],
      "bullets": [
        "Does Google publish the ranking factors for AI Mode shopping? No. Google's Search Central guide says its generative AI features are rooted in its core Search ranking and quality systems, and that Merchant Center feeds can help products be visible in AI responses. It doesn't list factors or weights for which products appear.",
        "Are AI Mode product results all ads? No. Google's October 28, 2026 post compares sponsored and organic product list items in AI Mode and says ads are labeled \"Sponsored.\"",
        "Do I need special schema markup or an LLMS.txt file for AI Mode? No. Google says structured data isn't required for generative AI search, there's no special schema.org markup to add, and Google Search ignores LLMS.txt files. Product structured data still helps your page qualify for merchant listing results.",
        "What are conversational attributes? Optional Merchant Center fields that Google says help AI systems understand your products: question and answer, document link, related product, item group title, variant option and popularity rank. Google says adding them won't affect the approval status of your existing products.",
        "How often should I update my feed? Products expire from Merchant Center 30 days after their last refresh. If your prices or stock change often, Google points to the Merchant API, and says automatic updates may not work for values that change more than once a day.",
        "Do reviews matter for AI Mode shopping? Google says AI Mode answers bring in reviews and can include insights from reviews in comparison tables. To show aggregated product ratings, Google asks you to collect at least 50 product reviews before signing up."
      ]
    },
    {
      "id": "research-sources-method",
      "title": "Research, sources and method",
      "paragraphs": [
        "On December 31, 2026, we re-read every Google page listed below. We used only Google's own documentation and announcements: Google Merchant Center Help, Google Search Central and Google's company blog.",
        "Verified on official Google pages: the Shopping Graph figures and Google's travel bag example of query fan-out (May 20, 2025 announcement); that AI Mode answers include price, reviews and inventory and can show comparison tables with review insights (November 13, 2025); the announcement of new conversational data attributes (January 11, 2026); the six conversational attributes, that they're optional and don't affect approval status, and the supplemental data source recommendation (Merchant Center Help); general availability of AI performance insights in five countries, the lululemon 50% figure and the 5% average conversion figure (September 16, 2026); queries three times longer and similar click-through rates for sponsored and organic product list items (October 28, 2026); the price and availability matching rules and product highlight limits (product data specification); the 30-day expiration (expiration date page); the limits of automatic updates and the disapproval risk (automatic updates page); the 50-review minimum (product reviews page); the 500 by 500 pixel image minimum and January 31, 2027 enforcement date (2026 specification update); and the statements on core ranking systems, Merchant Center feeds, structured data, LLMS.txt and indexing (Search Central guide, last updated December 2, 2026).",
        "The lululemon, 5% and click-through figures are Google's own claims about its own systems. We couldn't verify them independently, and Google doesn't say the 5% figure is specific to AI Mode.",
        "Reported by others: the pages that rank for this search are mostly SEO and AI agency blogs, and trade sites have reported Google testing new ad formats in AI Mode. We didn't use any of them as sources.",
        "Our reading and hypotheses: that missing facts can't match a shopper's criteria, that the feed is the main input a seller controls, that marketplace-only sellers don't control what reaches Google for marketplace listings, and the \"Buyer facts in text\" row of the checklist. Google doesn't document how it weighs products in AI Mode, and nothing here claims a ranking effect. The daypack is hypothetical: 7 passes out of 14 checks is 7 divided by 14, or 50%.",
        "This piece relates to F12 on our [forecast scorecard](/intelligence/forecasts): agentic commerce exceeds 2% of US e-commerce sessions by October 2027. F12 remains open and is due to resolve by October 31, 2027. The confirming indicator is session-share data from Adobe or Contentsquare; the invalidating indicators are platform-wide agent blocking or consumer disinterest. None of Google's figures above resolve that call, because none of them measure the share of US e-commerce sessions.",
        "For broader context, see our [marketplace intelligence hub](/intelligence), the [Intelligence Dossier](/intelligence/dossier) and our [marketplace fee pages](/fees)."
      ]
    }
  ],
  "sources": [
    {
      "label": "Google Search Central: Optimizing your website for generative AI features on Google Search",
      "href": "https://developers.google.com/search/docs/appearance/ai-features",
      "context": "Core ranking systems, query fan-out, Merchant Center feeds, structured data, LLMS.txt, indexing."
    },
    {
      "label": "Google blog: Shop with AI Mode (May 20, 2025)",
      "href": "https://blog.google/products-and-platforms/products/shopping/google-shopping-ai-mode-virtual-try-on-update/",
      "context": "AI Mode shopping launch, Shopping Graph figures, travel bag fan-out example."
    },
    {
      "label": "Google blog: Let AI do the hard parts of your holiday shopping (November 13, 2025)",
      "href": "https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/",
      "context": "Price, reviews and inventory in answers; comparison tables with review insights."
    },
    {
      "label": "Google blog: New tech and tools for retailers to succeed in an agentic shopping era (January 11, 2026)",
      "href": "https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/",
      "context": "Dozens of new Merchant Center attributes for conversational shopping."
    },
    {
      "label": "Google blog: Boost your holiday sales with these agentic commerce updates (September 16, 2026)",
      "href": "https://blog.google/products-and-platforms/products/shopping/google-shopping-updates-holiday-shopping/",
      "context": "AI performance insights availability, lululemon test, 5% conversion figure."
    },
    {
      "label": "Google blog: Ads in AI Mode expand to new markets (October 28, 2026)",
      "href": "https://blog.google/products/ads-commerce/ads-in-ai-mode-global/",
      "context": "Query length and sponsored versus organic product list items."
    },
    {
      "label": "Google Merchant Center Help: How to use conversational attributes",
      "href": "https://support.google.com/merchants/answer/17085370?hl=en",
      "context": "The six attributes, optional status, supplemental data source."
    },
    {
      "label": "Google Merchant Center Help: Product data specification",
      "href": "https://support.google.com/merchants/answer/7052112?hl=en",
      "context": "Price and availability matching, identifiers, product highlight limits."
    },
    {
      "label": "Google Merchant Center Help: Expiration date",
      "href": "https://support.google.com/merchants/answer/6324499?hl=en",
      "context": "Products expire 30 days after the last refresh."
    },
    {
      "label": "Google Merchant Center Help: Allow Merchant Center to update product information automatically",
      "href": "https://support.google.com/merchants/answer/3246284?hl=en",
      "context": "Automatic updates, their limits and disapproval on mismatch."
    },
    {
      "label": "Google Merchant Center Help: How to submit product reviews data",
      "href": "https://support.google.com/merchants/answer/14620732?hl=en",
      "context": "50-review minimum and submission options."
    },
    {
      "label": "Google Merchant Center Help: Merchant Center product data specification update 2026",
      "href": "https://support.google.com/merchants/answer/16989427?hl=en",
      "context": "500 by 500 pixel image minimum, enforced from January 31, 2027."
    },
    {
      "label": "Google Search Central: Merchant listing structured data",
      "href": "https://developers.google.com/search/docs/appearance/structured-data/merchant-listing",
      "context": "Product markup for merchant listing experiences."
    },
    {
      "label": "Google Merchant Center Help: Insights for AI-powered shopping experiences",
      "href": "https://support.google.com/merchants/answer/17117204?hl=en",
      "context": "What the AI performance insights report shows, including attribute completeness."
    }
  ]
}
