# Contributing

## Add an analysis article

Each article is its own module. A pull request adds that file and one registry line. It does not edit another article, and it does not insert a line into a shared array, so article pull requests do not conflict with each other.

1. Add `lib/analysis/articles/<slug>.ts`. Export `article` as an `AnalysisArticle` (`import type { AnalysisArticle } from '@/lib/analysis/types'`). The filename, without `.ts`, is the slug, and `article.slug` matches it. Follow the source rules at the top of `lib/analysis.ts`.
2. Add `lib/analysis/registry/<slug>.ts` containing only:

```ts
export { article as entry } from '../articles/<slug>'
```

The catalog loads every file in `lib/analysis/registry/`. Published articles stay in the order they already have, which keeps the sitemap and feed stable. A new article is inserted by `publishedOn`, newest first: ahead of the first published article with an older date, and after articles with the same date. Two new articles on the same date are ordered by slug. You do not choose a line in a shared list.

`lib/related-links.test.ts` builds eBay and Etsy related-reading expectations from the catalog, so a new article does not add a slug to that file. `lib/fee-by-price.test.ts` and `lib/aeo-citability.test.ts` already read `ANALYSIS_ARTICLES`, the sitemap, and the feed. They do not have a per-article pin list to edit.

Run `npm test` and `npm run build`.

A research report uses the same two files, and its slug is appended to `RESEARCH_ARTICLES` in `lib/research-articles.ts`. Append it. Do not insert it at the top. That array is what the research pages already import, and the first entry stays the article those tests address.

### Visuals for original analysis

Give the reader one useful picture before the first section. Set `cover` on a new analysis with its JPEG or PNG path, descriptive alt text and a caption. For a guide, playbook, answer, or an archive backfill, add its artwork under `public/images/editorial/<desk>/` and register its text alternative in `lib/editorial-covers.ts`. The template shows that asset once. Keep distinct supporting figures beside the findings they explain.

Show the decision a seller faces. For a queue study, mark the reviewed rows, catches and misses. For a fee change, show a worked order with units and effective dates. For a checklist, illustrate a specific product or workflow. Label synthetic inputs, examples and estimates. Use legible labels at phone width, explain the result in text, and place the related-reading list after the sources. Link a specific source or worked example inline where the reader needs it.

For each MarketplaceBeta-authored cover, use the MarketplaceBeta seller-research masthead, midnight navy, cobalt and a sparing amber highlight. Anchor the image in a specific product or research artifact. Choose one headline and one finding that survives a 350-pixel-wide preview. Label a simulation or illustrative price on the artwork. Use the caption to name the operator decision and put detailed charts beside the method. Supply a landscape JPEG or PNG cover to carry the same artwork into social previews. The listing-review study and Google AI shopping guide are worked examples.
