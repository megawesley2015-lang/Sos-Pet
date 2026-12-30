import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Crown,
  ExternalLink,
  Eye,
  MessageCircle,
  Pencil,
  Phone,
  TrendingUp,
} from "lucide-react";
import type { PrestadorRow, PrestadorStatsRow } from "@/lib/types/database";
import { CATEGORIA_LABEL } from "@/lib/services/providers";
import { AssinarPremiumButton } from "@/components/providers/AssinarPremiumButton";

interface Props {
  prestador: PrestadorRow;
  stats: PrestadorStatsRow | null;
}

/**
 * Card grande do dashboard — mostra o prestador + métricas + ações.
 */
export function PrestadorDashboardCard({ prestador, stats }: Props) {
  const v = stats?.visualizacoes ?? 0;
  const w = stats?.cliques_whatsapp ?? 0;
  const t = stats?.cliques_telefone ?? 0;
  const isPremium = prestador.plan === "premium";
  const convRate = v > 0 ? Math.round(((w + t) / v) * 100) : null;

  return (
    <article className="overflow-hidden rounded-2xl border border-warm-200 bg-white shadow-warm-card">
      <div className="flex flex-wrap items-center gap-4 border-b border-warm-200 p-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-warm-200 bg-warm-100">
          {prestador.logo_url ? (
            <Image
              src={prestador.logo_url}
              alt=""
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <Building2 className="h-7 w-7 text-brand-500/50" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate font-display text-base font-bold text-fg">
              {prestador.nome}
            </h2>
            {isPremium && (
              <span className="flex items-center gap-1 rounded-full border border-brand-500/30 bg-brand-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-500">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            )}
            {prestador.status !== "ativo" && (
              <span className="rounded border border-warm-200 bg-warm-100 px-1.5 py-0.5 text-[10px] uppercase text-fg-muted">
                {prestador.status}
              </span>
            )}
          </div>
          <p className="text-[11px] uppercase tracking-wide text-[#0F6E56]">
            {CATEGORIA_LABEL[prestador.categoria as import("@/lib/types/database").PrestadorCategoria]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/prestadores/${prestador.slug}`}
            className="inline-flex items-center gap-1 rounded-lg border border-[#20B2AA]/40 bg-[#E1F5EE] px-3 py-1.5 text-xs font-bold text-[#0F6E56] hover:bg-[#d3efe7]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Ver público
          </Link>
          <Link
            href={`/prestadores/${prestador.slug}/editar`}
            className="inline-flex items-center gap-1 rounded-lg border border-warm-200 bg-warm-50 px-3 py-1.5 text-xs font-bold text-fg hover:bg-warm-100"
          >
            <Pencil className="h-3.5 w-3.5" />
            Editar
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
        <Metric icon={Eye} label="Visualizações" value={v} color="cyan" />
        <Metric icon={MessageCircle} label="WhatsApp" value={w} color="brand" />
        <Metric icon={Phone} label="Telefone" value={t} color="cyan" />
        <Metric
          icon={TrendingUp}
          label="Conversão"
          value={convRate !== null ? `${convRate}%` : "—"}
          subValue={convRate !== null ? "contatos / visitas" : "sem visitas ainda"}
          color="brand"
        />
      </div>

      {/* CTA upgrade ou status premium */}
      {isPremium ? (
        <div className="flex items-center gap-2 border-t border-warm-200 px-4 py-3">
          <Crown className="h-4 w-4 text-brand-500" />
          <p className="text-xs text-brand-600 font-medium">
            Perfil Premium ativo — aparece em destaque para tutores na Baixada Santista.
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-warm-200 px-4 py-3">
          <p className="text-xs text-fg-muted">
            Destaque seu perfil e apareça primeiro para tutores que buscam prestadores.
          </p>
          <AssinarPremiumButton prestadorId={prestador.id} />
        </div>
      )}
    </article>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  subValue,
  color,
}: {
  icon: typeof Eye;
  label: string;
  value: number | string;
  subValue?: string;
  color: "brand" | "cyan";
}) {
  const ring =
    color === "brand"
      ? "border-brand-500/30 bg-brand-500/5 text-brand-600"
      : "border-[#20B2AA]/40 bg-[#E1F5EE] text-[#0F6E56]";
  return (
    <div className={`rounded-xl border ${ring} p-3`}>
      <div className="flex items-center justify-between">
        <Icon className="h-4 w-4 opacity-70" />
        <p className="font-display text-xl font-bold text-fg">
          {typeof value === "number" ? value.toLocaleString("pt-BR") : value}
        </p>
      </div>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-fg-subtle">
        {label}
      </p>
      {subValue && (
        <p className="mt-0.5 text-[10px] text-fg-muted">{subValue}</p>
      )}
    </div>
  );
}
