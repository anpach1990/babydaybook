import { NextRequest, NextResponse } from "next/server";
import { getAppUrl, getStripeServerClient, isStripeConfigured, STRIPE_NOT_CONNECTED_MESSAGE } from "@/lib/payments";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const customerId = typeof body?.customerId === "string" ? body.customerId : "";

  if (!isStripeConfigured()) {
    return NextResponse.json({ error: STRIPE_NOT_CONNECTED_MESSAGE }, { status: 503 });
  }

  if (!customerId) {
    return NextResponse.json({ error: "No Stripe customer is linked yet." }, { status: 400 });
  }

  const stripe = getStripeServerClient();
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${getAppUrl()}/settings/billing`
  });

  return NextResponse.json({ url: session.url });
}

