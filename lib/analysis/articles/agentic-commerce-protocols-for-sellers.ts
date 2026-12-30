import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  "slug": "agentic-commerce-protocols-for-sellers",
  "seoTitle": "Agentic commerce protocols: ACP vs. UCP",
  "metaDescription": "ACP, UCP and AP2 compared for sellers: what each lets an AI shopping agent do, who handles the order, and what you need to set up.",
  "headline": "Agentic commerce protocols, explained for sellers: what ACP, UCP and AP2 change about checkout",
  "dek": "ACP and UCP connect AI agents to a store's checkout, while AP2 records proof that the buyer authorized a purchase. Before you pay for an integration, check what your store platform already does.",
  "publishedOn": "2026-12-29",
  "updatedOn": "2026-12-29",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "7 min",
  "tags": [
    "AI and commerce",
    "Google",
    "ChatGPT"
  ],
  "takeaway": "Find out which AI checkout options your store platform or payment provider already supports before commissioning custom work. Whichever route you use, confirm who checks stock, calculates the final total, sends order updates and handles refunds.",
  "forecastIds": [
    "F7"
  ],
  "newsletterSource": "campaign_kw_agentic_protocols",
  "sections": [
    {
      "id": "what-changed",
      "title": "What changed?",
      "paragraphs": [
        "Imagine you run a small online store that sells throw blankets. A developer sends you a quote to get the store ready for AI shopping agents, and it lists three separate jobs: ACP, UCP and AP2. That same afternoon, a shopper asks an AI assistant to buy two of your blankets. In this hypothetical order, the blankets are $36 each and shipping is $8, so the total is $80 before tax. You need to know which of those three jobs, if any, decides whether that sale happens.",
        "These protocols are shared rules that let an AI agent and a merchant's systems exchange information about a purchase. Instead of sending every shopper to your website to fill in a checkout form, some of them let the agent start a checkout with your store and complete the order. [The Agentic Commerce Protocol (ACP)](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol), maintained by OpenAI and Stripe, is an open standard for connecting buyers, their AI agents and businesses. Its repository marks it as beta and lists the April 17, 2026 version as the latest stable release, which added cart, feed, orders, authentication and Model Context Protocol features.",
        "[The Universal Commerce Protocol (UCP)](https://github.com/Universal-Commerce-Protocol/ucp) is a separate open standard that covers checkout, linking a customer's account, order updates and payment token exchange. Google describes UCP as its own open standard, co-developed with industry partners, and uses it for purchases on Google AI surfaces. [The Agent Payments Protocol (AP2)](https://github.com/google-agentic-commerce/AP2/blob/main/docs/faq.md), an open source project created by Google, does a narrower job: it provides signed proof of what the buyer authorized. Google says AP2 can work as a payment layer inside UCP.",
        "A fourth name, [the Model Context Protocol (MCP)](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro), is a general standard for connecting AI applications to outside data and tools. Both the ACP and UCP projects support MCP as a way to carry their commerce messages, so seeing it on a proposal does not necessarily mean you need another store integration.",
        "If your question is how to get products discovered in the first place, start with our [ChatGPT shopping product feed checklist](/intelligence/analysis/chatgpt-shopping-product-feed-checklist). This guide picks up after discovery, when an agent tries to buy."
      ]
    },
    {
      "id": "why-should-i-care",
      "title": "Why should I care?",
      "paragraphs": [
        "The sale can move away from your website while the work stays with you. [ACP's site](https://www.agenticcommerce.dev/) says businesses remain the merchant of record and keep their customer relationships. [Google's UCP FAQ](https://developers.google.com/merchant/ucp/faq) says the same for Google: you own the customer relationship, and your own terms cover the purchase. Google also says you are responsible for real-time inventory checks and for rejecting shipping addresses you don't serve.",
        "With Google's direct checkout, the job continues after payment. [Google's order lifecycle guide](https://developers.google.com/merchant/ucp/guides/overview/order-lifecycle) says merchants must send updates when an order is created, shipped and delivered, and the shipped update needs a tracking number and tracking URL.",
        "Payment limits matter when the total changes at checkout. [ACP's delegated payment specification](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol/blob/main/spec/2026-04-17/openapi/openapi.delegate_payment.yaml) defines a one-time allowance tied to one merchant and one checkout session, with a maximum amount, a currency and an expiration. Back to the hypothetical blanket order: two blankets cost $72, and adding $8 of shipping brings the total to $80 before tax. If the payment allowance were capped at the $72 item price, the shipping alone would put the order $8 over that cap. Our reading is that your checkout needs to settle shipping and tax before the agent asks the buyer for final approval.",
        "AP2 addresses a different worry: what happens when the buyer says the agent bought the wrong thing. [The AP2 specification](https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md) defines a checkout mandate for what is being purchased and a linked payment mandate for the payment, and both can serve as evidence in a dispute. The merchant still has to verify that the agent is approved to buy those items and remains responsible for inventory, pricing and discounts. AP2 describes both purchases where the buyer is present and purchases the agent completes on its own.",
        "Don't turn on Google checkout expecting a ranking boost. Google's UCP FAQ says its native integration doesn't influence how offers rank in product listings; integrated offers get a direct purchase option."
      ]
    },
    {
      "id": "what-does-this-mean",
      "title": "What does this mean for my business?",
      "paragraphs": [
        "For most sellers, our hypothesis is that the practical question is not which protocol to build. It is whether the platform or payment provider you already use has built one for you. The table compares the protocols using their own documentation and Google's merchant guide.",
        "The ACP documents and OpenAI's current merchant guidance don't describe exactly the same route into ChatGPT. [The ACP site](https://www.agenticcommerce.dev/) says \"OpenAI is the first AI platform to implement ACP with ChatGPT,\" and [ACP's April 17, 2026 checkout specification](https://github.com/agentic-commerce-protocol/agentic-commerce-protocol/blob/main/spec/2026-04-17/openapi/openapi.agentic_checkout.yaml) is labeled \"Merchant-implemented REST API for ChatGPT-driven checkout.\" [OpenAI's current partner overview](https://developers.openai.com/commerce/guides/overview), however, says: \"The journey moves to browser use or a plugin.\" Shopify says ChatGPT can complete some purchases using agentic tools such as UCP and WebMCP. ACP itself says implementing the protocol does not automatically list your products, because each AI platform runs its own participation process. Until a platform confirms in writing that building ACP will put your products into its checkout, don't fund a custom ACP build for that purpose.",
        "Without building a separate protocol integration, you can still take purchases that ChatGPT completes on your existing website. [OpenAI's payments guide](https://developers.openai.com/commerce/guides/accept-payments) says ChatGPT Wallet works with existing checkout pages and payment forms, with no Wallet-specific integration required.",
        "[Shopify](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google) says: \"All Shopify stores are set up for UCP by default, so you don't need to activate it.\" [Shopify's general agentic storefronts page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts) adds an exception: \"If your store is on the Agentic plan, then agentic checkout is deactivated by default and setup is different.\" Check your own admin rather than assuming the default applies. Shopify also lists products that Google AI Mode and Gemini checkout doesn't support, including subscription-only products, product bundles, customizable products and business-only products.",
        "There is another difference between Shopify and Google on countries. Shopify's requirement reads: \"You must sell to customers in the United States, Canada, or Australia. Your store can be based in any country.\" [Google's Merchant Center integration hub guide](https://developers.google.com/merchant/ucp/guides/merchant-center/overview) says: \"this applies only to products sold within the United States.\" The same Google guide says the hub is gradually rolling out in the United States, with Australia and Canada to follow. For planning, use Google's narrower US scope and confirm Canada or Australia with Google before counting on checkout there.",
        "If you run your own store and use Stripe, [Stripe's retail guide](https://docs.stripe.com/agentic-commerce/sellers/use-cases/retail) describes a managed option: you share a catalog feed, and Stripe shares products with connected agents, manages checkout and processes payments. Stripe says this is available in the US, Canada and select European countries. You can also run your own UCP checkout and use Stripe only for payments.",
        "If you sell only on a marketplace, look to that marketplace. [Etsy](https://help.etsy.com/hc/en-us/articles/34208252828695-Purchasing-Etsy-Items-Through-ChatGPT-Gemini-Google-AI-Mode-and-Copilot) says it partnered with OpenAI, Google and Microsoft so that some Etsy listings can be purchased directly in ChatGPT, Gemini, Google AI Mode and Copilot, for US shoppers only. Etsy sends the order confirmation, and buyers contact the seller through Etsy about shipping and cancellations. Etsy also says its gift cards and coupons cannot be used for those orders. For channel costs, see our [Shopify AI checkout audit](/intelligence/analysis/shopify-ai-channel-fees-chatgpt-checkout-2026) and our [marketplace fee pages](/fees)."
      ],
      "table": {
        "caption": "ACP, UCP and AP2 compared for sellers",
        "headings": [
          "Protocol",
          "Who backs it",
          "What it lets an agent do",
          "What a seller has to set up"
        ],
        "rows": [
          [
            "ACP",
            "OpenAI and Stripe",
            "Create, update, complete and cancel checkout sessions",
            "Checkout API and order webhooks, or use a platform; ACP says each AI platform controls access"
          ],
          [
            "UCP",
            "Google and industry partners; Stripe is on its Tech Council",
            "Build carts, check out, link accounts and track orders",
            "Use a platform such as Shopify, or get Google approval and connect Merchant Center and an API"
          ],
          [
            "AP2",
            "Created by Google; its docs link to its donation to FIDO Alliance",
            "Prove the buyer authorized specific items and payment",
            "Merchant verifies the agent is approved to buy the items; can be added to UCP"
          ],
          [
            "MCP",
            "Open-source MCP project",
            "Connect AI apps to outside data, tools and workflows",
            "Only if your chosen commerce integration uses MCP to carry its messages"
          ]
        ]
      }
    },
    {
      "id": "what-can-i-do-today",
      "title": "What can I do about it today?",
      "paragraphs": [
        "Send the developer, or your platform's support team, one question first: which of these checkout routes already works with my store, and which AI services will accept orders through it? Then work through this list on a test or sandbox environment where one is available. The checklist combines requirements from the official docs with our own suggested checks.",
        "If you build directly for Google, [Google's integration overview](https://developers.google.com/merchant/ucp/guides/overview) offers two paths. Native checkout completes the purchase on Google. The cart path transfers the shopping cart to your website, where the customer finishes. The cart path may be enough if you want to keep customers on your own checkout. Google says a direct integration must be approved before it can go live on AI Mode and Gemini.",
        "On Shopify, open Sales channels, then Agentic, in your admin to manage which AI channels carry your products. Shopify says orders from AI channels appear in your admin with channel or referrer attribution. [Stripe's order guide](https://docs.stripe.com/agentic-commerce/sellers/use-cases/retail/checkout/orders) tells sellers to issue refunds when a customer cancels after checkout succeeds, and to manage refunds and disputes in Stripe."
      ],
      "table": {
        "caption": "Agent checkout decision and readiness checklist",
        "headings": [
          "Check",
          "Question to ask",
          "Pass when"
        ],
        "rows": [
          [
            "Existing platform support",
            "Does my store platform already connect to this AI service?",
            "I know whether any custom build is needed"
          ],
          [
            "Confirmed destination",
            "Which AI service will accept orders through this integration?",
            "The platform confirms access, not just protocol support"
          ],
          [
            "Products and countries",
            "Which products and shipping destinations can use this checkout?",
            "Excluded products and countries are written down"
          ],
          [
            "Stock and totals",
            "What happens if an item sells out or the address changes?",
            "Checkout stops a sold-out item and recalculates shipping and tax"
          ],
          [
            "Payment approval",
            "What limits the agent's payment, and what proves the buyer agreed?",
            "Payment is limited to the approved order and the record is saved"
          ],
          [
            "Order updates",
            "Who sends shipping and delivery updates?",
            "A named system sends each update automatically"
          ],
          [
            "Refunds and disputes",
            "Who refunds the buyer and answers a dispute?",
            "Support staff know where to process both"
          ],
          [
            "Order tracking",
            "Can I tell which orders came from an AI agent?",
            "Test orders show their originating channel"
          ]
        ]
      },
      "bullets": [
        "Hold any custom development quote until you have answers to the first two checks. Ask for a breakdown by protocol so you can drop work your platform already covers.",
        "Label each order from an AI channel in your own records and compare its refunds with orders from your website before expanding to another route.",
        "Our [2026 agentic commerce archive study](/intelligence/analysis/ai-in-ecommerce-2026-agentic-commerce-archive-study) covers how news coverage of these topics developed. Protocol support in documentation, like news coverage, doesn't tell you how many customers will buy through an agent.",
        "Next step: [ChatGPT shopping product feed checklist](/intelligence/analysis/chatgpt-shopping-product-feed-checklist)."
      ]
    },
    {
      "id": "faq",
      "title": "Questions sellers ask",
      "paragraphs": [],
      "bullets": [
        "What is the difference between ACP and UCP? ACP is maintained by OpenAI and Stripe and defines how an agent starts and completes a checkout with a business. UCP is the open standard Google co-developed with industry partners, covering checkout, account linking, orders and payment tokens. Stripe documents support for UCP as well.",
        "Do I need both UCP and AP2? Not necessarily for every purchase. Google says UCP handles the broader purchase process and AP2 can be used as a specialized payment layer within UCP, particularly for future autonomous agent purchases.",
        "Will integrating a protocol get my products listed by AI agents? Not by itself. The ACP site says each AI platform manages its own participation process. Google says a direct UCP integration must be approved before going live.",
        "Who handles returns on an order placed through Google UCP? Google says the merchant remains the merchant of record and owns the post-purchase experience. Merchants using Google's direct checkout must also send order status updates to Google.",
        "Does ACP work with payment processors other than Stripe? The ACP site says businesses can use any compatible payment processor, and names Stripe as the first compatible one."
      ]
    },
    {
      "id": "research-sources-method",
      "title": "Research, sources and method",
      "paragraphs": [
        "On December 29, 2026, we read the official documentation listed below from the ACP, UCP, AP2 and MCP projects, and from OpenAI, Stripe, Google, Shopify and Etsy. From those pages we verified what each protocol covers, who maintains or created it, the setup each merchant route requires, and the responsibilities that remain with the seller. This article uses no secondary reporting and no news archive counts.",
        "Google's pages also describe Gemini availability differently. One passage on Google's UCP overview says \"AI Mode in Search and Gemini web (app coming soon),\" while Google's merchant FAQ says an integration will power experiences \"on AI Mode in Google Search, as well as both the Gemini web application and the Gemini mobile app.\" We count on the narrower scope, AI Mode and Gemini web, and advise sellers to confirm the Gemini app for their own account. Google's merchant FAQ says that, for direct native checkout, REST is the recommended connection and MCP is in early access beta.",
        "The blanket order is hypothetical. Its figures come from the assumed prices in the opening: two blankets at $36 make $72, plus $8 shipping makes $80 before tax, and an allowance of $72 falls short by the $8 shipping charge. We described the actual limits an ACP allowance can carry from ACP's specification; that specification does not say how a particular platform would respond to this example.",
        "Our reading is that most sellers should start with their existing platform or payment provider, and that sellers should hold off on custom ACP work until a platform confirms access. The checklist is our suggested operating procedure based on those documents.",
        "This piece relates to F7 on our [forecast scorecard](/intelligence/forecasts): at least one additional top-10 US marketplace, excluding Amazon, signs a formal agent-access integration using UCP, an ACP successor or an equivalent. F7 remains open in our ledger and is due to resolve by April 30, 2027. The confirming indicator is a platform announcement; the invalidating indicator is industry-wide blocking of agents following Amazon's lead. The marketplace participation and partnerships described here do not by themselves resolve that call.",
        "For broader context, see our [marketplace intelligence hub](/intelligence), the [Intelligence Dossier](/intelligence/dossier) and the [fee changelog](/fees/changelog)."
      ]
    }
  ],
  "sources": [
    {
      "label": "ACP repository: Agentic Commerce Protocol",
      "href": "https://github.com/agentic-commerce-protocol/agentic-commerce-protocol",
      "context": "Maintainers, beta status, released versions and features."
    },
    {
      "label": "ACP: official site and FAQ",
      "href": "https://www.agenticcommerce.dev/",
      "context": "Merchant of record, platform participation, payment processors and REST and MCP support."
    },
    {
      "label": "ACP: Agentic Checkout API, April 17, 2026",
      "href": "https://github.com/agentic-commerce-protocol/agentic-commerce-protocol/blob/main/spec/2026-04-17/openapi/openapi.agentic_checkout.yaml",
      "context": "Merchant-implemented checkout API."
    },
    {
      "label": "ACP: Agentic Checkout RFC",
      "href": "https://github.com/agentic-commerce-protocol/agentic-commerce-protocol/blob/main/rfcs/rfc.agentic_checkout.md",
      "context": "Checkout session lifecycle and order webhooks."
    },
    {
      "label": "ACP: Delegate Payment API, April 17, 2026",
      "href": "https://github.com/agentic-commerce-protocol/agentic-commerce-protocol/blob/main/spec/2026-04-17/openapi/openapi.delegate_payment.yaml",
      "context": "Constraints on a delegated payment allowance."
    },
    {
      "label": "UCP repository: Universal Commerce Protocol",
      "href": "https://github.com/Universal-Commerce-Protocol/ucp",
      "context": "Checkout, identity linking, orders, payment tokens and transports."
    },
    {
      "label": "Stripe: Universal Commerce Protocol",
      "href": "https://docs.stripe.com/agentic-commerce/protocols/ucp",
      "context": "Stripe membership on the UCP Tech Council."
    },
    {
      "label": "Google for Developers: Universal Commerce Protocol",
      "href": "https://developers.google.com/universal-commerce-protocol",
      "context": "Google surfaces and merchant of record."
    },
    {
      "label": "Google: UCP frequently asked questions",
      "href": "https://developers.google.com/merchant/ucp/faq",
      "context": "Inventory, shipping addresses, terms, ranking, AP2 relationship and transports."
    },
    {
      "label": "Google: UCP integration overview",
      "href": "https://developers.google.com/merchant/ucp/guides/overview",
      "context": "Setup steps, approval, native checkout and cart paths."
    },
    {
      "label": "Google: UCP integration hub in Merchant Center",
      "href": "https://developers.google.com/merchant/ucp/guides/merchant-center/overview",
      "context": "Early access, US scope and planned Australia and Canada rollout."
    },
    {
      "label": "Google: UCP order lifecycle",
      "href": "https://developers.google.com/merchant/ucp/guides/overview/order-lifecycle",
      "context": "Required order status updates."
    },
    {
      "label": "AP2 documentation",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/index.md",
      "context": "Purpose of AP2 and link to the FIDO Alliance donation."
    },
    {
      "label": "AP2 specification",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/ap2/specification.md",
      "context": "Checkout and payment mandates, roles and presence flows."
    },
    {
      "label": "AP2 frequently asked questions",
      "href": "https://github.com/google-agentic-commerce/AP2/blob/main/docs/faq.md",
      "context": "Created by Google; relationship between AP2 and UCP."
    },
    {
      "label": "Model Context Protocol: introduction",
      "href": "https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro",
      "context": "Definition of MCP."
    },
    {
      "label": "OpenAI: Partner Playbook Overview",
      "href": "https://developers.openai.com/commerce/guides/overview",
      "context": "Current commerce journey in ChatGPT through browser use or a plugin."
    },
    {
      "label": "OpenAI: Accept payments",
      "href": "https://developers.openai.com/commerce/guides/accept-payments",
      "context": "ChatGPT Wallet on existing checkout pages."
    },
    {
      "label": "Shopify Help Center: Shopify agentic storefronts",
      "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts",
      "context": "Defaults, Agentic plan exception, ChatGPT checkout and order attribution."
    },
    {
      "label": "Shopify Help Center: Selling on Google AI Mode and Gemini",
      "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google",
      "context": "Default UCP setup, country eligibility and unsupported products."
    },
    {
      "label": "Stripe: Sell products through agents",
      "href": "https://docs.stripe.com/agentic-commerce/sellers/use-cases/retail",
      "context": "Stripe-managed checkout, availability and own UCP checkout."
    },
    {
      "label": "Stripe: Handle orders from agents",
      "href": "https://docs.stripe.com/agentic-commerce/sellers/use-cases/retail/checkout/orders",
      "context": "Refunds and disputes."
    },
    {
      "label": "Etsy Help: Purchasing Etsy Items Through ChatGPT, Gemini, Google AI Mode, and Copilot",
      "href": "https://help.etsy.com/hc/en-us/articles/34208252828695-Purchasing-Etsy-Items-Through-ChatGPT-Gemini-Google-AI-Mode-and-Copilot",
      "context": "Etsy purchases through AI services, restrictions and seller contact."
    }
  ]
}
