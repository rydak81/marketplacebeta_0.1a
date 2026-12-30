import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  "slug": "chatgpt-shopping-product-feed-checklist",
  "seoTitle": "ChatGPT shopping product feed checklist",
  "metaDescription": "How to get your products into ChatGPT shopping: which feed route fits your store, the required feed fields, and a readiness checklist from OpenAI docs.",
  "headline": "Getting your products into ChatGPT shopping: the feed checklist for store and marketplace sellers",
  "dek": "OpenAI lets businesses upload a product feed for ChatGPT shopping, but Shopify and Etsy sellers may already be covered by their platform. Here is which route applies to you and what the feed has to contain.",
  "publishedOn": "2026-12-28",
  "updatedOn": "2026-12-28",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "6 min",
  "tags": [
    "AI and commerce",
    "ChatGPT",
    "Catalog"
  ],
  "takeaway": "First find out whether your platform already sends your products to ChatGPT. If you run your own store, claim your business in OpenAI Business Hub, verify your identity, and upload a feed with every required field, one row per variant, and current prices and stock.",
  "forecastIds": [],
  "newsletterSource": "campaign_kw_chatgpt_feed_checklist",
  "sections": [
    {
      "id": "what-changed",
      "title": "What changed?",
      "paragraphs": [
        "Imagine you sell trail running shoes from your own online store. A shopper asks ChatGPT for waterproof trail shoes under $80, and your black size 10 shows up at $79.99. Last week you put it on sale for $59.99, but the price ChatGPT shows is still the old one. In this hypothetical scenario, the shopper sees a price $20 higher than the one on your site, and you have no idea why.",
        "OpenAI documents a direct way for businesses to give ChatGPT structured product data. Its Business Hub page says retailers can upload product feeds with pricing and availability, and that ChatGPT may use this information to answer customer questions. Its developer guide, Submit product feeds, says a feed supplies structured catalog data, and that you can deliver full snapshots by manual upload, a hosted URL, or SFTP from the merchant portal.",
        "The same guide is clear about what a feed does not do. It does not update a cart or confirm a purchase. Your live website or plugin still checks the current offer when a customer acts. OpenAI also says ChatGPT can use other sources for product discovery, including the public web, so a feed is one input, not the only one.",
        "Not every seller needs to upload anything. OpenAI says that for merchants on Shopify, product data is already integrated into ChatGPT through Shopify Catalog, and no additional work is required from individual merchants. Etsy says it has partnered with OpenAI, Google, and Microsoft to allow some Etsy listings to be purchased directly in ChatGPT, Gemini, Google AI Mode, and Copilot."
      ]
    },
    {
      "id": "why-should-i-care",
      "title": "Why should I care?",
      "paragraphs": [
        "The price a shopper sees in ChatGPT can lag your store. The OpenAI Help Center says that when merchants update their pricing or shipping terms, there may be some delay before it is reflected in what shoppers see. It also tells shoppers to confirm the final price, availability, size or color options, and return policy with the merchant before buying. If your feed or product page is out of date, the shopper may arrive expecting the old offer.",
        "Your feed can also be rejected row by row. OpenAI's product feed schema says an availability value that is omitted, empty, or unrecognized rejects the row. It lists five accepted values: in_stock, out_of_stock, pre_order, backorder, and unknown. A blank stock field gets the row rejected rather than treated as in stock.",
        "Being in the feed does not guarantee being shown. The schema says search eligibility does not guarantee display. The OpenAI Help Center says ChatGPT considers structured metadata such as price and product description, and ranks merchants on factors like availability, price, quality, and whether they are the maker or primary seller. A clean feed gets your data to ChatGPT. It does not buy you a spot.",
        "Some products cannot appear at all. Shopify notes that products on OpenAI's list of prohibited products and services do not display in ChatGPT product discovery results. That list, updated September 29, 2026, includes adult sexual products, supplements marketed for health effects, and counterfeit goods, among others."
      ]
    },
    {
      "id": "what-does-this-mean",
      "title": "What does this mean for my business?",
      "paragraphs": [
        "Start with where you sell, because that decides whether a feed is your job at all. The route table in this section sorts the common cases using each platform owner's documentation.",
        "If the feed is your job, OpenAI's schema asks for one row per purchasable item or variant. It lists nine required fields in its basic product data, plus a required target_countries field. For a discovery feed, that is ten fields on every row: item_id, title, description, url, brand, seller_name, image_url, availability, price, and target_countries.",
        "A few format rules trip people up. Prices are written as an amount, a space, and a currency code, such as 79.99 USD. A sale_price must be above zero, strictly less than price, and in the same currency. Product and image URLs must be publicly accessible. Identifiers should stay strings so leading zeros survive. And OpenAI says not to use placeholder strings such as null, unknown, or n/a in optional fields; omit an unknown value instead.",
        "Variants need their own rows. Each variant gets a distinct item_id, shares a group_id, sets listing_has_variations to true, and lists its options in variant_dict. OpenAI says to keep item_id, group_id, and offer_id stable when price, stock, title, or images change, and never to put a price in an offer ID.",
        "Markets are narrower than you might expect. The schema says the standard OpenAI-format upload currently targets the US, and that standard uploads use US regardless of the target_countries column. Additional markets need OpenAI to confirm the integration first.",
        "Checkout is separate. The schema says checkout requires a separately enabled integration, and setting an eligibility flag does not complete checkout onboarding. If you sell on Shopify, our earlier [Shopify AI checkout audit](/intelligence/analysis/shopify-ai-channel-fees-chatgpt-checkout-2026) walks through how checkout differs by AI channel."
      ],
      "table": {
        "caption": "Which ChatGPT shopping route applies to your store",
        "headings": [
          "Where you sell",
          "Who sends product data",
          "What to check"
        ],
        "rows": [
          [
            "Your own store, not on Shopify",
            "You, through a feed in Business Hub",
            "Claim business, verify identity, upload feed"
          ],
          [
            "Shopify store",
            "Shopify, through Shopify Catalog",
            "Catalog eligibility, store policies, Catalog access on"
          ],
          [
            "Etsy shop",
            "Etsy, through its OpenAI partnership",
            "Etsy says some listings can be bought in ChatGPT"
          ]
        ]
      }
    },
    {
      "id": "what-can-i-do-today",
      "title": "What can I do about it today?",
      "paragraphs": [
        "Work through this checklist before you upload, then again whenever prices or stock change. It follows OpenAI's setup steps and schema rules."
      ],
      "table": {
        "caption": "ChatGPT product feed readiness checklist",
        "headings": [
          "Check",
          "What OpenAI says",
          "Pass when"
        ],
        "rows": [
          [
            "Business claimed",
            "Start in Business Hub and claim your business",
            "You can open the product section"
          ],
          [
            "Identity verified",
            "Identity verification is required to upload products",
            "Verification shows complete"
          ],
          [
            "Countries and currency",
            "Choose the countries and currencies where you sell",
            "Matches the markets you sell to"
          ],
          [
            "Required fields",
            "Nine basic fields plus target_countries on every row",
            "No row is missing any of the ten"
          ],
          [
            "Stable IDs",
            "Keep item_id stable; never reuse it for another item",
            "IDs unchanged after price or stock edits"
          ],
          [
            "Availability",
            "Blank or unrecognized values reject the row",
            "Every row uses one of the five values"
          ],
          [
            "Price format",
            "Amount, space, currency code, such as 79.99 USD",
            "Sale price is lower than regular price"
          ],
          [
            "Variants",
            "One row per variant, shared group_id, variant_dict",
            "Each size and color is its own row"
          ],
          [
            "Images and links",
            "Product and image URLs must be publicly accessible",
            "Links open without a login"
          ],
          [
            "Freshness",
            "Update the feed when a sale starts or ends",
            "Feed price matches your live product page"
          ],
          [
            "Upload review",
            "Review the upload and correct any errors",
            "No rejected rows remain"
          ]
        ]
      },
      "bullets": [
        "Pick ten of your best sellers and compare each feed row with its live product page: title, price, sale price, stock, and image.",
        "If you sell on Shopify, go to Sales channels, then Agentic, and confirm Shopify Catalog access for ChatGPT is on and your Terms of service, Privacy policy, and Return and refund policy are filled in.",
        "If you sell on Etsy, keep titles, prices, and stock accurate on Etsy itself. Etsy's help page describes purchases through its partnerships and does not ask sellers to upload a separate feed.",
        "Ask ChatGPT a shopping question a buyer would ask about your product, and note whether your listing appears and whether the price matches your site.",
        "To see whether ChatGPT visits turn into orders, use our [ChatGPT discovery order ledger](/intelligence/analysis/chatgpt-discovery-metrics-order-ledger).",
        "Next step: [agentic commerce protocols for sellers](/intelligence/analysis/agentic-commerce-protocols-for-sellers)."
      ]
    },
    {
      "id": "faq",
      "title": "Questions sellers ask",
      "paragraphs": [],
      "bullets": [
        "Do I need a product feed to appear in ChatGPT shopping? Not always. OpenAI says Shopify merchants already have product data integrated through Shopify Catalog, and ChatGPT can also use the public web. A direct feed is the route OpenAI documents for businesses that want to supply structured catalog data themselves.",
        "Which fields are required in a ChatGPT product feed? OpenAI's schema requires item_id, title, description, url, brand, seller_name, image_url, availability, and price, plus target_countries.",
        "Does uploading a feed guarantee my products will show in ChatGPT? No. OpenAI says search eligibility does not guarantee display, and products on its prohibited list do not appear in discovery results.",
        "Can I sell to shoppers outside the US through a ChatGPT feed? Not through a standard upload today. OpenAI says the standard OpenAI-format upload currently targets the US, and other markets need OpenAI to confirm the integration.",
        "Does a product feed let shoppers check out inside ChatGPT? No. OpenAI says the feed does not update a cart or confirm a purchase, and checkout requires a separately enabled integration."
      ]
    },
    {
      "id": "research-sources-method",
      "title": "Research, sources and method",
      "paragraphs": [
        "We re-read OpenAI's official pages on December 28, 2026: the Submit product feeds guide and the product feed schema on OpenAI's developer site, the Businesses in ChatGPT page, the OpenAI Help Center article Shopping with ChatGPT Search, the March 24, 2026 OpenAI post Powering Product Discovery in ChatGPT, and OpenAI's commerce policies. From these we verified the Business Hub setup steps, the delivery methods, the required fields, the availability values, the price and sale price rules, the variant rules, the US scope of standard uploads, the separate checkout integration, and the statement that Shopify product data is already integrated through Shopify Catalog.",
        "We also re-read Shopify's Help Center page Selling on ChatGPT and Etsy's Help Center article on purchasing Etsy items through ChatGPT, Gemini, Google AI Mode, and Copilot on the same day. Shopify says the ChatGPT channel is active by default for eligible stores and lists its eligibility requirements. Etsy says some Etsy listings can be purchased directly in ChatGPT.",
        "The opening trail shoe example is hypothetical and uses OpenAI's own example prices of 79.99 USD and 59.99 USD from its schema. The $20 gap is 79.99 minus 59.99. Our reading, not an OpenAI statement, is that a seller who runs both a marketplace shop and an independent store should treat a direct feed as covering the storefront whose product pages it links to. We did not find an OpenAI page describing a seller-level feed for Amazon, Walmart, or eBay marketplace listings, so this article does not describe one. Nothing here measures how many shoppers use ChatGPT to buy, and feed submission should not be read as evidence of sales.",
        "This piece is not tied to one of our twelve logged scorecard calls. You can follow those dated calls on our [forecast scorecard](/intelligence/forecasts), browse monthly context in the [Intelligence Dossier](/intelligence/dossier), see the wider picture in our [marketplace intelligence hub](/intelligence), and check marketplace costs on our [fee pages](/fees) and [fee changelog](/fees/changelog).",
        "AI-assisted research and review."
      ]
    }
  ],
  "sources": [
    {
      "label": "OpenAI Developers: Submit product feeds",
      "href": "https://developers.openai.com/commerce/guides/submit-product-feeds",
      "context": "Feed role in discovery, Business Hub setup, identity verification, delivery by manual upload, hosted URL, or SFTP."
    },
    {
      "label": "OpenAI Developers: Product feed schema",
      "href": "https://developers.openai.com/commerce/specs/file-upload/products",
      "context": "Required fields, availability values, price and sale price format, variants, identifiers, US scope, checkout separation."
    },
    {
      "label": "OpenAI: Your business, in ChatGPT",
      "href": "https://openai.com/business/businesses-in-chatgpt/",
      "context": "Retailers can upload product feeds with pricing and availability; ChatGPT may use this information."
    },
    {
      "label": "OpenAI Help Center: Shopping with ChatGPT Search",
      "href": "https://help.openai.com/en/articles/11128490-shopping-with-chatgpt-search",
      "context": "How product results and merchants are selected, price update delays, Shopify Catalog integration, direct feed access."
    },
    {
      "label": "OpenAI: Powering Product Discovery in ChatGPT (March 24, 2026)",
      "href": "https://openai.com/index/powering-product-discovery-in-chatgpt/",
      "context": "Merchants share product feeds through ACP; Shopify Catalog integration needs no additional work from individual merchants."
    },
    {
      "label": "OpenAI: Commerce policies",
      "href": "https://openai.com/policies/commerce-policies/",
      "context": "Updated September 29, 2026; prohibited products and services for shopping experiences."
    },
    {
      "label": "Shopify Help Center: Selling on ChatGPT",
      "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt",
      "context": "ChatGPT channel active by default for eligible stores, eligibility requirements, Shopify Catalog access settings."
    },
    {
      "label": "Etsy Help: Purchasing Etsy Items Through ChatGPT, Gemini, Google AI Mode, and Copilot",
      "href": "https://help.etsy.com/hc/en-us/articles/34208252828695",
      "context": "Etsy partnership allowing some Etsy listings to be purchased directly in ChatGPT; US shoppers only."
    }
  ]
}
