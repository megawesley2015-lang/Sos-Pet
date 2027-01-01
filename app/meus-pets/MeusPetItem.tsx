'use client'

import Image from 'next/image'
import Link from 'next/link'
import { PetOwnerActions } from './PetOwnerActions'
import type { PetRow } from '@/lib/types/database'

const SPECIES_LABEL: Record<string, string> = { dog: 'Cachorro', cat: 'Gato', other: 'Animal' }
const SIZE_LABEL: Record<string, string> = { small: 'porte pequeno', medium: 'porte médio', large: 'porte grande' }

const GRADIENTS = [
  'linear-gradient(135deg,#FFE4CC,#FFD0A8)',
  'linear-gradient(135deg,#D9F2EC,#B9E6DC)',
  'linear-gradient(135deg,#FFEAD6,#FFDCBA)',
  'linear-gradient(135deg,#E8F0D9,#D4E8B9)',
  'linear-gradient(135deg,#FCE3EC,#F7C9D9)',
  'linear-gradient(135deg,#E3E8FC,#C9D2F7)',
  'linear-gradient(135deg,#FFF0CC,#FFE49E)',
]

function gradientFor(id: string): string {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0
  return GRADIENTS[h % GRADIENTS.length]
}

export function MeusPetItem({ pet }: { pet: PetRow }) {
  const emoji = pet.species === 'dog' ? '🐕' : pet.species === 'cat' ? '🐈' : '🐾'
  const speciesLabel = SPECIES_LABEL[pet.species ?? ''] ?? 'Animal'
  const sizeLabel = SIZE_LABEL[pet.size ?? ''] ?? ''
  const meta = [pet.breed || speciesLabel, pet.color, sizeLabel].filter(Boolean).join(' · ')
  const loc  = [pet.neighborhood, pet.city].filter(Boolean).join(', ')
  const isLost     = pet.kind === 'lost'
  const isActive   = pet.status === 'active'
  const isResolved = pet.status === 'resolved'

  return (
    <li className="flex flex-wrap items-center gap-4 rounded-2xl border border-warm-200 bg-white p-4 shadow-warm-card transition-[box-shadow] hover:shadow-warm-hover">
      {/* Avatar */}
      <Link
        href={`/pets/${pet.id}`}
        aria-label={`Ver ${pet.name ?? 'pet'}`}
        className="relative h-[84px] w-[84px] shrink-0 overflow-hidden rounded-2xl"
        style={{ background: gradientFor(pet.id) }}
      >
        {pet.photo_url ? (
          <Image
            src={pet.photo_url}
            alt={pet.name ?? 'Foto do pet'}
            fill
            sizes="84px"
            className="object-cover"
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl" aria-hidden="true">
            {emoji}
          </span>
        )}
      </Link>

      {/* Info */}
      <div className="min-w-[160px] flex-1">
        <Link href={`/pets/${pet.id}`} className="block hover:underline">
          <h3 className="font-display text-lg font-bold text-fg">
            {pet.name?.trim() || 'Sem nome'}
          </h3>
          {meta && <p className="mt-0.5 text-xs text-fg-subtle">{meta}</p>}
          {loc  && <p className="mt-1 text-xs font-semibold text-brand-text">📍 {loc}</p>}
        </Link>
        <div className="mt-2">
          {isResolved && (
            <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-bold text-accent">
              Em casa 🎉 · reencontrado
            </span>
          )}
          {isActive && (
            <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-bold ${
              isLost
                ? 'border-brand-500/30 bg-brand-500/10 text-brand-700'
                : 'border-warm-300 bg-warm-100 text-fg-muted'
            }`}>
              {isLost ? 'Anúncio ativo' : 'Cadastro ativo'}
            </span>
          )}
        </div>
      </div>

      {/* Ações inline */}
      <PetOwnerActions pet={pet as never} variant="inline" />
    </li>
  )
}
