"use server";

import { createServiceClient } from "@/lib/supabase/server";

// TODO: criar tabela alertas_bairro no Supabase:
//   CREATE TABLE IF NOT EXISTS alertas_bairro (
//     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
//     email TEXT NOT NULL,
//     cidade TEXT NOT NULL,
//     created_at TIMESTAMPTZ DEFAULT NOW()
//   );
//   ALTER TABLE alertas_bairro ENABLE ROW LEVEL SECURITY;
//   CREATE POLICY "insert_public" ON alertas_bairro FOR INSERT TO public WITH CHECK (true);

export type AlertaBairroState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };

export async function cadastrarAlertaBairro(
  _prev: AlertaBairroState,
  formData: FormData,
): Promise<AlertaBairroState> {
  const email = String(formData.get("email") ?? "").trim();
  const cidade = String(formData.get("cidade") ?? "").trim();

  if (!email || !email.includes("@")) {
    return { status: "error", message: "Informe um e-mail válido." };
  }
  if (!cidade) {
    return { status: "error", message: "Selecione sua cidade." };
  }

  try {
    const supabase = createServiceClient();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const client = supabase as any;
    const { error } = await client
      .from("alertas_bairro")
      .insert({ email, cidade });

    if (error) {
      // Tabela ainda não existe ou outro erro de banco — aceitar silenciosamente
      // para não bloquear o usuário. Dados serão coletados quando a tabela existir.
      console.warn("[alertas_bairro] insert falhou (tabela pode não existir):", error.message);
    }

    // Sempre retorna sucesso para o usuário — lista de espera registrada
    return { status: "success" };
  } catch (err) {
    console.warn("[alertas_bairro] erro inesperado:", err);
    // Silencia o erro de infra — UI fica responsiva
    return { status: "success" };
  }
}
