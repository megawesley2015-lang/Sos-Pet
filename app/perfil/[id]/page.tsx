import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PawPrint, CheckCircle2, MapPin, Pencil } from "lucide-react";
import { createSupabaseServerClient, createServiceClient } from "@/lib/supabase/server";
import { TopBar } from "@/components/layout/TopBar";
import { SOSBadge } from "@/components/ui/SOSBadge";
import { formatRelativeDate, SPECIES_LABEL } from "@/lib/utils/format";
import type { ReactNode } from "react";
import type { PetRow, ProfileRow, PetKind } from "@/lib/types/database";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ tab?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", id)
    .maybeSingle();

  if (!profile) return { title: "Perfil não encontrado" };

  const name = profile.full_name ?? "Tutor";
  return {
    title: `Perfil de ${name}`,
    description: `Veja os registros de pets de ${name} na rede SOS Pet Aumigo.`,
  };
}

export default async function PerfilPage({ params, searchParams }: PageProps) {
  const [{ id }, { tab = "pets" }] = await Promise.all([params, searchParams]);

  const supabase = await createSupabaseServerClient();
  const service = createServiceClient();

  const [profileRes, petsRes, resolvedRes, authRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, full_name, avatar_url, created_at")
      .eq("id", id)
      .maybeSingle(),

    supabase
      .from("pets_public")
      .select("id, owner_id, kind, status, name, species, breed, color, size, sex, age_approx, description, behavior, neighborhood, city, state, event_date, photo_url, created_at, updated_at, latitude, longitude")
      .eq("owner_id", id)
      .order("created_at", { ascending: false })
      .limit(48),

    service
      .from("pets")
      .select("id", { count: "exact", head: true })
      .eq("owner_id", id)
      .eq("status", "resolved"),

    supabase.auth.getUser(),
  ]);

  if (!profileRes.data) notFound();

  const profile = profileRes.data as Pick<ProfileRow, "id" | "full_name" | "avatar_url" | "created_at">;
  const pets = (petsRes.data ?? []) as unknown as PetRow[];
  const resolvedCount = resolvedRes.count ?? 0;
  const isOwner = authRes.data.user?.id === id;

  const displayName = profile.full_name ?? "Tutor anônimo";
  const initials = displayName
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const memberSince = new Date(profile.created_at).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const lostCount     = pets.filter((p) => p.kind === "lost").length;
  const foundCount    = pets.filter((p) => p.kind === "found").length;

  const TABS = [
    { key: "pets",          label: "Meus pets" },
    { key: "avistamentos",  label: "Avistamentos" },
    ...(isOwner ? [{ key: "configuracoes", label: "Configurações" }] : []),
  ];

  return (
    <div className="min-h-screen bg-bg bg-radial-brand" data-theme="light">
      <TopBar />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6">

        {/* ── Capa gradient ── */}
        <div className="relative h-[150px] overflow-hidden rounded-2xl shadow-warm-card" style={{
          background: "linear-gradient(135deg, #FF851B, #c96205)",
        }}>
          {/* Teal radial overlay */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse 50% 70% at 85% 20%, rgba(32,178,170,0.4), transparent 60%)" }}
          />
        </div>

        {/* ── Cabeçalho: avatar + nome + botão editar ── */}
        <div className="relative z-10 -mt-11 flex flex-wrap items-end justify-between gap-3 px-2">
          <div className="flex flex-wrap items-end gap-4">
            {/* Avatar sobreposto à capa */}
            <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border-[3px] border-white bg-warm-50 shadow-warm-card">
              {profile.avatar_url ? (
                <Image
                  src={profile.avatar_url}
                  alt={displayName}
                  width={88}
                  height={88}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-brand-50 text-2xl font-bold text-brand-600">
                  {initials || <PawPrint className="h-9 w-9 text-brand-500" />}
                </div>
              )}
            </div>

            {/* Nome + meta */}
            <div className="pb-1.5">
              <h1 className="font-display text-2xl font-black text-fg">{displayName}</h1>
              <p className="mt-0.5 text-sm text-fg-muted">Membro desde {memberSince}</p>
            </div>
          </div>

          {/* Botão editar (só dono) */}
          {isOwner && (
            <Link
              href="/perfil/configuracoes"
              className="mb-1.5 flex items-center gap-1.5 rounded-full border border-warm-200 bg-white px-4 py-2 text-xs font-semibold text-fg-muted shadow-warm-card transition hover:bg-warm-50"
            >
              <Pencil className="h-3.5 w-3.5" />
              Editar perfil
            </Link>
          )}
        </div>

        {/* ── Stats ── */}
        <div className="mt-5 flex flex-wrap gap-3 px-2">
          <Stat value={lostCount}     label="perdidos"     color="text-brand-600" />
          <Stat value={foundCount}    label="encontrados"  color="text-brand-500" />
          {resolvedCount > 0 && (
            <Stat
              value={resolvedCount}
              label="reencontrados"
              color="text-green-600"
              icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            />
          )}
        </div>

        {/* ── Abas ── */}
        <nav className="mt-6 flex border-b border-warm-200" aria-label="Seções do perfil">
          {TABS.map((t) => {
            const isActive = tab === t.key;
            const href = t.key === "configuracoes"
              ? "/perfil/configuracoes"
              : `/perfil/${id}?tab=${t.key}`;
            return (
              <Link
                key={t.key}
                href={href}
                className={`px-4 py-3 text-sm font-semibold transition-colors border-b-2 ${
                  isActive
                    ? "border-brand-500 text-brand-600"
                    : "border-transparent text-fg-muted hover:text-fg"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        {/* ── Conteúdo da aba ── */}
        <div className="mt-6">
          {tab === "pets" && (
            pets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-warm-200 bg-warm-50 p-12 text-center shadow-warm-card">
                <PawPrint className="mx-auto mb-3 h-10 w-10 text-brand-500/30" />
                <p className="text-sm text-fg-muted">
                  Este tutor não tem registros ativos no momento.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pets.map((pet) => (
                  <ProfilePetCard key={pet.id} pet={pet} />
                ))}
              </div>
            )
          )}

          {tab === "avistamentos" && (
            <div className="rounded-2xl border border-dashed border-warm-200 bg-warm-50 p-12 text-center shadow-warm-card">
              <p className="text-2xl">📍</p>
              <p className="mt-3 text-sm font-semibold text-fg-muted">
                Avistamentos em breve
              </p>
              <p className="mt-1 text-xs text-fg-subtle">
                Esta seção mostrará os avistamentos registrados por este tutor.
              </p>
            </div>
          )}
        </div>

        {/* Disclaimer de contato */}
        <p className="mt-10 text-center text-xs text-fg-subtle">
          Para entrar em contato, acesse o registro do pet desejado.
        </p>
      </main>
    </div>
  );
}

// ── Componentes internos ────────────────────────────────────────

function Stat({
  value,
  label,
  color,
  icon,
}: {
  value: number;
  label: string;
  color: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-1.5 rounded-full border border-warm-200 bg-warm-100 px-3 py-1.5">
      {icon}
      <span className={`text-sm font-bold ${color}`}>{value}</span>
      <span className="text-xs text-fg-muted">{label}</span>
    </div>
  );
}

function ProfilePetCard({ pet }: { pet: PetRow }) {
  return (
    <Link
      href={`/pets/${pet.id}`}
      className="group overflow-hidden rounded-xl border border-warm-200 bg-white shadow-warm-card transition-all hover:border-brand-500/40 hover:shadow-warm-hover"
    >
      {/* Imagem */}
      <div className="relative h-36 bg-gradient-to-br from-ink-600 to-ink-900">
        {pet.photo_url ? (
          <Image
            src={pet.photo_url}
            alt={pet.name ?? "Pet"}
            fill
            sizes="(max-width: 640px) 100vw, 300px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <PawPrint className="h-10 w-10 text-brand-500/30" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
        <div className="absolute left-2 top-2">
          <SOSBadge kind={pet.kind as PetKind} />
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="truncate text-sm font-bold text-fg">
          {pet.name ?? "Sem nome"}
        </p>
        <p className="text-[10px] uppercase tracking-wide text-fg-subtle">
          {SPECIES_LABEL[pet.species]}
        </p>
        <div className="mt-2 flex items-center gap-1 text-xs text-fg-muted">
          <MapPin className="h-3 w-3 text-brand-500" />
          <span className="truncate">
            {pet.neighborhood}, {pet.city}
          </span>
        </div>
        {pet.event_date && (
          <p className="mt-0.5 text-[10px] text-fg-subtle">
            {formatRelativeDate(pet.event_date)}
          </p>
        )}
      </div>
    </Link>
  );
}
