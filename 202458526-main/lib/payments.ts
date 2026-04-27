import Stripe from "stripe";
import { PRICING_COPY, SubscriptionPlan } from "@/lib/subscription";

export const STRIPE_NOT_CONNECTED_MESSAGE =
  "Stripe payments are not connected yet. BabyBrief is currently in private beta.";

export const PLUS_FEATURE_PROMPT =
  "This is part of BabyBrief Plus. Start the 3-day free trial to unlock the full newborn operations system after launch.";

export const FREE_PLAN_BILLING_TEXT = "Free forever. No trial because the Free plan is already free.";
export const PLUS_MONTHLY_BILLING_TEXT = PRICING_COPY.plusMonthly.trial;
export const PLUS_ANNUAL_BILLING_TEXT = PRICING_COPY.plusAnnual.trial;

export function getAppUrl() {
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export function isStripeConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.STRIPE_PRICE_PLUS_MONTHLY &&
      process.env.STRIPE_PRICE_PLUS_ANNUAL &&
      process.env.NEXT_PUBLIC_APP_URL
  );
}

let stripeClient: Stripe | null = null;

export function getStripeServerClient() {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error("Stripe is not configured.");
  }
  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: "2026-04-22.dahlia"
    });
  }
  return stripeClient;
}

export function getStripePriceId(plan: SubscriptionPlan) {
  if (plan === "PLUS_MONTHLY") return process.env.STRIPE_PRICE_PLUS_MONTHLY || "";
  if (plan === "PLUS_ANNUAL") return process.env.STRIPE_PRICE_PLUS_ANNUAL || "";
  return "";
}

export function getCheckoutBillingText(plan: SubscriptionPlan) {
  if (plan === "PLUS_MONTHLY") return PLUS_MONTHLY_BILLING_TEXT;
  if (plan === "PLUS_ANNUAL") return PLUS_ANNUAL_BILLING_TEXT;
  return FREE_PLAN_BILLING_TEXT;
}

// TODO(stripe): store the Stripe customer id on the authenticated user record in PostgreSQL.
// TODO(stripe): store the Stripe subscription id, price id, plan, status, trial end, and current period end on the server.
// TODO(stripe): when real auth is connected, never trust a client-sent user id. Use the authenticated session user on the server.
// TODO(stripe): after billing goes live, use the stored subscription status to enforce Plus-only access consistently across server and client routes.
