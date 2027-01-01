"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, Pencil, Share2, FileText, RotateCcw } from "lucide-react";
import { resolveAction, reactivateAction } from "@/app/pets/[id]/resolveAction";
import type { PetPublic } from "@/types/pets";

interface Props {
  pet: PetPublic;
  variant?: 'card' | 'inline';
}

export function PetOwnerActions({ pet, variant = 'card' }: Props) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  const isActive = pet.status === "active";
  const isResolved = pet.status === "resolved";
  const isLost = pet.kind === "lost";

  async function handleShare() {
    const url = `${window.location.origin}/pets/${pet.id}`;
    if (navigator.share) {
      await navigator.share({ title: pet.name ?? "Pet", url }).catch(() => null);
    } else {
      await navigator.clipboard.writeText(url).catch(() => null);
    }
  }

  const wrapCls = variant === 'inline'
    ? 'flex flex-wrap gap-1.5'
    : 'flex flex-wrap gap-1.5 rounded-2xl border border-warm-200 bg-warm-50 px-2 py-2';

  if (isResolved) {
    return (
      <div className={variant === 'inline' ? 'flex gap-1.5' : 'flex gap-1.5 rounded-2xl border border-warm-200 bg-warm-50 px-2 py-2'}>
        <Link
          href={`/pets/${pet.id}`}
          className="flex-1 rounded-xl border border-warm-200 bg-warm-50 py-2 text-center text-xs font-semibold text-fg-muted transition hover:bg-warm-100"
        >
          Ver histórico
        </Link>
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => reactivateAction(pet.id))}
          className="flex items-center gap-1 rounded-xl border border-warm-200 bg-warm-50 px-3 py-2 text-xs font-semibold text-fg-muted transition hover:bg-warm-100 disabled:opacity-50"
        >
          {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : <RotateCcw className="h-3 w-3" />}
        </button>
      </div>
    );
  }

  if (!isActive) return null;

  return (
    <div className={wrapCls}>
      <button
        type="button"
        onClick={handleShare}
        className="flex items-center gap-1 rounded-xl border border-warm-200 bg-warm-50 px-2.5 py-1.5 text-xs font-semibold text-fg-muted transition hover:bg-warm-100"
      >
        <Share2 className="h-3 w-3" />
        Compartilhar
      </button>

      <Link
        href={`/pets/${pet.id}`}
        className="flex items-center gap-1 rounded-xl border border-warm-200 bg-warm-50 px-2.5 py-1.5 text-xs font-semibold text-fg-muted transition hover:bg-warm-100"
      >
        <FileText className="h-3 w-3" />
        Cartaz
      </Link>

      {isLost && !confirming && (
        <button
          type="button"
          onClick={() => setConfirming(true)}
          className="flex items-center gap-1 rounded-xl border border-green-200 bg-green-50 px-2.5 py-1.5 text-xs font-semibold text-green-700 transition hover:bg-green-100"
        >
          <CheckCircle2 className="h-3 w-3" />
          Encontrei!
        </button>
      )}

      {isLost && confirming && (
        <div className="flex items-center gap-1 rounded-xl border border-green-200 bg-green-50 px-2 py-1">
          <span className="text-xs text-green-700">Confirma?</span>
          <button
            type="button"
            disabled={isPending}
            onClick={() => startTransition(() => resolveAction(pet.id))}
            className="rounded-lg bg-green-600 px-2 py-0.5 text-xs font-bold text-white hover:bg-green-500 disabled:opacity-60"
          >
            {isPending ? <Loader2 className="h-3 w-3 animate-spin" /> : "Sim"}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="rounded-lg border border-green-200 px-2 py-0.5 text-xs text-green-700 hover:bg-green-100"
          >
            Não
          </button>
        </div>
      )}

      <Link
        href={`/pets/${pet.id}/editar`}
        className="flex items-center gap-1 rounded-xl border border-warm-200 bg-warm-50 px-2.5 py-1.5 text-xs font-semibold text-fg-muted transition hover:bg-warm-100"
      >
        <Pencil className="h-3 w-3" />
        Editar
      </Link>
    </div>
  );
}
