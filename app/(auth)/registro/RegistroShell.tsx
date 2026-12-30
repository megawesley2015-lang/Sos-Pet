import Link from "next/link";
import type { ReactNode } from "react";

interface RegistroShellProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const BENEFICIOS = [
  "Cadastre e acompanhe seus pets",
  "Receba alertas do seu bairro",
  "Ajude a reunir pets com a família",
  "100% gratuito pra tutores, sempre",
];

/**
 * Shell dedicado à tela /registro — split-panel warm/light do mockup.
 *
 * Form à esquerda, painel teal de benefícios à direita (some no mobile).
 * NÃO usa AuthCard (compartilhado com login/esqueci-senha/redefinir-senha):
 * este layout é exclusivo do registro para não afetar as outras telas auth.
 * Cobre tanto o estado de formulário quanto o de sucesso ("confirme e-mail").
 */
export function RegistroShell({
  title,
  subtitle,
  children,
  footer,
}: RegistroShellProps) {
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

      {/* Lado direito — painel de benefícios (teal) */}
      <aside className="relative hidden overflow-hidden bg-[linear-gradient(135deg,#20B2AA,#0F6E56)] p-12 text-white lg:grid lg:place-items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_20%_80%,rgba(255,133,27,0.35),transparent_60%)]"
        />
        <div className="relative max-w-sm">
          <div className="text-6xl leading-none">💚</div>
          <h2 className="mt-4 font-display text-3xl font-black leading-tight">
            Junte-se à rede da Baixada
          </h2>
          <ul className="mt-6 space-y-3">
            {BENEFICIOS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[15px]">
                <span className="mt-0.5 font-bold text-white/90">✓</span>
                <span className="opacity-95">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
