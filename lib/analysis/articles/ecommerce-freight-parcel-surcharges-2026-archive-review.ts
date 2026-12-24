import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  "slug": "ecommerce-freight-parcel-surcharges-2026-archive-review",
  "seoTitle": "2027 Shipping Rates and Surcharges for Online Sellers",
  "metaDescription": "Check which FedEx deliveries could cost $8.95 more, test your margin and plan for UPS, USPS and customs changes in 2027.",
  "headline": "2027 shipping costs: Which orders could lose money?",
  "dek": "A FedEx delivery fee will more than double for some ZIP codes. Check those destinations first, then work through the UPS, USPS and customs changes that apply to your orders.",
  "publishedOn": "2026-12-23",
  "updatedOn": "2026-12-23",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Original research",
    "Logistics",
    "2026 in review"
  ],
  "takeaway": "Start with last month’s residential deliveries. Check the new cost for each destination before you raise prices or change your free shipping offer.",
  "forecastIds": [],
  "newsletterSource": "campaign_kw_freight_2026_review",
  "sections": [
    {
      "id": "decision-first",
      "title": "How one ZIP code can wipe out a sale’s profit",
      "paragraphs": [
        "Imagine you keep $8 on an order after paying for the product, marketplace fees, packing and shipping. In January, the same order to the same house could leave you 95 cents short.",
        "Here’s how. Starting January 4, FedEx will move more than 2,500 ZIP codes from its extended area category to its remote area category for residential deliveries, according to Supply Chain Dive. The published fee for those deliveries rises from $8.80 to $17.75.",
        "The difference between the published fees is $8.95 per affected package. In our hypothetical example, 100 such orders would cost an additional $895. We held every other cost constant to isolate this one fee. Your contract may reduce it."
      ],
      "figure": {
        "src": "/research/shipping-2027/residential.svg",
        "alt": "For affected FedEx residential ZIP codes, the area fee rises from $8.80 to $17.75, an increase of $8.95 per package.",
        "caption": "FedEx residential area surcharge per affected package. Source: Supply Chain Dive, November 24, 2026. These amounts exclude base postage and other fees."
      }
    },
    {
      "id": "operator-actions",
      "title": "Find the orders worth changing",
      "paragraphs": [
        "Export your last 30 days of shipments. Keep the item, packed dimensions, weight, service, origin and destination ZIP codes, and actual label charge together. Start with orders that earned the least after shipping.",
        "Try the [shipping margin calculator](/research/shipping-2027/margin-v1.html) with your own numbers. It runs in your browser and requires no customer details."
      ],
      "bullets": [
        "Check the destination. Look up each ZIP code on the new carrier list. Keep the actual packing and delivery speed the same when you compare services.",
        "Compare the full quotes. Include fuel and handling once. Separate temporary holiday fees from charges that will continue in January.",
        "Calculate what you keep. Subtract the increase in shipping cost from the amount you kept on the original order. Multiply that change by the number of similar orders.",
        "Test one fix. If a smaller box removes a handling fee, try it on one shipment and check the invoice. If the destination drives the increase, compare carriers before changing the product price."
      ]
    },
    {
      "id": "cost-stack",
      "title": "When to check each carrier",
      "paragraphs": [
        "UPS and FedEx announced average base rate increases of 5.9%, according to Supply Chain Dive. An average across services won’t tell you what a particular order will cost. For a closer comparison, see [our UPS and FedEx rate guide](/intelligence/analysis/ups-fedex-2027-rate-increase-small-sellers)."
      ],
      "table": {
        "caption": "US parcel changes for winter 2026–27",
        "headings": [
          "Date",
          "Carrier",
          "What to check"
        ],
        "rows": [
          [
            "Dec 21",
            "UPS",
            "New rates on recent bills"
          ],
          [
            "Jan 4",
            "FedEx",
            "Residential ZIP fees"
          ],
          [
            "Jan 17",
            "USPS",
            "New postage and fuel"
          ],
          [
            "Jan 18",
            "FedEx",
            "Box size and handling"
          ],
          [
            "Feb 1",
            "FedEx",
            "Zones for frequent routes"
          ]
        ]
      }
    },
    {
      "id": "key-evidence",
      "title": "Two charges that are easy to misread",
      "paragraphs": [
        "USPS will change its prices on January 17 as holiday pricing ends. The Postal Service says its new 11% fuel surcharge incorporates the earlier 8% transportation adjustment. Adding 11% to a holiday label can count part of that cost twice. Start with the new base price and check whether your quote already includes fuel.",
        "In a hypothetical example, if the new base price is $10 and the full 11% applies, the total is $11.10 before other charges. See [the USPS pricing example](/intelligence/analysis/usps-january-2027-price-filing-fuel-surcharge-repricing-fee) for a flat rate box.",
        "FedEx changes how it bills certain large boxes on January 18. Carrier Contract reports that the minimum billable weight for packages subject to the dimensional handling surcharge rises from 40 to 50 pounds. Check the packed dimensions before applying that minimum. A lightweight item in a bulky box can qualify."
      ]
    },
    {
      "id": "imports",
      "title": "Two deadlines for imports",
      "paragraphs": [
        "January 9. If you rely on a Section 301 tariff exclusion for goods from China, check its exact product description with your customs broker. The US Trade Representative extended certain exclusions through 11:59 p.m. Eastern that day. Ask for the landed cost with and without the exclusion before placing another order.",
        "January 20. US Customs and Border Protection set this compliance date for certain international mail entries. Ask your postal partner which shipments need a formal entry and who will file it. The rules depend on the goods and the duty treatment you claim."
      ]
    },
    {
      "id": "archive-audit",
      "title": "Why shipping news got quieter",
      "paragraphs": [
        "We reviewed 7,475 headlines from 30 sites in the MarketplaceBeta archive. Three sites accounted for 1,702 of the 1,859 headlines about logistics. That means a busy week at one publisher can make an issue look more widespread than it is.",
        "To account for that, we gave each of the 12 sites active in all three seasons equal weight. Parcel coverage fell by more than half from spring to fall. Freight coverage rose slightly. The counts tell us what publishers covered. Check your invoices to see how your costs changed."
      ],
      "table": {
        "caption": "Average share of headlines by topic",
        "headings": [
          "Topic",
          "Spring",
          "Summer",
          "Fall"
        ],
        "rows": [
          [
            "Parcel fees",
            "4.70%",
            "3.22%",
            "2.07%"
          ],
          [
            "Customs",
            "2.91%",
            "2.88%",
            "1.41%"
          ],
          [
            "Freight",
            "6.80%",
            "7.52%",
            "7.44%"
          ]
        ]
      }
    },
    {
      "id": "method-limits",
      "title": "How we counted headlines",
      "paragraphs": [
        "Our [archive review](/intelligence/analysis/2026-ecommerce-archive-year-in-review) explains the approach. For this study we screened 8,488 records from January 1 through December 23, 2026, at 10 a.m. UTC. We removed 750 ineligible records, 40 excluded by source policy and 223 duplicates.",
        "We matched keywords in titles, so one story could count toward multiple topics. We compared March through May, June through August and September through November. We left October 12–18 out of the seasonal comparison. We did not collect merchant invoices."
      ]
    },
    {
      "id": "faq",
      "title": "Questions sellers ask",
      "paragraphs": [],
      "bullets": [
        "Should I raise my free shipping threshold? Check how many orders near the threshold would lose money. If those losses cluster in a few ZIP codes, test a different service there first.",
        "How do I check whether my changes worked? Compare the first invoice after each rate change with your saved quote. Match the tracking number, billed weight, zone and individual fees. Investigate the largest dollar difference first."
      ]
    }
  ],
  "sources": [
    {
      "label": "UPS and FedEx rates",
      "href": "https://www.supplychaindive.com/news/fedex-ups-upcoming-rate-hikes-what-shippers-should-know/875495/",
      "context": "Supply Chain Dive compares base rates and residential fees, November 24, 2026."
    },
    {
      "label": "FedEx rate changes",
      "href": "https://www.fedex.com/en-us/shipping/rate-changes.html",
      "context": "Check the carrier’s current service guides and ZIP lists."
    },
    {
      "label": "FedEx handling and zones",
      "href": "https://carriercontract.com/news-fedex-2027-package-rates-staged-changes.html",
      "context": "Carrier Contract explains the January and February changes."
    },
    {
      "label": "USPS shipping prices",
      "href": "https://about.usps.com/newsroom/national-releases/2026/1112-usps-recommends-shipping-price-adjustments-for-2027.htm",
      "context": "The Postal Service explains how the transportation adjustment converts to fuel."
    },
    {
      "label": "Postal rate decision",
      "href": "https://www.federalregister.gov/documents/2026/12/07/2026-24730/change-in-rates-and-classifications-of-general-applicability-for-competitive-products",
      "context": "Federal Register notice covering the January 17 changes."
    },
    {
      "label": "Holiday postage",
      "href": "https://about.usps.com/newsroom/national-releases/2026/0825-usps-announces-temporary-price-change-for-2026-holiday-shipping-season.htm",
      "context": "USPS lists the services affected by temporary prices."
    },
    {
      "label": "China tariff exclusions",
      "href": "https://www.federalregister.gov/documents/2026/11/10/2026-22925/notice-of-product-exclusion-extensions-chinas-acts-policies-and-practices-related-to-technology",
      "context": "US Trade Representative notice with the covered products and deadline."
    },
    {
      "label": "International mail entries",
      "href": "https://www.govinfo.gov/content/pkg/FR-2026-10-22/pdf/2026-21600.pdf",
      "context": "The customs rule identifies the affected mail and compliance date."
    },
    {
      "label": "MarketplaceBeta archive",
      "href": "/intelligence/analysis/2026-ecommerce-archive-year-in-review",
      "context": "Background on our headline review and its limits."
    }
  ]
}
