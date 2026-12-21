import type { Metadata } from 'next'
import Link from 'next/link'
import { PremiumSiteHeader } from '@/components/premium-site-header'
import { PremiumSiteFooter } from '@/components/premium-site-footer'
import { EditorialIntro } from '@/components/editorial-intro'

const REPO = 'https://github.com/rydak81/marketplacebeta_0.1a'
const MCP_URL = 'https://marketplacebeta.com/api/mcp'
const launchDate = '2026-12-21'

export const metadata: Metadata = {
  title: 'Open Intelligence: MarketplaceBeta Goes Open Source',
  description: 'Explore MarketplaceBeta’s open-source commerce intelligence core, public read-only MCP connector, reproducible research and developer roadmap.',
  alternates: { canonical: '/open-intelligence' },
}

const toolGroups = [
  { title: 'Fees and profitability', tools: 'list_marketplaces · get_fee_schedule · estimate_fees', detail: 'Find dated marketplace fee schedules and calculate a hypothetical sale using the same fee engine as the site.' },
  { title: 'Market signals', tools: 'get_forecast_ledger · get_pressure_index · get_analyst_log', detail: 'Read the public forecast scorecard, coverage indicators and most recently available public analyst record. Check the dates; coverage is not sales data.' },
  { title: 'Research and news', tools: 'get_analysis_index · get_analysis_article · search_news', detail: 'Find original evidence-backed analysis and bounded, source-linked news summaries. Search returns up to 10 matches per request.' },
]

const example = `curl -sS -X POST ${MCP_URL} \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`

export default function OpenIntelligencePage() {
  const section = 'rounded-2xl border border-border bg-card p-6 sm:p-9 editorial-elevated'
  return (
    <div className="min-h-screen bg-background">
      <PremiumSiteHeader />
      <main className="mx-auto site-width px-4 py-10 sm:px-6">
        <EditorialIntro
          eyebrow="Platform announcement · December 21, 2026"
          title="MarketplaceBeta is going open source."
          description="We’re building an open-intelligence platform for ecommerce: research you can inspect, evidence you can reproduce, and tools you can connect to the AI systems you already use."
        >
          <div className="flex flex-wrap gap-3">
            <a href={REPO} className="inline-flex rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Explore the source code</a>
            <a href="#connect" className="inline-flex rounded-lg border border-border bg-card px-5 py-3 text-sm font-semibold hover:text-primary">Connect your AI via MCP</a>
          </div>
        </EditorialIntro>
        <div className="mx-auto mt-8 max-w-4xl space-y-8">
          <section className={section} aria-labelledby="why-open">
            <h2 id="why-open" className="text-2xl font-bold">From news to intelligence you can build on</h2>
            <p className="mt-4 leading-8 text-muted-foreground">MarketplaceBeta began by making marketplace news more useful. The next step is to make the intelligence behind it accessible beyond our website. An operator should be able to investigate a change, understand the evidence, test a scenario and adapt the result to their own workflow. A developer should be able to inspect our methods and contribute improvements.</p>
            <p className="mt-4 leading-8 text-muted-foreground">The news desk, fee references, original analysis, Pressure Index and public forecast scorecard continue to operate. The shift is toward a connected research platform that supports people, software and agents—not just a feed of headlines.</p>
          </section>
          <section id="connect" className={section + ' scroll-mt-32'} aria-labelledby="connect-title">
            <div className="flex flex-wrap items-center gap-3">
              <h2 id="connect-title" className="text-2xl font-bold">Connect your AI today</h2>
              <span className="rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Public MCP · enabled</span>
            </div>
            <p className="mt-4 leading-8 text-muted-foreground">The Model Context Protocol (MCP) server provides stateless, read-only access through Streamable HTTP. No MarketplaceBeta API key is required. We verified initialization, tool discovery and calls to all nine tools against production on <time dateTime={launchDate}>December 21, 2026</time>. This is a point-in-time check, not an uptime guarantee.</p>
            <p className="mt-5 font-semibold">Connector URL</p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm"><code>{MCP_URL}</code></pre>
            <ul className="mt-5 space-y-3 leading-7 text-muted-foreground">
              <li><strong className="text-foreground">Claude:</strong> Add a custom connector using the URL, if your account supports remote custom connectors.</li>
              <li><strong className="text-foreground">Claude Code:</strong> Run the following command in your terminal.</li>
              <li><strong className="text-foreground">Cursor and other clients:</strong> Add the URL as a remote Streamable HTTP MCP server using the client’s configuration. Client support and plan requirements vary.</li>
            </ul>
            <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-sm"><code>{'claude mcp add --transport http marketplacebeta ' + MCP_URL}</code></pre>
            <p className="mt-5 font-semibold">Try tool discovery from your terminal</p>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-muted p-4 text-xs sm:text-sm"><code>{example}</code></pre>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">The endpoint speaks MCP rather than returning a normal web page. This command is a direct protocol example, not a separate MarketplaceBeta CLI package. See the <a href={REPO + '/blob/main/docs/mcp.md'} className="font-semibold text-primary underline">connector documentation</a> for tool names and access details.</p>
          </section>
          <section className={section} aria-labelledby="tools-title">
            <h2 id="tools-title" className="text-2xl font-bold">Nine tools for commerce intelligence</h2>
            <div className="mt-5 grid gap-4">
              {toolGroups.map(group => (
                <div key={group.title} className="rounded-xl border border-border p-4">
                  <h3 className="font-semibold">{group.title}</h3>
                  <p className="mt-2 break-words font-mono text-xs text-primary">{group.tools}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{group.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 leading-7 text-muted-foreground">Try asking your connected assistant to compare a fee scenario across marketplaces, identify the exact category and last-verified source date, or find research on AI product-image quality. Verify policies and rates against their primary sources before acting.</p>
          </section>
          <section className={section} aria-labelledby="research-title">
            <h2 id="research-title" className="text-2xl font-bold">Our research direction</h2>
            <p className="mt-4 leading-8 text-muted-foreground">Our AI research desk, Signal, identifies questions worth testing. Signal Lab is its experimental companion. For substantive research wherever feasible, our standard is an executed experiment or simulation, a meaningful visualization, downloadable reproducibility evidence and an operator resource such as a checklist, calculator or workflow. If a test cannot run, we say so; simulated outcomes are not real merchant results.</p>
            <p className="mt-4 leading-8 text-muted-foreground">Start with our <Link href="/intelligence/analysis/ai-product-photo-hidden-detail-test" className="font-semibold text-primary underline">hidden-detail product photography study</Link>, which includes a runnable synthetic SQLite example. Explore the <Link href="/intelligence/analysis" className="font-semibold text-primary underline">research archive</Link> and the <a href={REPO + '/blob/main/research/ai-observatory/docs/RESEARCH-METHOD.md'} className="font-semibold text-primary underline">research methodology</a> to understand how we intend to grow this collection.</p>
          </section>
          <section className={section} aria-labelledby="roadmap-title">
            <h2 id="roadmap-title" className="text-2xl font-bold">Available now and what comes next</h2>
            <div className="mt-5 space-y-5">
              <div><h3 className="font-semibold">Available now — core source, MCP and public research</h3><p className="mt-2 leading-7 text-muted-foreground">The runnable core is licensed under AGPL-3.0. The public MCP server is part of that core today. The hosted database is a separate service: free bounded read access for individual and in-house use, with no bulk republication or resale of access; retain source and date attribution.</p></div>
              <div className="border-t border-border pt-5"><h3 className="font-semibold">Planned — CLI, SDK and independently reusable connectors</h3><p className="mt-2 leading-7 text-muted-foreground">We intend to make dedicated command-line and developer tooling easier to embed and distribute. Our licensing plan is Apache-2.0 for independently usable pieces after ownership and dependency review, with MIT an option for small libraries. A standalone MarketplaceBeta CLI and SDK are not announced as released today.</p></div>
              <div className="border-t border-border pt-5"><h3 className="font-semibold">Planned — a growing open research ecosystem</h3><p className="mt-2 leading-7 text-muted-foreground">More reusable, rights-cleared datasets, experiment runners, operator templates and documented integration examples. We want sellers, researchers and developers to replicate results, suggest corrections and build workflows around evidence—not export private or third-party data in bulk.</p></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-primary">
              <a className="underline" href={REPO + '/blob/main/LICENSE'}>Core license</a>
              <a className="underline" href={REPO + '/blob/main/NOTICE'}>Licensing structure</a>
              <a className="underline" href={REPO + '/blob/main/docs/data-access.md'}>Data access terms</a>
            </div>
          </section>
          <section className={section} aria-labelledby="contribute-title">
            <h2 id="contribute-title" className="text-2xl font-bold">Help shape open commerce intelligence</h2>
            <p className="mt-4 leading-8 text-muted-foreground">Contribute an evidence-backed fee correction, reproducible experiment, connector improvement or operator workflow. Open an issue describing the use case, evidence and proposed change before starting substantial work. Preserve dated citations, disclose uncertainty and never submit private customer data or credentials.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={REPO + '/issues'} className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700">Share an idea on GitHub</a>
              <a href={REPO + '/blob/main/CONTRIBUTING.md'} className="rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:text-primary">Contribution guide</a>
            </div>
          </section>
        </div>
      </main>
      <PremiumSiteFooter />
    </div>
  )
}
