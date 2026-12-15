/**
 * Plan prices: one place for the pricing cards (pricing-plans.tsx) and the structured data (page.tsx).
 * Monthly, in US dollars.
 */
export const planCurrency = "USD";

export const planPrices = {
  Starter: 20,
  Standard: 50,
  Pro: 200,
} as const;

export type PlanName = keyof typeof planPrices;
