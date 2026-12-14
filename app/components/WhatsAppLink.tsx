"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getWhatsAppUrl } from "../lib/whatsapp";

interface WhatsAppLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  children: ReactNode;
}

export default function WhatsAppLink({
  children,
  target = "_blank",
  rel = "noopener noreferrer",
  ...props
}: WhatsAppLinkProps) {
  const pathname = usePathname();

  return (
    <a
      {...props}
      href={getWhatsAppUrl(pathname)}
      target={target}
      rel={rel}
    >
      {children}
    </a>
  );
}
