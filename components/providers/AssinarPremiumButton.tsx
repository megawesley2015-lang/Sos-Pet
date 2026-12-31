"use client";

import { useState } from "react";
import { Crown, Loader2 } from "lucide-react";

interface Props {
  prestadorId: string;
}

export function AssinarPremiumButton({ prestadorId }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch(`/api/prestadores/${prestadorId}/assinar`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success && data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        alert(data.error ?? "Erro ao iniciar pagamento. Tente novamente.");
      }
    } catch {
      alert("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-bold text-white shadow-warm-card transition-all hover:bg-brand-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Crown className="h-4 w-4" />
      )}
      {loading ? "Aguarde..." : "Assinar Plano Profissional — R$197/mês"}
    </button>
  );
}
