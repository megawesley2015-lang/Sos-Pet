'use client'

import { useState, useTransition } from 'react'
import { useSearchFilters } from '@/hooks/useSearchFilters'

const KIND_CHIPS = [
  { value: '',      label: 'Todos' },
  { value: 'lost',  label: 'Perdidos' },
  { value: 'found', label: 'Encontrados' },
]
const SPECIES_CHIPS = [
  { value: 'dog',   label: '🐶 Cães' },
  { value: 'cat',   label: '🐱 Gatos' },
  { value: 'other', label: '🐾 Outros' },
]
const SIZE_OPTIONS = [
  { value: '',       label: 'Qualquer porte' },
  { value: 'small',  label: 'Pequeno' },
  { value: 'medium', label: 'Médio' },
  { value: 'large',  label: 'Grande' },
]
const RADIUS_OPTIONS = [
  { value: 1,  label: '1 km' },
  { value: 2,  label: '2 km' },
  { value: 5,  label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 20, label: '20 km' },
]

// ── Estilos base (pílula, alinhados ao mockup) ──
const chipBase = 'rounded-full border px-4 py-2 text-[13px] font-semibold cursor-pointer transition-all duration-150'
const chipIdle = 'border-border bg-bg text-fg-muted hover:border-brand-400 hover:text-brand-text'

const fieldCls = `
  rounded-full border border-border bg-bg
  text-fg-muted px-4 py-2 text-sm cursor-pointer
  hover:border-border-strong
  focus:border-brand-500/60 focus:outline-none focus:ring-2 focus:ring-brand-500/20
  transition-all duration-200
`.trim()

const inputCls = `${fieldCls} min-w-[130px] cursor-text`

export function FilterBar() {
  const { filters, setFilter, clearFilters, activeFilterCount, requestLocation } = useSearchFilters()
  const [geoError, setGeoError] = useState<string | null>(null)
  const [, startTransition]     = useTransition()

  const proximityActive = filters.lat !== undefined && filters.lng !== undefined

  function handleSetFilter(key: Parameters<typeof setFilter>[0], value: string | number | undefined) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    startTransition(() => setFilter(key, value as any))
  }

  function handleClear() {
    setGeoError(null)
    startTransition(() => clearFilters())
  }

  function toggleProximity() {
    if (proximityActive) {
      startTransition(() => {
        setFilter('lat',      undefined)
        setFilter('lng',      undefined)
        setFilter('radiusKm', undefined)
      })
      setGeoError(null)
    } else {
      requestLocation((msg) => setGeoError(msg))
    }
  }

  return (
    <div
      className="mb-8 rounded-2xl border border-border bg-bg-raised p-4 shadow-card sm:p-5"
      aria-label="Filtros de pesquisa"
    >
      {/* ── Chips: tipo + espécie ── */}
      <div className="flex flex-wrap items-center gap-2">
        {KIND_CHIPS.map((o) => {
          const active = (filters.kind ?? '') === o.value
          const activeCls =
            o.value === 'found'
              ? 'border-accent bg-accent text-white'
              : 'border-brand-500 bg-brand-500 text-white'
          return (
            <button
              key={o.value || 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => handleSetFilter('kind', o.value || undefined)}
              className={`${chipBase} ${active ? activeCls : chipIdle}`}
            >
              {o.label}
            </button>
          )
        })}

        <span className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden="true" />

        {SPECIES_CHIPS.map((o) => {
          const active = filters.species === o.value
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => handleSetFilter('species', active ? undefined : o.value)}
              className={`${chipBase} ${active ? 'border-brand-500 bg-brand-500 text-white' : chipIdle}`}
            >
              {o.label}
            </button>
          )
        })}
      </div>

      {/* ── Campos: cidade, cor, bairro, porte, proximidade ── */}
      <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-border/70 pt-3">
        <input
          key={`city-${activeFilterCount === 0 ? 'clear' : 'set'}`}
          type="text"
          defaultValue={filters.city ?? ''}
          placeholder="Cidade…"
          aria-label="Filtrar por cidade"
          onBlur={(e)    => handleSetFilter('city', e.target.value.trim() || undefined)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSetFilter('city', (e.target as HTMLInputElement).value.trim() || undefined) }}
          className={inputCls}
        />

        <input
          key={`neighborhood-${activeFilterCount === 0 ? 'clear' : 'set'}`}
          type="text"
          defaultValue={filters.neighborhood ?? ''}
          placeholder="Bairro…"
          aria-label="Filtrar por bairro"
          onBlur={(e)    => handleSetFilter('neighborhood', e.target.value.trim() || undefined)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSetFilter('neighborhood', (e.target as HTMLInputElement).value.trim() || undefined) }}
          className={inputCls}
        />

        <input
          key={`color-${activeFilterCount === 0 ? 'clear' : 'set'}`}
          type="text"
          defaultValue={filters.color ?? ''}
          placeholder="Cor (ex: caramelo)…"
          aria-label="Filtrar por cor"
          onBlur={(e)    => handleSetFilter('color', e.target.value.trim() || undefined)}
          onKeyDown={(e) => { if (e.key === 'Enter') handleSetFilter('color', (e.target as HTMLInputElement).value.trim() || undefined) }}
          className={inputCls}
        />

        <select
          value={filters.size ?? ''}
          onChange={(e) => handleSetFilter('size', e.target.value || undefined)}
          aria-label="Filtrar por porte"
          className={fieldCls}
        >
          {SIZE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>

        <label className="flex cursor-pointer select-none items-center gap-2 text-sm text-fg-muted">
          <input
            type="checkbox"
            checked={proximityActive}
            onChange={toggleProximity}
            className="h-4 w-4 accent-brand-500"
          />
          Por proximidade
        </label>

        {proximityActive && (
          <select
            value={filters.radiusKm ?? 5}
            onChange={(e) => handleSetFilter('radiusKm', Number(e.target.value))}
            aria-label="Raio de busca"
            className={fieldCls}
          >
            {RADIUS_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="ml-auto text-xs font-medium text-fg-subtle transition-colors hover:text-brand-text"
          >
            Limpar todos ({activeFilterCount})
          </button>
        )}
      </div>

      {geoError && (
        <p role="alert" className="mt-2 text-xs text-red-500">{geoError}</p>
      )}
    </div>
  )
}
