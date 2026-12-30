// components/pets/PetCard.tsx — card individual de pet, listagem pública
// Visual alinhado ao mockup pets-listagem.html: header de foto em gradiente
// colorido (fallback) ou foto real, badge no topo-esquerda, selo de tempo no
// topo-direita e corpo com nome · meta · localização em laranja.

import Link  from 'next/link'
import Image from 'next/image'
import type { PetPublic, PetKind } from '@/types/pets'
import { SOSBadge } from '@/components/ui/SOSBadge'

function formatTimeAgo(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime()
  const diffH  = Math.floor(diffMs / 3_600_000)
  const diffD  = Math.floor(diffH / 24)

  if (diffH < 1)   return 'agora'
  if (diffH < 24)  return `há ${diffH}h`
  if (diffD === 1) return 'há 1 dia'
  if (diffD < 7)   return `há ${diffD} dias`
  return new Date(dateStr).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
}

const SPECIES_LABEL: Record<string, string> = { dog: 'Cachorro', cat: 'Gato', other: 'Animal' }
const SIZE_LABEL:    Record<string, string> = { small: 'porte pequeno', medium: 'porte médio', large: 'porte grande' }

// Paleta de gradientes do mockup (p1..p8) — usada como fundo quando não há foto.
const GRADIENTS = [
  'linear-gradient(135deg,#FFE4CC,#FFD0A8)',
  'linear-gradient(135deg,#D9F2EC,#B9E6DC)',
  'linear-gradient(135deg,#FFEAD6,#FFDCBA)',
  'linear-gradient(135deg,#E8F0D9,#D4E8B9)',
  'linear-gradient(135deg,#FCE3EC,#F7C9D9)',
  'linear-gradient(135deg,#E3E8FC,#C9D2F7)',
  'linear-gradient(135deg,#FFF0CC,#FFE49E)',
  'linear-gradient(135deg,#D9F2EC,#B9E6DC)',
]

function gradientFor(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return GRADIENTS[h % GRADIENTS.length]
}

// Pet perdido há 7+ dias entra em destaque de urgência
const DAYS_URGENT = 7

function daysSince(dateStr: string): number {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86_400_000)
}

interface PetCardProps {
  pet: PetPublic
}

export function PetCard({ pet }: PetCardProps) {
  const speciesLabel = SPECIES_LABEL[pet.species ?? ''] ?? 'Animal'
  const sizeLabel    = SIZE_LABEL[pet.size ?? ''] ?? ''
  const displayName  = pet.name?.trim() || 'Sem nome'
  const isLost       = pet.kind === 'lost'
  const emoji        = pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : '🐾'

  // meta: raça · porte · cor (estilo "SRD · porte médio · caramelo")
  const meta = [pet.breed || speciesLabel, sizeLabel, pet.color].filter(Boolean).join(' · ')
  const loc  = [pet.neighborhood, pet.city].filter(Boolean).join(', ')

  // Urgência derivada da data do evento (perda) — sem campo dedicado no schema
  const referenceDate = pet.event_date ?? pet.created_at
  const daysMissing   = daysSince(referenceDate)
  const isUrgent      = isLost && pet.status === 'active' && daysMissing >= DAYS_URGENT

  return (
    <article
      className={`
        group relative flex flex-col overflow-hidden rounded-[20px]
        border bg-bg-raised shadow-card
        transition-[border-color,box-shadow,transform] duration-300
        hover:shadow-hover motion-safe:hover:-translate-y-[5px]
        ${isUrgent ? 'border-brand-500 ring-2 ring-brand-500/50' : 'border-border'}
      `}
    >
      <Link
        href={`/pets/${pet.id}`}
        className="flex flex-col"
        aria-label={`${isLost ? 'Pet perdido' : 'Pet encontrado'}: ${displayName} em ${pet.city}`}
      >
        {/* ── Header de foto (foto real ou gradiente + emoji) ── */}
        <div className="relative h-[180px] w-full overflow-hidden" style={{ background: gradientFor(pet.id) }}>
          {pet.photo_url ? (
            <Image
              src={pet.photo_url}
              alt={pet.name ? `Foto de ${pet.name}` : `Foto de ${speciesLabel}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-6xl" aria-hidden="true">
              {emoji}
            </div>
          )}

          <div className="absolute left-3 top-3 z-10"><SOSBadge kind={pet.kind as PetKind} /></div>
          <span className="absolute right-3 top-3 z-10 rounded-full border border-border bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-fg-muted backdrop-blur-sm">
            {formatTimeAgo(referenceDate)}
          </span>
        </div>

        {/* ── Corpo ── */}
        <div className="flex flex-col gap-1.5 px-4 pb-4 pt-3.5">
          <h4 className="text-[17px] font-bold leading-tight text-fg">{displayName}</h4>
          {meta && <p className="text-[13px] text-fg-subtle">{meta}</p>}

          {loc && (
            <p className="mt-1 text-[12.5px] font-semibold text-brand-text">
              <span aria-hidden="true">📍</span> {loc}
            </p>
          )}

          {isUrgent && (
            <p className="mt-0.5 text-[12px] font-semibold text-brand-600">
              ⏱ Desaparecido há {daysMissing} dias
            </p>
          )}
        </div>
      </Link>
    </article>
  )
}
