import Link from "next/link";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getUserSafe } from "@/lib/auth/safe";
import { UserMenu } from "./UserMenu";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { HideOnHome } from "./HideOnHome";

/**
 * Header global (claro/warm) — espelha o header do mockup (tokens.css `.nav`).
 * Layout: logo wordmark · nav central · [Entrar/UserMenu] + CTA "Perdi meu pet".
 * Ação primária (tutor): CTA outline "⚠️ Perdi meu pet" → /pets/novo (oculto p/ prestador
 * e, via HideOnHome, escondido na home onde o hero já traz a ação principal).
 * Desktop ≥880px mostra a nav; abaixo disso, CTA + hambúrguer (MobileNav).
 * "Anuncie seu serviço" mora no drawer/footer (fora da barra, como no mockup).
 */
export async function MarketingHeader() {
  const supabase = await createSupabaseServerClient();
  const user = await getUserSafe(supabase);

  let fullName: string | null = null;
  let avatarUrl: string | null = null;
  let role: string | null = null;

  if (user) {
    const { data: profileRaw } = await supabase
      .from("profiles")
      .select("full_name, avatar_url, role")
      .eq("id", user.id)
      .maybeSingle();
    const profile = profileRaw as
      | { full_name: string | null; avatar_url: string | null; role: string | null }
      | null;
    fullName = profile?.full_name ?? null;
    avatarUrl = profile?.avatar_url ?? null;
    role = profile?.role ?? null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-warm-200/60 bg-white/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,133,27,0.10),0_4px_16px_rgba(26,18,8,0.04)]">
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-6 px-6 py-3">

        {/* Logo wordmark (igual mockup) */}
        <Link
          href="/"
          className="shrink-0 font-display text-xl font-extrabold tracking-tight text-fg"
          aria-label="SOS Pet Aumigo — início"
        >
          SOS <span className="text-brand-500">Pet</span>
        </Link>

        {/* Nav central — desktop (≥880px) */}
        <NavLinks />

        {/* Ações à direita */}
        <div className="flex shrink-0 items-center gap-3">

          {/* Desktop (≥880px): Entrar/UserMenu + CTA */}
          <div className="hidden items-center gap-3 min-[880px]:flex">
            {user ? (
              <UserMenu
                email={user.email ?? ""}
                fullName={fullName}
                avatarUrl={avatarUrl}
                role={role}
              />
            ) : (
              <Link
                href="/login"
                className="rounded-sm text-sm font-semibold text-fg-muted transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                Entrar
              </Link>
            )}
            {role !== "prestador" && (
              <HideOnHome>
                <Link
                  href="/pets/novo"
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-500 px-4 py-1.5 text-sm font-semibold text-brand-600 transition-colors duration-150 hover:bg-brand-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                >
                  ⚠️ Perdi meu pet
                </Link>
              </HideOnHome>
            )}
          </div>

          {/* Mobile (<880px): CTA compacto + hambúrguer */}
          {role !== "prestador" && (
            <HideOnHome>
              <Link
                href="/pets/novo"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-500 px-3.5 text-xs font-semibold text-brand-600 transition-colors duration-150 hover:bg-brand-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-1 min-[880px]:hidden"
              >
                ⚠️ Perdi meu pet
              </Link>
            </HideOnHome>
          )}
          <MobileNav isLoggedIn={!!user} isPrestador={role === "prestador"} />
        </div>
      </div>
    </header>
  );
}
