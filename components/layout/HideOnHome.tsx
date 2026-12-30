"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Esconde os filhos quando a rota atual é a home ("/").
 * Usado no header para não duplicar o CTA "Perdi meu pet" — na home o hero já
 * traz a ação principal; nas demais páginas o CTA do header é a única ação
 * de emergência visível. Wrapper genérico para evitar lógica condicional
 * por página dentro do MarketingHeader.
 */
export function HideOnHome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <>{children}</>;
}
