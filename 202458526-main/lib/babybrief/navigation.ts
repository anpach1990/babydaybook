export const TRACK_ROUTE = "/track";
export const LEGACY_LOG_ROUTE = "/log";

export const BABYBRIEF_PRIMARY_NAV = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/night", label: "Night" },
  { href: TRACK_ROUTE, label: "Track" },
  { href: "/moments", label: "Moments" },
  { href: "/handoff", label: "Handoff" },
  { href: "/shifts", label: "Shifts" },
  { href: "/pricing", label: "Pricing" }
] as const;
