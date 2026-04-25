import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "soft";

const variantStyles: Record<ButtonVariant, string> = {
  primary: "bg-ink text-paper shadow-soft hover:-translate-y-0.5 hover:shadow-card",
  secondary: "border border-border bg-paper text-ink hover:bg-linen/55",
  ghost: "text-ink/72 hover:bg-paper/70",
  soft: "bg-rose/18 text-ink hover:bg-rose/24"
};

interface SharedProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

interface ButtonProps extends SharedProps {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

interface ButtonLinkProps extends SharedProps {
  href: string;
}

export function Button({ children, variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-semibold",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
