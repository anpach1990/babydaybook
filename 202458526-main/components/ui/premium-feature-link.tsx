"use client";

import Link, { LinkProps } from "next/link";
import { ComponentPropsWithoutRef } from "react";
import { markPremiumFeatureInterest } from "@/components/ui/premium-feature-notice";

type PremiumFeatureLinkProps = LinkProps & ComponentPropsWithoutRef<"a">;

export function PremiumFeatureLink({ onClick, ...props }: PremiumFeatureLinkProps) {
  return (
    <Link
      {...props}
      onClick={(event) => {
        markPremiumFeatureInterest();
        onClick?.(event);
      }}
    />
  );
}
