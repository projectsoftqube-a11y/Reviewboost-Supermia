/**
 * Home page copy that more than one component reads. Section copy lives in its section component.
 * Anything marked "Example" or "Placeholder" must be confirmed before launch (see docs/to-confirm.md).
 */

import { site } from "@/config/site";

/** The SuperMIA demo booking page: every "Book a demo" button links here. */
export const demoHref = site.cta.href;

export const hero = {
  /** Used as the SoftwareApplication schema description. Matches the real QR-based product. */
  lead: "ReviewBoost turns a quick QR scan into more 5-star Google reviews. Happy customers go straight to your Google review form, and unhappy customers can tell you privately first, so you can fix it.",
};
