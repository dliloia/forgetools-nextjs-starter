import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-01-27.acacia",
  typescript: true,
});

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    priceId: null,
  },
  starter: {
    name: "Starter",
    price: 19,
    priceId: process.env.STRIPE_STARTER_PRICE_ID,
  },
  pro: {
    name: "Pro",
    price: 39,
    priceId: process.env.STRIPE_PRO_PRICE_ID,
  },
  team: {
    name: "Team",
    price: 99,
    priceId: process.env.STRIPE_TEAM_PRICE_ID,
  },
} as const;

export type Plan = keyof typeof PLANS;
