import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getUserSafe } from "@/lib/auth/safe";
import { getProviderForOwner } from "@/lib/services/providers";

const PREMIUM_PRICE = 197.0;
const PREMIUM_TITLE = "SOS Pet Aumigo — Plano Profissional Mensal";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const user = await getUserSafe(supabase);
  if (!user) {
    return NextResponse.json(
      { success: false, error: "Não autenticado" },
      { status: 401 }
    );
  }

  const prestador = await getProviderForOwner(id, user.id);
  if (!prestador) {
    return NextResponse.json(
      { success: false, error: "Prestador não encontrado" },
      { status: 404 }
    );
  }

  if (prestador.plan === "premium") {
    return NextResponse.json(
      { success: false, error: "Perfil já é Premium" },
      { status: 409 }
    );
  }

  const mpToken = process.env.MP_ACCESS_TOKEN;
  if (!mpToken) {
    return NextResponse.json(
      { success: false, error: "Pagamento temporariamente indisponível" },
      { status: 503 }
    );
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://aumigo.com.br";

  const res = await fetch(
    "https://api.mercadopago.com/checkout/preferences",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${mpToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        items: [
          {
            title: PREMIUM_TITLE,
            quantity: 1,
            currency_id: "BRL",
            unit_price: PREMIUM_PRICE,
          },
        ],
        back_urls: {
          success: `${siteUrl}/dashboard-prestador?premium=sucesso`,
          failure: `${siteUrl}/dashboard-prestador?premium=falhou`,
          pending: `${siteUrl}/dashboard-prestador?premium=pendente`,
        },
        auto_return: "approved",
        notification_url: `${siteUrl}/api/webhooks/mercadopago`,
        metadata: {
          prestador_id: id,
          user_id: user.id,
          tipo: "profissional_mensal",
        },
      }),
    }
  ).catch(() => null);

  if (!res?.ok) {
    return NextResponse.json(
      { success: false, error: "Erro ao gerar link de pagamento" },
      { status: 502 }
    );
  }

  const data = await res.json();
  return NextResponse.json({
    success: true,
    checkout_url: data.init_point as string,
  });
}
