import Link from "next/link";
import { Flag, ArrowRight } from "lucide-react";
import { EmergencySafetyBanner } from "@/components/store/EmergencySafetyBanner";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Segurança e confiança",
  description:
    "Como o SOS Pet Aumigo protege você: contato oculto na listagem, verificação anti-spam, prestadores verificados e um guia pra não cair em golpes de recompensa.",
  alternates: { canonical: "/seguranca" },
  openGraph: {
    title: "Sua segurança vem primeiro · SOS Pet Aumigo",
    description:
      "Perder um pet já é difícil. A gente cuida pra que ninguém se aproveite da sua dor.",
    url: "/seguranca",
    type: "website",
  },
};

const PROTECOES = [
  {
    icon: "🔒",
    titulo: "Seu contato fica protegido",
    desc: "Telefone e WhatsApp nunca aparecem na listagem — só na página do pet, pra quem realmente clica pra ajudar. Nada de contato exposto pra robô coletar.",
  },
  {
    icon: "🛡️",
    titulo: "Verificação anti-spam",
    desc: "Todo cadastro passa por uma checagem automática anti-bot. Menos perfil falso, menos golpista, mais gente de verdade ajudando.",
  },
  {
    icon: "✅",
    titulo: "Prestadores verificados",
    desc: "Clínicas e pet shops parceiros recebem selo de verificado. Você sabe com quem está falando.",
  },
  {
    icon: "🙅",
    titulo: "Você no controle",
    desc: "Edite, pause ou remova seu anúncio a qualquer momento, num clique. Sem precisar ligar, sem retenção, sem letra miúda.",
  },
];

const GOLPES = [
  {
    ok: false,
    texto: (
      <>
        <strong className="text-fg">Nunca pague nada antecipado.</strong> Quem
        realmente achou seu pet não exige pagamento pra devolver.
      </>
    ),
  },
  {
    ok: false,
    texto: (
      <>
        Desconfie de quem{" "}
        <strong className="text-fg">pede PIX, recarga ou dados do cartão</strong>{" "}
        pra "liberar" o animal.
      </>
    ),
  },
  {
    ok: false,
    texto: (
      <>
        Cuidado com quem{" "}
        <strong className="text-fg">se recusa a mandar foto ou vídeo</strong> do
        pet na hora.
      </>
    ),
  },
  {
    ok: true,
    texto: (
      <>
        Combine o encontro em{" "}
        <strong className="text-fg">local público e movimentado</strong>, e leve
        alguém com você.
      </>
    ),
  },
  {
    ok: true,
    texto: (
      <>
        Lembre: o <strong className="text-fg">SOS Pet nunca cobra</strong> nada
        de tutor. Se pedirem pagamento "em nome do site", é golpe.
      </>
    ),
  },
];

export default function SegurancaPage() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="pt-16 pb-8 text-center sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#20B2AA]/40 bg-[#E1F5EE] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0F6E56]">
          🔒 Segurança e confiança
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(32px,4.5vw,50px)] font-extrabold leading-[1.08] tracking-tight text-fg">
          Sua segurança
          <br />
          <span className="text-brand-500">vem primeiro.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[560px] text-lg text-fg-muted">
          Perder um pet já é difícil. A gente cuida pra que ninguém se aproveite
          da sua dor.
        </p>
      </section>

      {/* Como protegemos */}
      <section className="py-8">
        <h2 className="text-center font-display text-2xl font-bold text-fg">
          Como protegemos você
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {PROTECOES.map((p) => (
            <div
              key={p.titulo}
              className="rounded-2xl border border-warm-200 bg-white p-6 shadow-warm-card transition-[transform,box-shadow] duration-300 hover:shadow-warm-hover motion-safe:hover:-translate-y-1"
            >
              <div className="grid h-12 w-12 place-items-center rounded-[14px] border border-[#20B2AA]/30 bg-[#E1F5EE] text-2xl">
                {p.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-fg">
                {p.titulo}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Prevenção — componente real */}
      <section className="py-6">
        <div className="mx-auto max-w-3xl">
          <EmergencySafetyBanner context="lost-pet" />
        </div>
      </section>

      {/* Golpes de recompensa */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-danger/30 bg-danger/5 p-8 shadow-warm-card">
          <h2 className="flex items-center gap-2.5 font-display text-2xl font-bold text-danger">
            ⚠️ Cuidado com golpes de recompensa
          </h2>
          <p className="mt-2 text-sm text-fg-muted">
            O golpe mais comum: alguém diz que "achou" seu pet e pede dinheiro
            antes de devolver. Fique atento a estes sinais:
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {GOLPES.map((g, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-fg">
                <span
                  className={`shrink-0 font-extrabold ${
                    g.ok ? "text-[#0F6E56]" : "text-danger"
                  }`}
                  aria-hidden="true"
                >
                  {g.ok ? "✓" : "✕"}
                </span>
                <span>{g.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Denúncia — orienta ao anúncio específico (sem botão genérico) */}
      <section className="py-6">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-5 rounded-2xl border border-warm-200 bg-white p-7 shadow-warm-card">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] border border-danger/30 bg-danger/10 text-danger">
            <Flag className="h-6 w-6" />
          </div>
          <div className="min-w-[220px] flex-1">
            <h3 className="font-display text-lg font-bold text-fg">
              Viu algo suspeito?
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">
              Anúncio falso, pedido de dinheiro ou comportamento estranho —
              denuncie direto no anúncio do pet: abra a página do animal e use o
              botão de denúncia. A gente analisa e remove rápido.
            </p>
          </div>
          <Link
            href="/achados-e-perdidos"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-400"
          >
            Ver anúncios
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="rounded-3xl border border-warm-200 bg-gradient-to-br from-warm-200 to-white p-10 text-center shadow-warm-card">
          <h2 className="font-display text-[clamp(22px,3vw,28px)] font-black text-fg">
            Pode confiar na rede 💚
          </h2>
          <p className="mt-2.5 text-fg-muted">
            Gratuito, transparente e do lado de quem está procurando o pet.
          </p>
          <Link
            href="/quem-somos"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-warm-card transition-colors hover:bg-brand-400"
          >
            Conheça quem somos
          </Link>
        </div>
      </section>
    </main>
  );
}
