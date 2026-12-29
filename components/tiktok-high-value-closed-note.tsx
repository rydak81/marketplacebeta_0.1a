'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { tiktokHighValueWindowClosed } from '@/lib/tiktok-high-value-window'

export function TikTokHighValueClosedNote({ initiallyClosed }: { initiallyClosed: boolean }) {
  const [closed, setClosed] = useState(initiallyClosed)
  useEffect(() => {
    const update = () => setClosed(tiktokHighValueWindowClosed())
    update()
    // Articles are statically generated, so check in the browser as well.
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [])
  if (!closed) return null
  return (
    <aside aria-label="High-value promotion ended" className="mb-10 rounded-xl border border-amber-300 bg-amber-50 p-5 text-slate-800 dark:border-amber-800 dark:bg-amber-950/40 dark:text-slate-100">
      <p>The 2.9% high-value window closed on December 31, 2026 at 11:59:59 PM GMT-8. For current fees, see our{' '}
        <Link href="/fees/tiktok-shop/fee-change-2026" className="font-semibold text-primary underline">TikTok Shop fee-change page</Link>.
      </p>
    </aside>
  )
}
