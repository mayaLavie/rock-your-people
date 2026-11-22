/*
 * Central tracking configuration. Every NEXT_PUBLIC_* value must be referenced
 * literally (process.env.NAME) so Next.js can inline it into the client bundle.
 */

/** The pixel id is public (it ships in every page), so the live id is the default. */
const LIVE_PIXEL_ID = "2338134653708173";

export const META_PIXEL_ID: string = (
  process.env.NEXT_PUBLIC_META_PIXEL_ID || LIVE_PIXEL_ID
).trim();

export const CAPI_ROUTE = "/api/meta/event";

/** Events the server-side route accepts. */
export const ALLOWED_EVENTS = [
  "PageView",
  "ViewContent",
  "Contact",
  "Lead",
] as const;
export type MetaEventName = (typeof ALLOWED_EVENTS)[number];

/** Optional estimated value of a lead (ILS). Unset = no value/currency is sent. */
const rawLeadValue = Number((process.env.NEXT_PUBLIC_LEAD_VALUE ?? "").trim());
export const LEAD_VALUE: number | undefined =
  Number.isFinite(rawLeadValue) && rawLeadValue > 0 ? rawLeadValue : undefined;
export const LEAD_CURRENCY = "ILS";

/** sessionStorage key: last clicked #contact CTA placement (first-party, local). */
export const CTA_PLACEMENT_KEY = "ryp-cta-placement";
