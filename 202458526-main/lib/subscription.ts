export type SubscriptionPlan = "FREE" | "PLUS_MONTHLY" | "PLUS_ANNUAL";
export type SubscriptionStatus = "free" | "trialing" | "active" | "past_due" | "canceled" | "unpaid" | "incomplete";
export type FeatureKey =
  | "basic_logging"
  | "basic_handoff"
  | "emergency_banner"
  | "medical_safety_notice"
  | "privacy_settings"
  | "data_export"
  | "data_deletion"
  | "night_care_plan"
  | "while_you_slept"
  | "takeover_history"
  | "workload_dashboard"
  | "invisible_work_dashboard"
  | "pattern_summary"
  | "visit_prep"
  | "question_builder"
  | "doctor_message"
  | "ask_pediatrician_export"
  | "admin_vault"
  | "support_circle"
  | "partner_check_in"
  | "advanced_permissions";

export type AppSubscription = {
  stripeCustomerId?: string | null;
  stripeSubscriptionId?: string | null;
  stripePriceId?: string | null;
  subscriptionPlan: SubscriptionPlan;
  subscriptionStatus: SubscriptionStatus;
  trialEndsAt?: string | null;
  currentPeriodEndsAt?: string | null;
};

export const FREE_FEATURES: FeatureKey[] = [
  "basic_logging",
  "basic_handoff",
  "emergency_banner",
  "medical_safety_notice",
  "privacy_settings",
  "data_export",
  "data_deletion"
];

export const PLUS_FEATURES: FeatureKey[] = [
  "night_care_plan",
  "while_you_slept",
  "takeover_history",
  "workload_dashboard",
  "invisible_work_dashboard",
  "pattern_summary",
  "visit_prep",
  "question_builder",
  "doctor_message",
  "ask_pediatrician_export",
  "admin_vault",
  "support_circle",
  "partner_check_in",
  "advanced_permissions"
];

export const DEFAULT_SUBSCRIPTION: AppSubscription = {
  subscriptionPlan: "FREE",
  subscriptionStatus: "free",
  stripeCustomerId: null,
  stripeSubscriptionId: null,
  stripePriceId: null,
  trialEndsAt: null,
  currentPeriodEndsAt: null
};

export const PRICING_COPY = {
  free: {
    title: "Free",
    price: "$0 forever",
    subtitle: "For basic baby tracking."
  },
  plusMonthly: {
    title: "Plus Monthly",
    price: "$5.99/month",
    subtitle: "For exhausted parents sharing night care.",
    trial: "Free for 3 days. Then $5.99/month unless canceled before trial ends."
  },
  plusAnnual: {
    title: "Plus Annual",
    price: "$49/year",
    subtitle: "Best value for the newborn stage.",
    trial: "Free for 3 days. Then $49/year unless canceled before trial ends."
  }
} as const;

export function isPlusPlan(plan: SubscriptionPlan) {
  return plan === "PLUS_MONTHLY" || plan === "PLUS_ANNUAL";
}

export function hasPlusAccess(subscription: AppSubscription, now = new Date()) {
  if (subscription.subscriptionStatus === "trialing" || subscription.subscriptionStatus === "active") {
    return isPlusPlan(subscription.subscriptionPlan);
  }

  if (subscription.subscriptionStatus === "canceled" && isPlusPlan(subscription.subscriptionPlan)) {
    if (!subscription.currentPeriodEndsAt) return false;
    return new Date(subscription.currentPeriodEndsAt).getTime() > now.getTime();
  }

  return false;
}

export function canAccessFeature(feature: FeatureKey, subscription: AppSubscription, now = new Date()) {
  if (FREE_FEATURES.includes(feature)) return true;
  if (PLUS_FEATURES.includes(feature)) return hasPlusAccess(subscription, now);
  return false;
}

export function getPlanLabel(subscription: AppSubscription) {
  switch (subscription.subscriptionPlan) {
    case "PLUS_MONTHLY":
      return "Plus Monthly";
    case "PLUS_ANNUAL":
      return "Plus Annual";
    default:
      return "Free";
  }
}

export function getSubscriptionStatusLabel(subscription: AppSubscription, now = new Date()) {
  if (subscription.subscriptionStatus === "trialing" && subscription.trialEndsAt) {
    return `Trialing until ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(subscription.trialEndsAt))}`;
  }

  if (subscription.subscriptionStatus === "active" && subscription.currentPeriodEndsAt) {
    return `Renews on ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(subscription.currentPeriodEndsAt))}`;
  }

  if (subscription.subscriptionStatus === "canceled" && subscription.currentPeriodEndsAt) {
    const stillActive = new Date(subscription.currentPeriodEndsAt).getTime() > now.getTime();
    return stillActive
      ? `Canceled. Access remains until ${new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(subscription.currentPeriodEndsAt))}`
      : "Canceled";
  }

  if (subscription.subscriptionStatus === "past_due" || subscription.subscriptionStatus === "unpaid") {
    return "Billing issue. Free features remain available until payment is updated.";
  }

  return subscription.subscriptionStatus;
}

export function getUpgradePromptMessage() {
  return "This is part of BabyBrief Plus. Start the 3-day free trial to unlock night-care planning, pediatrician summaries, admin tools, and advanced family coordination.";
}

