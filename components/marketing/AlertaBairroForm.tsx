"use client";

import { useActionState, useTransition, useRef } from "react";
import { cadastrarAlertaBairro, type AlertaBairroState } from "@/app/(marketing)/actions";

const CIDADES_BAIXADA = [
  "Santos",
  "Guarujá",
  "São Vicente",
  "Cubatão",
  "Bertioga",
  "Praia Grande",
  "Mongaguá",
  "Itanhaém",
  "Peruíbe",
];

const initialState: AlertaBairroState = { status: "idle" };

export function AlertaBairroForm() {
  const [state, formAction] = useActionState(cadastrarAlertaBairro, initialState);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  if (state.status === "success") {
    return (
      <div className="alert-form">
        <div
          style={{
            background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
            border: "1px solid #86efac",
            borderRadius: 14,
            padding: "20px 24px",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
          <p style={{ fontWeight: 700, fontSize: 15, color: "#166534" }}>
            Você está na lista de espera!
          </p>
          <p style={{ fontSize: 13, color: "#15803d", marginTop: 4 }}>
            Assim que o alerta por bairro estiver disponível na sua região, você será o primeiro a saber.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      className="alert-form"
      action={(formData) => {
        startTransition(() => {
          formAction(formData);
        });
      }}
    >
      <select name="cidade" defaultValue="" aria-label="Sua cidade" required disabled={isPending}>
        <option value="" disabled>
          Sua cidade
        </option>
        {CIDADES_BAIXADA.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        name="email"
        type="email"
        placeholder="Seu e-mail para receber os alertas"
        aria-label="Seu e-mail"
        required
        disabled={isPending}
        autoComplete="email"
      />

      {state.status === "error" && (
        <p style={{ color: "#dc2626", fontSize: 13, margin: 0 }}>{state.message}</p>
      )}

      <button type="submit" className="btn btn--neon" disabled={isPending}>
        {isPending ? "Salvando…" : "🔔 Ativar alertas do meu bairro"}
      </button>

      <small>
        Lista de espera gratuita. Sem spam, e você poderá cancelar quando quiser.
      </small>
    </form>
  );
}
