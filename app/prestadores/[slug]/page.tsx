import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Crown,
  ExternalLink,
  Eye,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { StarRating } from "@/components/providers/StarRating";
import { AvaliacaoForm } from "@/components/providers/AvaliacaoForm";
import { AvaliacoesList } from "@/components/providers/AvaliacoesList";
import { WhatsappButton } from "@/components/providers/WhatsappButton";
import { PhoneButton } from "@/components/providers/PhoneButton";
import { SchedulingModal } from "@/components/providers/SchedulingModal";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getUserSafe } from "@/lib/auth/safe";
import {
  CATEGORIA_LABEL,
  getProviderBySlug,
  getProviderStats,
  incrementProviderView,
} from "@/lib/services/providers";
import { listReviewsByProvider, getMyReview } from "@/lib/services/reviews";
import { formatPhone } from "@/lib/utils/format";
import { getBaseUrl } from "@/lib/utils/url";
import { providerJsonLd } from "@/lib/utils/jsonld";
import { safeJsonLd } from "@/lib/utils/json-ld";
import { capitalizeWords } from "@/lib/utils/string";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Metadata por prestador — title + description + OG card.
 * Usa logo/capa como og:image; cai pra summary card sem imagem se não tiver.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prestador = await getProviderBySlug(slug);

  if (!prestador || prestador.status !== "ativo") {
    return { title: "Prestador não encontrado" };
  }

  const baseUrl = getBaseUrl();
  const url = `${baseUrl}/prestadores/${slug}`;
  const nomeFmt = capitalizeWords(prestador.nome);
  const cidadeFmt = capitalizeWords(prestador.cidade);
  const title = `${nomeFmt} — ${CATEGORIA_LABEL[prestador.categoria as import("@/lib/types/database").PrestadorCategoria]} em ${cidadeFmt}`;
  const description =
    prestador.descricao?.trim() ||
    `${nomeFmt} é ${CATEGORIA_LABEL[prestador.categoria as import("@/lib/types/database").PrestadorCategoria]} em ${cidadeFmt}. Encontre contato, avaliações e horários no SOS Pet Aumigo.`;

  const ogImage = prestador.capa_url ?? prestador.logo_url;
  // Fallback para og:image do site quando o prestador não tem foto
  const fallbackImage = `${getBaseUrl()}/opengraph-image`;
  const images = [{ url: ogImage ?? fallbackImage, alt: prestador.nome }];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "pt_BR",
      siteName: "SOS Pet Aumigo",
      images,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
  };
}

export default async function PrestadorDetalhePage({ params }: PageProps) {
  const { slug } = await params;

  const prestador = await getProviderBySlug(slug);
  if (!prestador || prestador.status !== "ativo") {
    notFound();
  }

  // Em paralelo: stats + reviews + sessão do user
  const supabase = await createSupabaseServerClient();
  const [stats, reviews, user] = await Promise.all([
    getProviderStats(prestador.id),
    listReviewsByProvider(prestador.id),
    getUserSafe(supabase),
  ]);

  // Não esperamos — incremento em background
  // (Server Components não suportam "fire and forget" puro, mas o RPC já é
  //  async e não muda a resposta atual; é "best effort" pra não atrasar SSR)
  void incrementProviderView(prestador.id);

  const isOwner = !!user && prestador.user_id === user.id;
  const myReview = user ? await getMyReview(prestador.id) : null;

  const DIA_LABEL: Record<string, string> = {
    seg: "Segunda", ter: "Terça", qua: "Quarta",
    qui: "Quinta", sex: "Sexta", sab: "Sábado", dom: "Domingo",
  };

  // JSON-LD LocalBusiness — Google rich result com avaliações.
  const jsonLd = providerJsonLd(prestador, getBaseUrl());

  return (
    <div className="min-h-screen bg-bg" data-theme="light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <TopBar />

      <main className="mx-auto max-w-5xl px-4 pb-16">
        {/* Capa */}
        <div className="relative -mx-4 h-44 overflow-hidden bg-gradient-to-br from-warm-100 to-warm-200 sm:h-56">
          {prestador.capa_url ? (
            <Image
              src={prestador.capa_url}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-grid-subtle opacity-40" />
          )}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg via-bg/70 to-transparent" />
        </div>

        {/* Header / identidade */}
        <header className="-mt-12 px-1 sm:px-2">
          <div className="flex flex-wrap items-start gap-4">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-bg bg-warm-100">
              {prestador.logo_url ? (
                <Image
                  src={prestador.logo_url}
                  alt={prestador.nome}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <Building2 className="h-10 w-10 text-brand-500/50" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 pt-12">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display text-2xl font-bold text-fg sm:text-3xl">
                  {capitalizeWords(prestador.nome)}
                </h1>
                {prestador.plan === "premium" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand-500/10 px-2 py-0.5 text-[11px] font-bold text-brand-500 border border-brand-500/30">
                    <Crown className="h-3 w-3" />
                    Premium
                  </span>
                )}
                {prestador.verificado && (
                  <span
                    title="Verificado"
                    className="inline-flex items-center gap-1 rounded-full bg-[#E1F5EE] px-2 py-0.5 text-[11px] font-bold text-[#0F6E56] border border-[#20B2AA]/40"
                  >
                    <ShieldCheck className="h-3 w-3" />
                    Verificado
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs uppercase tracking-wide text-[#0F6E56]">
                {CATEGORIA_LABEL[prestador.categoria as import("@/lib/types/database").PrestadorCategoria]}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-fg-muted">
                <MapPin className="h-3.5 w-3.5 text-brand-500" />
                {prestador.bairro ? `${capitalizeWords(prestador.bairro)}, ` : ""}
                {capitalizeWords(prestador.cidade)}
                {prestador.estado ? ` — ${prestador.estado.toUpperCase()}` : ""}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isOwner && (
                <Link
                  href={`/prestadores/${slug}/editar`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-warm-200 bg-warm-50 px-3 py-1.5 text-xs font-bold text-fg hover:bg-warm-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Editar
                </Link>
              )}
              <Link
                href="/prestadores"
                className="inline-flex items-center gap-1.5 text-xs text-fg-muted hover:text-fg"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Voltar
              </Link>
            </div>
          </div>
        </header>

        {/* 2-col: coluna principal + sidebar sticky */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px] lg:items-start">

          {/* ─── Coluna principal ─── */}
          <div className="space-y-5">

            {/* Stats */}
            <section className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-warm-200 bg-white p-4 shadow-warm-card">
                <Star className="h-7 w-7 fill-brand-500 text-brand-500" />
                <div className="flex-1">
                  <p className="font-display text-2xl font-bold text-fg">
                    {prestador.media_avaliacoes.toFixed(1)}
                    <span className="ml-1 text-sm font-normal text-fg-muted">/ 5</span>
                  </p>
                  <p className="text-xs text-fg-muted">
                    {prestador.total_avaliacoes}{" "}
                    {prestador.total_avaliacoes === 1 ? "avaliação" : "avaliações"}
                  </p>
                </div>
                <StarRating name="overall" readOnly value={prestador.media_avaliacoes} size="sm" />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-warm-200 bg-white p-4 shadow-warm-card">
                <Eye className="h-7 w-7 text-brand-500" />
                <div>
                  <p className="font-display text-2xl font-bold text-fg">
                    {(stats?.visualizacoes ?? 0).toLocaleString("pt-BR")}
                  </p>
                  <p className="text-xs text-fg-muted">visualizações</p>
                </div>
              </div>
            </section>

            {/* Badges */}
            {(prestador.emergencia24h || prestador.delivery || prestador.agendamento_online) && (
              <section className="flex flex-wrap gap-2">
                {prestador.emergencia24h && <Badge icon={Zap} label="Atende 24h" color="brand" />}
                {prestador.delivery && <Badge icon={Truck} label="Faz delivery" color="cyan" />}
                {prestador.agendamento_online && <Badge icon={ExternalLink} label="Agendamento online" color="cyan" />}
              </section>
            )}

            {/* Sobre */}
            {prestador.descricao && (
              <section className="rounded-2xl border border-warm-200 bg-white p-5 shadow-warm-card">
                <h2 className="text-xs font-bold uppercase tracking-wide text-fg-muted">Sobre</h2>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-fg">
                  {prestador.descricao}
                </p>
              </section>
            )}

            {/* Serviços */}
            {prestador.servicos && prestador.servicos.length > 0 && (
              <section className="rounded-2xl border border-warm-200 bg-white p-5 shadow-warm-card">
                <h2 className="text-xs font-bold uppercase tracking-wide text-fg-muted">Serviços</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {prestador.servicos.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center rounded-full border border-warm-200 bg-warm-50 px-3 py-1 text-xs font-medium text-fg"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Horários */}
            {prestador.horarios_disponiveis && typeof prestador.horarios_disponiveis === "object" && (
              <section className="rounded-2xl border border-warm-200 bg-white p-5 shadow-warm-card">
                <h2 className="text-xs font-bold uppercase tracking-wide text-fg-muted">
                  Horários de atendimento
                </h2>
                <ul className="mt-3 divide-y divide-warm-100">
                  {Object.entries(prestador.horarios_disponiveis as Record<string, string>).map(
                    ([dia, horas]) => (
                      <li key={dia} className="flex items-center justify-between py-2 text-sm">
                        <span className="font-medium text-fg">{DIA_LABEL[dia] ?? dia}</span>
                        <span className="text-fg-muted">{horas}</span>
                      </li>
                    )
                  )}
                </ul>
              </section>
            )}

            {/* Avaliações */}
            <section>
              <h2 className="mb-3 font-display text-xl font-bold text-fg">Avaliações</h2>
              <div className="mb-6 rounded-2xl border border-warm-200 bg-white p-5 shadow-warm-card">
                <AvaliacaoForm
                  prestadorId={prestador.id}
                  slug={slug}
                  isLoggedIn={!!user}
                  myReview={myReview}
                />
              </div>
              <AvaliacoesList reviews={reviews} />
            </section>

          </div>

          {/* ─── Sidebar (sticky) ─── */}
          <div className="space-y-4 lg:sticky lg:top-20">
            <section className="rounded-2xl border border-[#20B2AA]/40 bg-[#E1F5EE] p-5 shadow-warm-card">
              <h2 className="text-xs font-bold uppercase tracking-wide text-[#0F6E56]">
                Entre em contato
              </h2>

              <div className="mt-3 flex flex-wrap gap-2">
                {prestador.whatsapp && prestador.agendamento_online && (
                  <SchedulingModal
                    prestadorId={prestador.id}
                    phone={prestador.whatsapp}
                    prestadorNome={prestador.nome}
                    horarios={prestador.horarios_disponiveis as Record<string, unknown> | null}
                    dias={prestador.dias_atendimento as Record<string, unknown> | null}
                  />
                )}
                {prestador.whatsapp && !prestador.agendamento_online && (
                  <WhatsappButton
                    prestadorId={prestador.id}
                    phone={prestador.whatsapp}
                    prestadorNome={prestador.nome}
                  />
                )}
                {prestador.telefone && !prestador.whatsapp && (
                  <PhoneButton prestadorId={prestador.id} phone={prestador.telefone} />
                )}
                {prestador.telefone && prestador.whatsapp && (
                  <PhoneButton prestadorId={prestador.id} phone={prestador.telefone} />
                )}
              </div>

              <ul className="mt-4 space-y-2 text-sm text-fg">
                {prestador.endereco && (
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fg-muted" />
                    <span>{prestador.endereco}</span>
                  </li>
                )}
                {prestador.telefone && (
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-fg-muted">Telefone:</span>
                    <span>{formatPhone(prestador.telefone)}</span>
                  </li>
                )}
                {prestador.whatsapp && (
                  <li className="flex items-center gap-2">
                    <span className="text-xs text-fg-muted">WhatsApp:</span>
                    <span>{formatPhone(prestador.whatsapp)}</span>
                  </li>
                )}
                {prestador.email && (
                  <li className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-fg-muted" />
                    <a
                      href={`mailto:${prestador.email}`}
                      className="text-[#0F6E56] hover:text-[#0a5040] underline"
                    >
                      {prestador.email}
                    </a>
                  </li>
                )}
                {prestador.instagram && (
                  <li className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-fg-muted" />
                    <a
                      href={`https://instagram.com/${prestador.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F6E56] hover:text-[#0a5040] underline"
                    >
                      @{prestador.instagram}
                    </a>
                  </li>
                )}
                {prestador.site && (
                  <li className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-fg-muted" />
                    <a
                      href={prestador.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F6E56] hover:text-[#0a5040] underline"
                    >
                      {prestador.site.replace(/^https?:\/\//, "")}
                    </a>
                  </li>
                )}
              </ul>
            </section>
          </div>

        </div>
      </main>
    </div>
  );
}

function Badge({
  icon: Icon,
  label,
  color,
}: {
  icon: typeof Zap;
  label: string;
  color: "brand" | "cyan";
}) {
  const cls =
    color === "brand"
      ? "border-brand-500/40 bg-brand-500/10 text-brand-500"
      : "border-[#20B2AA]/40 bg-[#E1F5EE] text-[#0F6E56]";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${cls}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}
