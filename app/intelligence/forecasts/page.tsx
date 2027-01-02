import { ORGANIZATION_REF } from '@/lib/site-jsonld'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PremiumSiteHeader } from '@/components/premium-site-header'
import { PremiumSiteFooter } from '@/components/premium-site-footer'
import { SponsorBriefLink } from '@/components/brief-cta'
import { JsonLd } from '@/components/json-ld'
import { UpgradeCta } from '@/components/upgrade-cta'
import { FORECAST_EDITION, MIN_SCORED_FOR_CALIBRATION, calibrateForecasts, loadForecasts, scoreForecasts, type ForecastStatus } from '@/lib/forecasts'
import { analystRunFreshness, loadLatestAnalystRun } from '@/lib/analyst'
import { loadPulseHistory, type Trajectory } from '@/lib/forecast-pulse'

const URL_ = 'https://marketplacebeta.com/intelligence/forecasts'
const CTA = '/newsletter?source=campaign_forecasts#subscribe'

export const metadata: Metadata = {
  title: '2026 Holiday Forecast for Sellers, Graded | MarketplaceBeta',
  description: 'Our 2026 holiday forecast for sellers and other marketplace calls, each published with the indicators that would confirm or invalidate it and a resolve-by date.',
  alternates: { canonical: URL_ },
  openGraph: {
    title: 'The MarketplaceBeta forecast scorecard',
    description: '12 dated ecommerce forecasts, logged in public and graded as they resolve.',
    url: URL_, type: 'website',
    images: [{ url: '/api/og?title=' + encodeURIComponent('12 public ecommerce forecasts, graded as they resolve') + '&headline=' + encodeURIComponent('Scorecard'), width: 1200, height: 630 }],
  },
}

const STATUS_STYLE: Record<ForecastStatus, string> = {
  open: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200',
  hit: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
  partial: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
  miss: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200',
  unresolvable: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
}

const fmtDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })

const fmtPct = (p: number) => `${Math.round(p * 100)}%`

const SIGNAL_STYLE: Record<string, string> = {
  confirming: 'text-emerald-700 dark:text-emerald-300',
  invalidating: 'text-rose-700 dark:text-rose-300',
  mixed: 'text-amber-700 dark:text-amber-300',
}

const TRAJECTORY_STYLE: Record<Trajectory, string> = {
  on_track: 'text-emerald-700 dark:text-emerald-300',
  at_risk: 'text-amber-700 dark:text-amber-300',
  off_track: 'text-rose-700 dark:text-rose-300',
  too_early: 'text-muted-foreground',
}

const TRAJECTORY_LABEL: Record<Trajectory, string> = {
  on_track: 'On track',
  at_risk: 'At risk',
  off_track: 'Off track',
  too_early: 'Too early to say',
}

/** "Jan 2027", for labelling a month of readings. */
const fmtMonth = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' })

const fmtReading = (p: { observedValue: number; observedUnit: string | null }) =>
  `${p.observedValue}${p.observedUnit ? ` ${p.observedUnit}` : ''}`

export const revalidate = 300

export default async function ForecastScorecardPage() {
  const [forecasts, analystRun] = await Promise.all([loadForecasts(), loadLatestAnalystRun()])
  // Monthly readings of where each open forecast's metric actually stands.
  // Only the numerically measurable forecasts have any, so most rows render
  // without one, and a month with no supporting coverage is simply absent.
  const pulse = await loadPulseHistory(forecasts.map(f => Number(f.id.slice(1))).filter(Number.isInteger))
  const score = scoreForecasts(forecasts)
  const calibration = calibrateForecasts(forecasts)
  const analystFreshness = analystRun ? analystRunFreshness(analystRun.runDate) : null
  const analystStale = analystFreshness?.stale ?? false
  const nextResolve = forecasts.filter(f => f.status === 'open').map(f => f.resolveBy).sort()[0]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'MarketplaceBeta forecast ledger',
    description: 'Dated ecommerce and marketplace forecasts with confirming and invalidating indicators, resolve-by dates and hit/miss outcomes.',
    url: URL_,
    creator: ORGANIZATION_REF,
    datePublished: FORECAST_EDITION.loggedOn,
    isAccessibleForFree: true,
    variableMeasured: ['probability', 'status', 'resolveBy'],
    hasPart: forecasts.map(f => ({
      '@type': 'Claim',
      name: `${f.id}: ${f.statement}`,
      text: `${f.statement} (${f.probability !== undefined ? `stated probability ${fmtPct(f.probability)}, ` : ''}resolve by ${f.resolveBy}, status: ${f.status})`,
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={jsonLd} />
      <PremiumSiteHeader active="forecasts" backHref="/intelligence" backLabel="Intelligence" ctaHref={CTA} />
      <main className="mx-auto site-width px-4 py-10 sm:px-6">
        <section className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-700 dark:text-blue-300">Forecast scorecard · {FORECAST_EDITION.label}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Forecasts we publish, then grade in public</h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            Each forecast is logged with the indicators that would confirm or invalidate it and a resolve-by date.
            When it resolves we grade it here — hit, partial, or miss — including the misses. That is how you can tell whether our intelligence is worth acting on.
          </p>
        </section>

        <dl className="my-8 grid gap-4 sm:grid-cols-4">
          <div className="rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Forecasts logged</dt><dd className="mt-2 text-3xl font-bold tabular-nums">{score.total}</dd></div>
          <div className="rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Open / hit / miss</dt><dd className="mt-2 text-3xl font-bold tabular-nums">{score.open} / {score.hits} / {score.misses}</dd>{score.partial > 0 || score.unresolvable > 0 ? <dd className="mt-1 text-xs text-muted-foreground">{[score.partial > 0 ? `+ ${score.partial} partial` : null, score.unresolvable > 0 ? `+ ${score.unresolvable} unresolvable` : null].filter(Boolean).join(' · ')}</dd> : null}</div>
          <div className="rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Graded so far</dt><dd className="mt-2 text-3xl font-bold tabular-nums">{score.resolved === 0 ? <span className="text-xl">First forecasts resolve January 2027</span> : <span className="text-xl">{[`${score.hits} hit${score.hits === 1 ? '' : 's'}`, `${score.misses} miss${score.misses === 1 ? '' : 'es'}`, score.partial > 0 ? `${score.partial} partial` : null, score.unresolvable > 0 ? `${score.unresolvable} unresolvable` : null].filter(Boolean).join(', ')}</span>}</dd></div>
          <div className="rounded-2xl border border-border bg-card p-5"><dt className="text-sm text-muted-foreground">Next resolve-by date</dt><dd className="mt-2 text-3xl font-bold tabular-nums">{nextResolve ? fmtDate(nextResolve) : '—'}</dd></div>
        </dl>

        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
              <tr><th className="p-4">#</th><th className="p-4">Horizon</th><th className="p-4">Our call</th><th className="p-4">Forecast</th><th className="p-4">Confirms / invalidates</th><th className="p-4">Resolve by</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody>
              {forecasts.map(f => (
                <tr key={f.id} id={f.id.toLowerCase()} className="border-b border-border last:border-0 align-top">
                  <td className="p-4 font-mono font-semibold">{f.id}</td>
                  <td className="p-4 whitespace-nowrap tabular-nums">{f.horizon}</td>
                  <td className="p-4 whitespace-nowrap tabular-nums font-semibold">{f.probability !== undefined ? fmtPct(f.probability) : <span className="font-normal text-muted-foreground">—</span>}</td>
                  <td className="p-4 font-medium">
                    {f.statement}
                    {f.resolutionNote ? <p className="mt-2 text-xs text-muted-foreground">{f.resolutionNote}</p> : null}
                    {(() => {
                      const readings = pulse.get(Number(f.id.slice(1))) ?? []
                      const latest = readings[0]
                      if (!latest) return null
                      // Oldest first for the trend, newest last, so it reads
                      // left to right the way a chart would.
                      const trend = readings.slice(0, 6).reverse()
                      return (
                        <p className="mt-2 text-xs font-normal text-muted-foreground">
                          <span className={`font-bold ${TRAJECTORY_STYLE[latest.trajectory]}`}>{TRAJECTORY_LABEL[latest.trajectory]}</span>
                          {' · '}
                          <span className="tabular-nums">{fmtReading(latest)}</span>
                          {latest.targetValue !== null ? <span className="tabular-nums"> of {latest.targetValue}</span> : null}
                          {latest.progressPct !== null ? <span className="tabular-nums"> ({Math.round(latest.progressPct)}% of target)</span> : null}
                          {' · as of '}
                          {fmtMonth(latest.period)}
                          {trend.length > 1 ? (
                            <span className="mt-1 block tabular-nums">
                              {trend.map(r => `${fmtMonth(r.period)} ${r.observedValue}`).join(' → ')}
                            </span>
                          ) : null}
                        </p>
                      )
                    })()}
                  </td>
                  <td className="p-4 text-muted-foreground">{f.indicators}{f.indicatorSignal && f.indicatorSignal !== 'none' && f.indicatorNote ? <p className="mt-2 text-xs"><span className={`font-bold capitalize ${SIGNAL_STYLE[f.indicatorSignal] ?? ''}`}>{f.indicatorSignal}</span>{f.indicatorsCheckedAt ? <span> · checked {fmtDate(f.indicatorsCheckedAt.slice(0, 10))}</span> : null} — {f.indicatorNote}</p> : null}</td>
                  <td className="p-4 whitespace-nowrap tabular-nums">{fmtDate(f.resolveBy)}{f.resolveByBasis === 'horizon' ? <span className="block text-xs text-muted-foreground">end of horizon</span> : null}</td>
                  <td className="p-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLE[f.status]}`}>{f.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {calibration.brier !== null ? (
          <section className="mt-10 rounded-2xl border border-border bg-card p-7" aria-labelledby="calibration-title">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="calibration-title" className="text-2xl font-bold">Were the probabilities any good?</h2>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{calibration.scored} graded{calibration.excluded > 0 ? ` · ${calibration.excluded} not scorable` : ''}</p>
            </div>
            <p className="mt-4 leading-8 text-muted-foreground">
              Calling something at 70% and being right is not the same as calling it at 95% and being right. The Brier score measures the gap between the probability we stated and what actually happened, so a confident miss costs more than a hedged one. Lower is better: <strong className="text-foreground tabular-nums">0</strong> is perfect, and <strong className="text-foreground tabular-nums">{calibration.referenceBrier?.toFixed(3)}</strong> is what saying &ldquo;50%&rdquo; to every one of these same forecasts would have scored.
            </p>

            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-background p-5">
                <dt className="text-sm text-muted-foreground">Our Brier score</dt>
                <dd className="mt-2 text-3xl font-bold tabular-nums">{calibration.brier.toFixed(3)}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">
                  {calibration.referenceBrier === null
                    ? null
                    : calibration.brier < calibration.referenceBrier
                      ? 'Better than hedging at 50% on everything.'
                      : calibration.brier > calibration.referenceBrier
                        ? 'Worse than hedging at 50% on everything. Stated plainly because that is the point of keeping score.'
                        : 'Exactly what hedging at 50% would have scored.'}
                </dd>
              </div>
              <div className="rounded-xl border border-border bg-background p-5">
                <dt className="text-sm text-muted-foreground">Coin-flip reference</dt>
                <dd className="mt-2 text-3xl font-bold tabular-nums text-muted-foreground">{calibration.referenceBrier?.toFixed(3)}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">Saying &ldquo;50%&rdquo; to these same forecasts. Not a fixed 0.25: against a partial, 50% is exactly right.</dd>
              </div>
            </dl>

            {calibration.bands.length > 0 ? (
              <div className="mt-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">When we said X, how often were we right?</h3>
                <div className="mt-3 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full min-w-[460px] text-left text-sm">
                    <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                      <tr><th className="p-3">Stated</th><th className="p-3">Forecasts</th><th className="p-3">Average call</th><th className="p-3">What happened</th></tr>
                    </thead>
                    <tbody>
                      {calibration.bands.map(b => (
                        <tr key={b.lowerPct} className="border-b border-border last:border-0">
                          <td className="p-3 whitespace-nowrap tabular-nums font-semibold">{b.lowerPct}&ndash;{b.upperPctExclusive - 1}%</td>
                          <td className="p-3 tabular-nums">{b.n}</td>
                          <td className="p-3 tabular-nums">{fmtPct(b.meanProbability)}</td>
                          <td className="p-3 tabular-nums">{fmtPct(b.observedRate)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            {!calibration.sufficient ? (
              <p role="note" className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
                <strong>Too early to read as calibration.</strong> {calibration.scored} graded forecast{calibration.scored === 1 ? '' : 's'} {calibration.scored === 1 ? 'is' : 'are'} a cohort, not a track record. Below {MIN_SCORED_FOR_CALIBRATION} the bands above move on a single outcome, so treat this as the record so far and not as evidence that our probabilities are well tuned.
              </p>
            ) : null}
          </section>
        ) : null}

        {analystRun ? (
          <section className="mt-10 rounded-2xl border border-border bg-card p-7" aria-labelledby="analyst-log-title">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="analyst-log-title" className="text-2xl font-bold">From the analyst&rsquo;s desk</h2>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{analystStale ? 'Last completed run' : 'Daily agent run'} · {fmtDate(analystRun.runDate)}{analystStale && analystFreshness?.ageDays != null ? ` · ${analystFreshness.ageDays} days ago` : ''} · {analystRun.articlesConsidered} articles reviewed</p>
            </div>
            {analystStale ? (
              <p role="note" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100">
                <strong>Not current.</strong> No analyst run has completed since {fmtDate(analystRun.runDate)}. What follows is the most recent published record, kept for reference. It is not a read on today&rsquo;s coverage, and the indicator reads on the ledger above carry their own checked dates.
              </p>
            ) : null}
            <p className="mt-4 leading-8 text-muted-foreground">{analystRun.assessment}</p>
            {analystRun.watchlist.length > 0 ? (
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {analystRun.watchlist.map((w) => (
                  <li key={w.item} className="rounded-xl border border-border bg-background p-4">
                    <p className="text-sm font-bold">{w.item}</p>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{w.why}</p>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-5 text-xs leading-6 text-muted-foreground">Written by our analyst agent, which is scheduled to run daily over the newly classified coverage with its own persistent memory, checks every open forecast&rsquo;s indicators against the evidence, and corrects its earlier conclusions when the data turns. Its indicator reads appear on the ledger above.</p>
          </section>
        ) : null}

        <UpgradeCta placement="forecasts_table" headline="Track every indicator behind these forecasts, monthly" className="mt-10" />

        <section className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-2xl font-bold">Methodology</h2>
            <ul className="mt-4 space-y-3 leading-7 text-muted-foreground">
              <li><strong className="text-foreground">Forecasts are evidence-based judgments, not model outputs.</strong> Each one is grounded in the cited evidence in the <Link href="/intelligence/dossier" className="text-primary underline underline-offset-4">Intelligence Dossier</Link>.</li>
              <li><strong className="text-foreground">Resolution is fixed in advance.</strong> Each forecast names the indicators that confirm or invalidate it. Where the forecast does not name a date, the resolve-by date is the end of its stated horizon from the October 2026 edition.</li>
              <li><strong className="text-foreground">Scoring.</strong> Each resolved forecast receives one of four grades — hit, partial, miss, or unresolvable — and the scorecard shows the running count of each. Only a fully correct call is a hit: a partially correct call is marked partial, and a forecast whose measuring source stops publishing is marked unresolvable rather than quietly dropped. The first forecasts resolve in January 2027.</li>
              <li><strong className="text-foreground">The probability is published with the call, and scored against it.</strong> Every forecast carries the probability we assigned before the outcome was known, so the record can be checked rather than taken on trust. A hit scores 1, a partial 0.5, a miss 0, and the Brier score is the mean squared gap between what we said and what happened — which means a confident miss is punished harder than a hedged one. An unresolvable forecast is excluded from the score rather than counted as a miss, since no ground truth exists to score it against.</li>
              <li><strong className="text-foreground">Indicators are checked by an agent, daily.</strong> An analyst agent reviews each open forecast&rsquo;s confirming and invalidating indicators against the day&rsquo;s classified coverage and posts its read on the ledger. When a forecast resolves, it writes a post-mortem to its memory, and future runs — and future forecasts — are made with those post-mortems in context.</li>
              <li><strong className="text-foreground">Resolution is automatic, evidenced, and logged.</strong> Once a forecast passes its resolve-by date an agent grades it, and every grade must cite the publication and the figure that settles it — a grade it cannot evidence is refused, and the forecast stays open until it can be. The agent is not shown the probability while grading, so it cannot grade toward the confidence we claimed. Each resolution is appended to a record that later runs cannot rewrite.</li>
              <li><strong className="text-foreground">Open forecasts are read monthly, where a number exists to read.</strong> A forecast with a single numeric threshold carries a monthly reading of where its metric actually stands, so the months before it resolves show a trajectory rather than silence. A cumulative target is judged against the share of the window elapsed; a rate is compared with its threshold directly, because partial-period pace tells you nothing about a growth rate. Each reading must cite the publication and figure behind it, and a month with no supporting coverage records no reading at all — the gaps are left visible rather than filled in. Forecasts with no single measurable threshold carry no reading, and the monthly figures never revise the probability the call was made at.</li>
              <li><strong className="text-foreground">Nothing is deleted.</strong> Misses stay on the ledger. New editions add forecasts; they do not rewrite old ones.</li>
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">The first grades arrive when the holiday forecasts (F1–F4) resolve in January 2027.</p>
          </div>
          <aside className="rounded-2xl border border-blue-600/30 bg-blue-500/5 p-6">
            <h2 className="text-xl font-bold">Get each forecast as it resolves</h2>
            <p className="mt-3 text-muted-foreground">The free Daily Marketplace Brief carries scorecard updates, new forecasts and the evidence behind them.</p>
            <Link href={CTA} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700">Get the free brief<ArrowRight className="h-4 w-4" /></Link>
            <SponsorBriefLink className="mt-4" />
          </aside>
        </section>
      </main>
      <PremiumSiteFooter />
    </div>
  )
}
