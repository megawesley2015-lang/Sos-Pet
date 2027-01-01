import Link from "next/link";
import type { ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  /**
   * "centered" (padrão) = layout original centralizado, dark + glow brand.
   * "split"             = grid 2 colunas: form à esquerda, painel brand laranja à direita.
   *                       No mobile (<lg) o painel some e fica coluna única.
   */
  variant?: "centered" | "split";
}

/** Painel direito do variant="split" — gradiente brand laranja com stats ilustrativos. */
function BrandPanel() {
  return (
    <aside className="relative hidden overflow-hidden bg-[linear-gradient(135deg,#FF851B,#e06400)] p-12 text-white lg:grid lg:place-items-center">
      {/* reflexo teal no canto superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_80%_20%,rgba(32,178,170,0.45),transparent_60%)]"
      />
      <div className="relative max-w-sm text-center">
        <div className="text-[80px] leading-none">🐾</div>
        <h2 className="mt-3 font-display text-[30px] font-black leading-tight">
          A rede que traz seu pet de volta
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed opacity-90">
          Tutores, protetores e prestadores da Baixada Santista conectados por
          um só objetivo: reencontros.
        </p>
        <div className="mt-6 flex justify-center gap-7">
          <div>
            <b className="font-display block text-[26px] font-black">1.247</b>
            <span className="text-xs opacity-85">reencontros</span>
          </div>
          <div>
            <b className="font-display block text-[26px] font-black">2.400+</b>
            <span className="text-xs opacity-85">na rede</span>
          </div>
          <div>
            <b className="font-display block text-[26px] font-black">9</b>
            <span className="text-xs opacity-85">cidades</span>
          </div>
        </div>
        <p className="mt-3 text-[11px] opacity-70">números ilustrativos</p>
      </div>
    </aside>
  );
}

/**
 * Card/shell das telas de auth.
 *
 * variant="centered" (padrão) — card centralizado, dark + glow brand.
 * variant="split"             — layout 2 colunas, form + painel brand laranja.
 */
export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  variant = "centered",
}: AuthCardProps) {
  if (variant === "split") {
    return (
      <div
        data-theme="light"
        className="grid min-h-screen bg-warm-50 lg:grid-cols-2"
      >
        {/* Lado esquerdo — formulário */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-sm">
            <Link href="/" className="mb-6 inline-flex items-center">
              <img
                src="/logo.svg"
                alt="SOS Pet Aumigo — Achados e Perdidos"
                className="h-12 w-auto"
              />
            </Link>

            <h1 className="font-display text-2xl font-bold text-fg">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-fg-muted">{subtitle}</p>
            )}

            <div className="mt-6">{children}</div>

            {footer && (
              <div className="mt-6 text-center text-sm text-fg-muted">
                {footer}
              </div>
            )}
          </div>
        </div>

        {/* Lado direito — painel brand laranja (some no mobile) */}
        <BrandPanel />
      </div>
    );
  }

  // variant="centered" — comportamento original intacto
  return (
    <div className="min-h-screen bg-bg bg-radial-brand">
      <div className="bg-grid-subtle flex min-h-screen items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Link href="/" className="mb-6 flex items-center justify-center">
            <img
              src="/logo.svg"
              alt="SOS Pet Aumigo — Achados e Perdidos"
              className="h-14 w-auto"
            />
          </Link>

          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-warm-card sm:p-8">
            <h1 className="font-display text-2xl font-bold text-fg">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-fg-muted">{subtitle}</p>
            )}

            <div className="mt-6">{children}</div>
          </div>

          {footer && (
            <div className="mt-4 text-center text-sm text-fg-muted">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
