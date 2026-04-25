export const PAYPAL_NOT_CONNECTED_MESSAGE =
  "PayPal payments are not connected yet. Baby Daybook is currently in private beta, so no payment details are needed yet.";

export const PREMIUM_PLANNED_MESSAGE =
  "This will be part of Baby Daybook Premium. Baby Daybook is in private beta now, and payments will be added later at $5/month.";

// TODO(payments): configure a real PayPal Business account for Baby Daybook billing.
// TODO(payments): add the PayPal subscription plan id and client id through secure env vars.
// TODO(payments): integrate PayPal checkout only after production account verification is complete.
// TODO(payments): add webhook handling to confirm subscription status changes securely on the server.
// TODO(payments): link subscription status to the authenticated user account on the server.
// TODO(payments): protect Premium-only features once payments are active and verified.
