"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Search } from "lucide-react";
import { FilterChip } from "@/components/ui/FilterChip";
import { BAIXADA_SANTISTA } from "@/lib/utils/cities";

/**
 * Barra-card única de filtros (alinhada ao mockup pets-listagem.html).
 * Atualiza a URL (searchParams) — padrão "URL as state", compartilhável
 * e compatível com o botão voltar. O Server Component da listagem lê os
 * params e filtra no Supabase.
 *
 * Filtros:
 *  - q:       busca por nome
 *  - kind:    lost | found        (chips Perdidos / Encontrados)
 *  - species: dog | cat           (chips 🐶 Cães / 🐱 Gatos)
 *  - city:    cidades da Baixada Santista (select)
 */

const SEARCH_DEBOUNCE_MS = 350;

export function PetFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const currentKind = params.get("kind") ?? "all";
  const currentSpecies = params.get("species") ?? "all";
  const currentCity = params.get("city") ?? "all";

  const [search, setSearch] = useState(params.get("q") ?? "");

  // Aplica vários filtros de uma vez, preservando os demais.
  const applyFilters = (changes: Record<string, string>) => {
    const sp = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === "all" || value === "") {
        sp.delete(key);
      } else {
        sp.set(key, value);
      }
    }
    startTransition(() => {
      router.push(`${pathname}?${sp.toString()}`, { scroll: false });
    });
  };

  // Busca com debounce — só dispara navegação quando o termo muda de fato.
  useEffect(() => {
    const current = params.get("q") ?? "";
    if (search === current) return;
    const handler = setTimeout(() => applyFilters({ q: search }), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const isAll = currentKind === "all" && currentSpecies === "all";

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-[20px] border border-border bg-bg-raised p-4 shadow-card">
      {/* Busca */}
      <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full border border-border bg-warm-200 px-4 py-2.5 text-fg-subtle">
        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nome, raça ou bairro…"
          aria-label="Buscar pets"
          className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
        />
      </label>

      {/* Chips de tipo + espécie */}
      <div className="flex flex-wrap gap-2">
        <FilterChip
          label="Todos"
          active={isAll}
          onClick={() => applyFilters({ kind: "all", species: "all" })}
        />
        <FilterChip
          label="Perdidos"
          active={currentKind === "lost"}
          variant="brand"
          onClick={() => applyFilters({ kind: currentKind === "lost" ? "all" : "lost" })}
        />
        <FilterChip
          label="Encontrados"
          active={currentKind === "found"}
          variant="cyan"
          onClick={() => applyFilters({ kind: currentKind === "found" ? "all" : "found" })}
        />
        <FilterChip
          label="🐶 Cães"
          active={currentSpecies === "dog"}
          onClick={() => applyFilters({ species: currentSpecies === "dog" ? "all" : "dog" })}
        />
        <FilterChip
          label="🐱 Gatos"
          active={currentSpecies === "cat"}
          onClick={() => applyFilters({ species: currentSpecies === "cat" ? "all" : "cat" })}
        />
      </div>

      {/* Cidade */}
      <select
        value={currentCity}
        onChange={(e) => applyFilters({ city: e.target.value })}
        aria-label="Filtrar por cidade"
        className="cursor-pointer rounded-full border border-border bg-bg-raised px-3.5 py-2 text-[13px] font-semibold text-fg-muted outline-none transition-colors hover:border-brand-400"
      >
        <option value="all">Cidade: todas</option>
        {BAIXADA_SANTISTA.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      {/* Ordenação */}
      <select
        aria-label="Ordenar"
        defaultValue="recent"
        className="cursor-pointer rounded-full border border-border bg-bg-raised px-3.5 py-2 text-[13px] font-semibold text-fg-muted outline-none transition-colors hover:border-brand-400"
      >
        <option value="recent">Mais recentes</option>
      </select>
    </div>
  );
}
