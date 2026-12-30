"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type PetResult = {
  id: string;
  name: string | null;
  species: string;
  kind: string;
  city: string | null;
  neighborhood: string | null;
};

const EMOJI: Record<string, string> = { dog: "🐕", cat: "🐈", bird: "🦜", other: "🐾" };

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<PetResult[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const term = `%${query.trim()}%`;
    const timer = setTimeout(async () => {
      const { data } = await supabase
        .from("pets_public")
        .select("id, name, species, kind, city, neighborhood")
        .or(`name.ilike.${term},breed.ilike.${term},city.ilike.${term},neighborhood.ilike.${term}`)
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(6);
      setResults((data as PetResult[]) ?? []);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, supabase]);

  return (
    <>
      <button
        type="button"
        className="palette-trigger"
        onClick={() => setOpen(true)}
        aria-label="Buscar pet"
      >
        🔍 Buscar pet por nome, raça ou bairro…
        <span className="kbd">
          <span>⌘</span>
          <span>K</span>
        </span>
      </button>

      {open && (
        <>
          <div
            className="search-backdrop"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar pet"
            className="search-modal"
          >
            <div className="search-input-wrap">
              <span aria-hidden="true">🔍</span>
              <input
                ref={inputRef}
                type="text"
                placeholder="Buscar pet por nome, raça ou bairro…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="search-clear"
                  aria-label="Limpar busca"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="search-results">
              {loading && <p className="search-empty">Buscando…</p>}

              {!loading && query && results.length === 0 && (
                <p className="search-empty">Nenhum pet encontrado para &ldquo;{query}&rdquo;</p>
              )}

              {!loading && results.map((r) => {
                const perdido = r.kind === "lost";
                return (
                  <button
                    key={r.id}
                    type="button"
                    className="search-result"
                    onClick={() => {
                      router.push(`/pets/${r.id}`);
                      setOpen(false);
                    }}
                  >
                    <span className="search-result-avatar">
                      {EMOJI[r.species] ?? "🐾"}
                    </span>
                    <span className="search-result-info">
                      <span className="search-result-name">{r.name ?? "Sem nome"}</span>
                      <span className="search-result-meta">
                        {[r.neighborhood, r.city].filter(Boolean).join(", ")}
                      </span>
                    </span>
                    <span className={`alert-badge ${perdido ? "alert-badge--lost" : "alert-badge--found"}`}>
                      {perdido ? "perdido" : "encontrado"}
                    </span>
                  </button>
                );
              })}

              {!loading && !query && (
                <p className="search-empty">Digite para buscar pets perdidos ou encontrados…</p>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
