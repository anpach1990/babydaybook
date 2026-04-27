import Stripe from "stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getStripeServerClient } from "@/lib/payments";

function mapStripeStatus(status: Stripe.Subscription.Status) {
  if (status === "trialing") return "trialing";
  if (status === "active") return "active";
  if (status === "past_due") return "past_due";
  if (status === "canceled") return "canceled";
  if (status === "unpaid") return "unpaid";
  return "incomplete";
}

export async function POST(request: Request) {
  const signature = headers().get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Missing Stripe webhook configuration." }, { status: 400 });
  }

  const rawBody = await request.text();
  const stripe = getStripeServerClient();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed":
    case "invoice.payment_succeeded":
    case "invoice.payment_failed":
      break;
    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      const normalizedStatus = mapStripeStatus(subscription.status);

      // TODO(stripe): look up the authenticated app user by Stripe customer id on the server.
      // TODO(stripe): persist stripeCustomerId, stripeSubscriptionId, stripePriceId, subscriptionPlan,
      // subscriptionStatus, trialEndsAt, and currentPeriodEndsAt to PostgreSQL.
      // TODO(stripe): for canceled subscriptions, preserve Plus access until current_period_end if still active.
      console.log("Stripe subscription event received", {
        type: event.type,
        customer: subscription.customer,
        subscriptionId: subscription.id,
        priceId: subscription.items.data[0]?.price.id,
        status: normalizedStatus,
        trialEndsAt: subscription.trial_end,
        currentPeriodEndsAt: subscription.items.data[0]?.current_period_end
      });
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
