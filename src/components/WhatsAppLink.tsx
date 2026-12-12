"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

interface WhatsAppLinkProps {
  href: string;
  source: string;
  className?: string;
  ariaLabel?: string;
  dataFollowText?: string;
  children: ReactNode;
}

export function WhatsAppLink({
  href,
  source,
  className,
  ariaLabel,
  dataFollowText,
  children,
}: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      data-follow-text={dataFollowText}
      onClick={() => trackEvent("whatsapp_click", { source })}
      className={className}
    >
      {children}
    </a>
  );
}
