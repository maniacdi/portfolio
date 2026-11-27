/**
 * Owner opt-out for analytics.
 *
 * Visiting any page with ?notrack=1 marks this browser as the owner's and
 * stops Vercel Analytics, Speed Insights and GA4 from counting its visits.
 * ?notrack=0 removes the mark. It lives in localStorage, so it is per browser
 * and survives IP changes.
 */
const KEY = "jm-notrack";

export function isOwnerVisit(): boolean {
  if (typeof window === "undefined") return false;
  try {
    // Read the URL first so the very first pageview of ?notrack=1 is already skipped.
    const param = new URLSearchParams(window.location.search).get("notrack");
    if (param === "1") {
      window.localStorage.setItem(KEY, "1");
      return true;
    }
    if (param === "0") {
      window.localStorage.removeItem(KEY);
      return false;
    }
    return window.localStorage.getItem(KEY) === "1";
  } catch {
    // Storage blocked (private mode, strict settings): count the visit.
    return false;
  }
}
