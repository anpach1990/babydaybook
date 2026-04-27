import { NextRequest, NextResponse } from "next/server";
import { getAppUrl, getCheckoutBillingText, getStripePriceId, getStripeServerClient, isStripeConfigured, STRIPE_NOT_CONNECTED_MESSAGE } from "@/lib/payments";
import { SubscriptionPlan } from "@/lib/subscription";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const plan = body?.plan as SubscriptionPlan | undefined;
  const email = typeof body?.email === "string" ? body.email : undefined;

  if (plan !== "PLUS_MONTHLY" && plan !== "PLUS_ANNUAL") {
    return NextResponse.json({ error: "Invalid plan." }, { status: 400 });
  }

  if (!isStripeConfigured()) {
    return NextResponse.json({ error: STRIPE_NOT_CONNECTED_MESSAGE }, { status: 503 });
  }

  const stripe = getStripeServerClient();
  const price = getStripePriceId(plan);
  const appUrl = getAppUrl();
  const billingText = getCheckoutBillingText(plan);

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: email,
    success_url: `${appUrl}/subscription-success?plan=${plan}`,
    cancel_url: `${appUrl}/subscription-cancelled?plan=${plan}`,
    line_items: [{ price, quantity: 1 }],
    subscription_data: {
      trial_period_days: 3,
      metadata: {
        plan,
        billingText
      }
    },
    allow_promotion_codes: false
  });

  return NextResponse.json({ url: session.url, billingText });
}

