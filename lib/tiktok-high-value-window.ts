import { easternDateIso } from '@/lib/sponsor-window'

export const TIKTOK_HIGH_VALUE_SLUG = 'tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026'

// The published window ends December 31, 2026 at 11:59:59 PM GMT-8,
// which is 2:59:59 AM ET on January 1, 2027.
const WINDOW_END = Date.parse('2027-01-01T00:00:00-08:00')

/** Reversible expiry note: remove this component and its use on the analysis page to revert. */
export function tiktokHighValueWindowClosed(now: Date = new Date()): boolean {
  return easternDateIso(now) > '2026-12-31' && now.getTime() >= WINDOW_END
}
