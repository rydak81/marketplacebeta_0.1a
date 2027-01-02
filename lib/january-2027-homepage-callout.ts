/**
 * Homepage callout for /fees/january-2027.
 *
 * Visible through January 31, 2027 on the America/New_York calendar, including
 * 23:59 ET. After that Eastern day the callout switches to a neutral upcoming
 * calendar link. Same inclusive last-day gate as holidayHubLinkVisible.
 */
import { JANUARY_2027_END, JANUARY_2027_FEES_PATH } from '@/lib/january-2027-fees'
import { easternDateIso } from '@/lib/sponsor-window'
import { UPCOMING_FEES_PATH } from '@/lib/upcoming-fees'

/** Inclusive last America/New_York day the January 2027 homepage callout is shown. */
export const JANUARY_2027_HOMEPAGE_CALLOUT_THROUGH = JANUARY_2027_END

export const JANUARY_2027_HOMEPAGE_CALLOUT_HREF = JANUARY_2027_FEES_PATH
export const JANUARY_2027_HOMEPAGE_CALLOUT_TITLE = 'January 2027 fee and shipping changes'
/** Restates the January 2027 page intro. No figures beyond the dates already on that page. */
export const JANUARY_2027_HOMEPAGE_CALLOUT_BODY =
  'Several fee and shipping dates land in January 2027, and two TikTok Shop referral cuts end on December 31, 2026. Each dated line links to its source page.'
export const JANUARY_2027_HOMEPAGE_CALLOUT_LINK_LABEL = 'January 2027 marketplace fee and shipping changes'

export const JANUARY_2027_HOMEPAGE_EXPIRED_HREF = UPCOMING_FEES_PATH
export const JANUARY_2027_HOMEPAGE_EXPIRED_LABEL = 'See upcoming fee changes'

/** True while the Eastern calendar day is on or before January 31, 2027. */
export function january2027HomepageCalloutVisible(now: Date = new Date()): boolean {
  return easternDateIso(now) <= JANUARY_2027_HOMEPAGE_CALLOUT_THROUGH
}
