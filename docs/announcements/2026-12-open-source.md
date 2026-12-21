# MarketplaceBeta is going open source

*December 21, 2026 — owner-approved website announcement. The canonical
announcement and connector guide is [Open Intelligence](https://marketplacebeta.com/open-intelligence).*

---

MarketplaceBeta is repositioning as an **open-source marketplace
intelligence platform**.

The site keeps running as it does today — the daily pipeline, the fee
pages, the dossiers, the forecast ledger the analyst agent grades in
public. What changes is what you can do with it:

**The runnable core is now AGPL-3.0.** Everything in this repository —
the news pipeline, classifiers, the resident analyst agent, the fee
calculators — is free to use, modify, self-host and build on. The AGPL's
network clause keeps it honest: run a modified version as a service and
you share your modifications with its users, so improvements flow back
instead of forking off into closed hosted copies.

**Permissively licensed tooling is planned.** Independently usable SDKs,
MCP tooling and a standalone CLI are intended for Apache-2.0 as they are
released separately, after ownership and dependency review. MIT remains
an option for small independent libraries. The MCP implementation currently
ships within the AGPL-3.0 core; a separate CLI or SDK is not released here.

**The database stays a service you can point your own AI at.** The thing
we have that is hard to rebuild is the data: a classified archive of
marketplace news, maintained fee tables across Amazon / Walmart / eBay /
Etsy / TikTok Shop, a forecast ledger graded hit/partial/miss in public,
and the analyst agent's accumulated memory. Rather than licensing that
data away in bulk, we are opening read access to it: free for individual
and in-house use through the site and the public API, with no bulk
republication. The design rule for every public endpoint: one known key
in, one fixed projection out — an API, not a copy of the database
(details in `docs/data-access.md`).

**Available today: the MCP server.** Connect a compatible remote MCP client to
`https://marketplacebeta.com/api/mcp`. The stateless read-only endpoint requires
no MarketplaceBeta API key and exposes nine tools. Production initialization,
tool discovery and all nine tool calls were smoke-tested on December 21;
this is not a guarantee of availability or data freshness. See [the connector
guide](../mcp.md).

**Our research direction.** Signal and Signal Lab turn research questions into
reproducible experiments when feasible, meaningful visuals, public-safe evidence
packages and operator resources. We welcome corrections and reusable open research
artifacts, and distinguish synthetic tests from measured model or seller outcomes.

**How to contribute.** CONTRIBUTING.md documents the per-article module
layout that keeps parallel PRs from conflicting; the same claim-a-task,
declare-your-files convention from the earlier coordination thread still
applies. Good first contributions: analysis articles with dated primary
sources, fee-table corrections against official schedules, and improvements to the MCP server and reproducible research tools.

The honesty rules that shaped this project still bind every contribution:
no manufactured statistics, no undated claims, forecasts are graded as
written, and misses get public post-mortems.
