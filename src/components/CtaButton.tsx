"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

type CtaButtonProps = {
  href: string;
  label: string;
  eventName: string;
  variant?: "primary" | "secondary";
  external?: boolean;
  className?: string;
};

export function CtaButton({
  href,
  label,
  eventName,
  variant = "primary",
  external = false,
  className = "",
}: CtaButtonProps) {
  const baseClass =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors";

  const variantClass =
    variant === "primary"
      ? "bg-brand-600 text-white hover:bg-brand-700"
      : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50";

  return (
    <Link
      href={href}
      onClick={() => trackEvent(eventName)}
      className={`${baseClass} ${variantClass} ${className}`.trim()}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {label}
    </Link>
  );
}
