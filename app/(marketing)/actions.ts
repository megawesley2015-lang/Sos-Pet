"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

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

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("alertas_bairro" as never)
    .insert({ email, cidade } as never);

  if (error) {
    return { status: "error", message: "Erro ao salvar. Tente novamente." };
  }

  return { status: "success" };
}
