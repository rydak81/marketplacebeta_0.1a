# MB-XM-001 · US search pilot · 2026-12-22

https://marketplacebeta.com/intelligence/analysis/opening-commerce-intelligence-benchmark

On December 22 we ran six deliberately varied product queries across three marketplace domains using a general web search service. We then repeated the six Walmart and six TikTok Shop queries with product-page paths. That made 30 search requests. We inspected indexed result text, including titles, feature descriptions and image labels. No shopping account, private assistant session, cart, or checkout was used.

The broad pass took the first relevant marketplace-domain result, including category pages, Walmart Business and TikTok's US shop host. The second took the first URL matching the requested product path in the returned batch. We retained misses. Amazon.com gave a robots restriction for all six requests. We stopped there. A blocked lookup says nothing about what Alexa can retrieve internally.

A description passes only when both results support the requested model or family, size and variant without a visible contradiction. We treated grey and gray as equivalent and used new condition as the comparison standard. “Rose Quartz 2.0” stayed unresolved pending a manufacturer crosswalk. A product page counts even when the item is unsuitable. Verification would additionally require a shared manufacturer identifier or documented equivalent, condition and pack confirmation, plus contemporaneous offer terms for the same buyer.

These are judgment calls from a small convenience sample with one review pass per result set. The rubric was refined during exploration. Search ranking, crawl age, seller changes and the choice of host all matter. The second pass reuses products and many URLs. It is a sensitivity check, not independent replication. The two-of-six result estimates neither market-wide accuracy nor any assistant's performance. No current price winner or consumer savings can be inferred.

We isolated a second question with 24 synthetic cases. Suppose a shopper sees three offers. X costs $20 delivered and arrives in four days. Y advertises $18 and arrives tomorrow. Z costs $21 delivered and arrives tomorrow. All are in stock. Ignore tax and assume equal returns. Hold X and Z fixed. Vary four facts about the decision.

Y shipping is free, $4, or unknown.

A $3 coupon on Y is eligible or unavailable.

Y is the requested variant or the wrong one.

The buyer needs delivery tomorrow or can wait four days.

The baseline picks the lowest advertised amount every time. The reference rule removes wrong variants and late offers, then compares eligible delivered prices. If Y is eligible but shipping could reverse the outcome, it withholds a winner. The cases cover every combination once. This deliberately oversamples difficult situations.

In dataset 1.1, query and note reproduce the actual 1.0 search strings and short analyst labels. The replay requires two product pages and equal notes within the same request and pass. This coding rule applies only to this fixed study. URL is a reference, empty when unavailable. product_url is a binary page-type flag. Crawl labels were dropped. See CHANGELOG.md for the schema change.

In stress.csv the flags coupon, exact and urgent use 1 for yes. Amounts are cents. A hold has no total. Use the CSV as an answer key. No new commercial product data is downloaded by the replay.
