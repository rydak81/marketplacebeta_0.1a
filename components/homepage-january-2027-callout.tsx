'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BriefSignupLink } from '@/components/brief-signup-link'
import { JANUARY_2027_FEES_CTA } from '@/lib/january-2027-fees'
import {
  JANUARY_2027_HOMEPAGE_CALLOUT_BODY,
  JANUARY_2027_HOMEPAGE_CALLOUT_HREF,
  JANUARY_2027_HOMEPAGE_CALLOUT_LINK_LABEL,
  JANUARY_2027_HOMEPAGE_CALLOUT_TITLE,
  JANUARY_2027_HOMEPAGE_EXPIRED_HREF,
  JANUARY_2027_HOMEPAGE_EXPIRED_LABEL,
  january2027HomepageCalloutVisible,
} from '@/lib/january-2027-homepage-callout'

/**
 * Compact homepage callout. Server HTML uses initiallyVisible so the January
 * link is in the first response while the window is open. The homepage is
 * ISR (revalidate 300), so the browser rechecks the Eastern date the same
 * way the TikTok closed-window note does.
 */
export function HomepageJanuary2027Callout({ initiallyVisible }: { initiallyVisible: boolean }) {
  const [visible, setVisible] = useState(initiallyVisible)
  useEffect(() => {
    const update = () => setVisible(january2027HomepageCalloutVisible())
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])

  if (!visible) {
    return (
      <aside className="border-b border-border bg-card" aria-label="Upcoming fee changes">
        <div className="mx-auto site-width px-4 py-3 sm:px-6">
          <Link href={JANUARY_2027_HOMEPAGE_EXPIRED_HREF} className="text-sm font-semibold text-primary underline underline-offset-4">
            {JANUARY_2027_HOMEPAGE_EXPIRED_LABEL}
          </Link>
        </div>
      </aside>
    )
  }

  return (
    <aside className="border-b border-sky-200 bg-sky-50 dark:border-sky-900 dark:bg-sky-950/40" aria-labelledby="homepage-january-2027-callout">
      <div className="mx-auto site-width px-4 py-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-700 dark:text-blue-300">January 2027</p>
        <h2 id="homepage-january-2027-callout" className="mt-1 text-lg font-bold tracking-tight">
          {JANUARY_2027_HOMEPAGE_CALLOUT_TITLE}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          {JANUARY_2027_HOMEPAGE_CALLOUT_BODY}{' '}
          <Link href={JANUARY_2027_HOMEPAGE_CALLOUT_HREF} className="font-semibold text-primary underline underline-offset-4">
            {JANUARY_2027_HOMEPAGE_CALLOUT_LINK_LABEL}
          </Link>
          .
        </p>
        <p className="mt-3 text-sm">
          <BriefSignupLink source={JANUARY_2027_FEES_CTA} className="font-semibold text-primary underline underline-offset-4">
            Get the free Daily Brief
          </BriefSignupLink>
        </p>
      </div>
    </aside>
  )
}
