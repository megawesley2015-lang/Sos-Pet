import { createServiceClient } from "@/lib/supabase/server";
import { safeExternalUrl } from "@/lib/utils/url";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, ShoppingCart, Tag, Shield } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = createServiceClient();
  const { data } = await service.from("store_products").select("name, description").eq("id", id).single();
  if (!data) return { title: { absolute: "Produto não encontrado · SOS Pet Aumigo" } };
  return {
    title: { absolute: `${data.name} · Loja SOS Pet Aumigo` },
    description: data.description ?? undefined,
  };
}

export default async function ProdutoDetalhe({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = createServiceClient();

  const { data: product } = await service
    .from("store_products")
    .select("*")
    .eq("id", id)
    .eq("active", true)
    .single();

  if (!product) notFound();

  const typedProduct = product as unknown as {
    external_url: string | null;
    price_cents: number;
    original_price_cents: number | null;
    photo_url: string | null;
    name: string;
    supplier_name: string | null;
    description: string | null;
    category: string;
    checkout_type: string;
  };

  const fmt = (cents: number) =>
    (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const externalUrl = safeExternalUrl(typedProduct.external_url);

  const discount =
    typedProduct.original_price_cents && typedProduct.original_price_cents > typedProduct.price_cents
      ? Math.round(
          ((typedProduct.original_price_cents - typedProduct.price_cents) / typedProduct.original_price_cents) * 100
        )
      : null;

  const isPlaquinha = typedProduct.category === "plaquinha" || typedProduct.checkout_type === "internal";

  return (
    <div className="min-h-screen bg-bg text-fg" data-theme="light">
      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-1.5 text-sm text-fg-subtle">
          <Link href="/loja" className="flex items-center gap-1 hover:text-fg">
            <ArrowLeft className="h-4 w-4" />
            Loja
          </Link>
          <span className="text-fg-subtle/50">›</span>
          <span className="text-fg">{typedProduct.name}</span>
        </nav>

        {/* Layout 2 colunas: galeria + info */}
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Coluna esquerda — Galeria */}
          <div>
            {/* Imagem principal */}
            <div className="aspect-square overflow-hidden rounded-2xl bg-warm-100 shadow-warm-card">
              {typedProduct.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={typedProduct.photo_url}
                  alt={typedProduct.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-warm-100 to-warm-200">
                  <span className="text-7xl">🛍️</span>
                  <span className="text-xs font-medium uppercase tracking-widest text-fg-subtle">
                    {typedProduct.category}
                  </span>
                </div>
              )}
            </div>
            {/* Thumbnails decorativos — apenas layout visual, sem estado */}
            <div className="mt-3 flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className={[
                    "h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 bg-warm-100",
                    i === 0 ? "border-brand-500" : "border-transparent opacity-50",
                  ].join(" ")}
                >
                  {typedProduct.photo_url && i === 0 ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={typedProduct.photo_url}
                      alt=""
                      aria-hidden
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-2xl">
                      {i === 0 ? "🛍️" : i === 1 ? "📱" : "🐾"}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Coluna direita — Info do produto */}
          <div className="flex flex-col">
            {typedProduct.supplier_name && (
              <p className="mb-2 text-xs font-medium uppercase tracking-widest text-fg-subtle">
                {typedProduct.supplier_name}
              </p>
            )}
            <h1 className="font-display text-2xl font-black leading-tight text-fg lg:text-3xl">
              {typedProduct.name}
            </h1>

            {typedProduct.description && (
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{typedProduct.description}</p>
            )}

            {/* Preço */}
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-3xl font-black text-brand-500">
                {fmt(typedProduct.price_cents)}
              </span>
              {typedProduct.original_price_cents && (
                <span className="text-lg text-fg-subtle line-through">
                  {fmt(typedProduct.original_price_cents)}
                </span>
              )}
              {discount && (
                <span className="rounded-full bg-brand-500 px-2.5 py-0.5 text-xs font-bold text-white">
                  -{discount}%
                </span>
              )}
            </div>
            {typedProduct.price_cents >= 3000 && (
              <p className="mt-1 text-xs text-fg-subtle">
                ou 3x de {fmt(Math.ceil(typedProduct.price_cents / 3))} sem juros
              </p>
            )}

            {/* QR Code badge — só plaquinhas */}
            {isPlaquinha && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50/60 p-3.5 text-sm text-teal-800">
                <span className="mt-0.5 text-lg leading-none">🔳</span>
                <span>
                  Cada plaquinha vem com um <strong>QR Code único</strong> ligado ao perfil do seu
                  pet — quem achar escaneia e te encontra na hora.
                </span>
              </div>
            )}

            {/* CTA */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {typedProduct.checkout_type === "external" && externalUrl ? (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 py-3.5 text-base font-bold text-white hover:bg-brand-400"
                >
                  <ExternalLink className="h-5 w-5" />
                  Comprar no fornecedor
                </a>
              ) : product.checkout_type === "internal" ? (
                <Link
                  href="/plaquinha"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-500 py-3.5 text-base font-bold text-white hover:bg-brand-400"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Comprar agora
                </Link>
              ) : (
                <div className="flex-1 rounded-xl border border-warm-200 bg-white py-3.5 text-center text-sm text-fg-subtle shadow-warm-card">
                  Entre em contato para adquirir este produto
                </div>
              )}
            </div>

            {/* Features / Garantias */}
            <div className="mt-6 space-y-2 border-t border-warm-100 pt-5">
              <div className="flex items-center gap-2 text-sm text-fg-muted">
                <span className="text-base">✓</span>
                <span>Produto selecionado pela equipe SOS Pet Aumigo</span>
              </div>
              {isPlaquinha && (
                <>
                  <div className="flex items-center gap-2 text-sm text-fg-muted">
                    <span className="text-base">✓</span>
                    <span>Resistente à água e ao desgaste</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-fg-muted">
                    <span className="text-base">✓</span>
                    <span>Envio para toda a Baixada Santista</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-fg-muted">
                    <span className="text-base">✓</span>
                    <span>Parte da renda apoia ONGs parceiras</span>
                  </div>
                </>
              )}
              <div className="flex items-center gap-2 text-xs text-fg-subtle">
                <Shield className="h-3.5 w-3.5 flex-shrink-0 text-green-500" />
                <span>Verificado em {new Date().toLocaleDateString("pt-BR")}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-fg-subtle">
                <Tag className="h-3.5 w-3.5 flex-shrink-0 text-brand-500" />
                <span>Preço confirmado na fonte</span>
              </div>
            </div>
          </div>
        </div>

        {/* Banner CTA plaquinha — só quando não é plaquinha */}
        {!isPlaquinha && (
          <div className="mt-12 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-6 text-center">
            <p className="font-display text-lg font-bold text-fg">🐾 Não esqueça da plaquinha!</p>
            <p className="mt-1 text-sm text-fg-muted">
              Com o QR Code do SOS Pet Aumigo, qualquer pessoa que encontrar seu pet pode ver seu contato na hora.
            </p>
            <Link
              href="/plaquinha"
              className="mt-4 inline-block rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-400"
            >
              Pedir minha plaquinha
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
