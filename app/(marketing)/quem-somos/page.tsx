import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "O SOS Pet Aumigo é uma rede comunitária e gratuita da Baixada Santista para reencontrar pets perdidos — sustentada por prestadores parceiros e apoiadores, nunca pelo bolso de quem está em pânico.",
  alternates: { canonical: "/quem-somos" },
  openGraph: {
    title: "Quem somos · SOS Pet Aumigo",
    description:
      "Uma rede de gente, não um anúncio pago. Gratuito pra quem procura, movido pela comunidade local.",
    url: "/quem-somos",
    type: "website",
  },
};

const VALORES = [
  {
    icon: "🆓",
    tone: "brand" as const,
    titulo: "Gratuito pra quem procura",
    desc: "Nunca cobramos de quem está em pânico procurando o pet. Cadastrar e buscar é de graça, pra sempre.",
  },
  {
    icon: "🤝",
    tone: "teal" as const,
    titulo: "Comunidade, não anúncio",
    desc: "O alcance vem de tutores, protetores e prestadores reais da sua cidade — não de um impulsionamento pago sem garantia.",
  },
  {
    icon: "📍",
    tone: "brand" as const,
    titulo: "Raiz na Baixada",
    desc: "Somos daqui. Conhecemos Santos, Guarujá, São Vicente e as 9 cidades. Rede local funciona melhor que alcance genérico.",
  },
  {
    icon: "🔒",
    tone: "teal" as const,
    titulo: "Seus dados, seu controle",
    desc: "Seu contato só aparece pra quem clica pra ajudar. Sem spam, sem vender seus dados, sem letra miúda.",
  },
];

const CIDADES = [
  "Santos",
  "Guarujá",
  "São Vicente",
  "Praia Grande",
  "Cubatão",
  "Bertioga",
  "Mongaguá",
  "Itanhaém",
  "Peruíbe",
];

const SUSTENTO = [
  {
    icon: "🏥",
    titulo: "Prestadores parceiros",
    desc: "Clínicas e pet shops pagam pra aparecer pra quem precisa de serviço.",
  },
  {
    icon: "🛍️",
    titulo: "Loja de plaquinhas",
    desc: "Plaquinhas com QR Code — parte da renda apoia a rede e ONGs.",
  },
  {
    icon: "💛",
    titulo: "Apoiadores",
    desc: "Quem acredita na causa pode apoiar voluntariamente. Sem obrigação.",
  },
];

export default function QuemSomosPage() {
  return (
    <main className="mx-auto max-w-5xl px-4">
      {/* Hero */}
      <section className="pt-16 pb-10 text-center sm:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#20B2AA]/40 bg-[#E1F5EE] px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#0F6E56]">
          💚 Quem somos
        </span>
        <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-[1.08] tracking-tight text-fg">
          Uma rede de gente.
          <br />
          <span className="text-brand-500">Não um anúncio pago.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[600px] text-lg text-fg-muted">
          O SOS Pet Aumigo nasceu na Baixada Santista pra resolver o desespero
          de perder um pet com a força da comunidade — sem cobrar de quem mais
          precisa.
        </p>
      </section>

      {/* História */}
      <section className="py-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-warm-200 bg-white p-9 shadow-warm-card">
          <h2 className="font-display text-2xl font-bold text-fg">
            Por que existimos 🐾
          </h2>
          <p className="mt-4 leading-relaxed text-fg-muted">
            O SOS Pet Aumigo é um projeto que está nascendo na Baixada Santista
            com uma convicção simples: quem reúne um pet perdido com a família é
            a <strong className="text-fg">comunidade</strong> — vizinhos,
            protetores, clínicas e pet shops perto de você —, não um anúncio
            pago.
          </p>
          <p className="mt-4 leading-relaxed text-fg-muted">
            A gente observou que algumas plataformas cobram caro de tutores em
            pânico pra "impulsionar" um post, muitas vezes sem garantia.
            Discordamos disso. Por isso o SOS Pet é, desde o primeiro dia,{" "}
            <strong className="text-fg">gratuito pra quem procura</strong> e
            movido pela rede local — sustentado por quem quer apoiar a causa,
            nunca pelo bolso de quem está sofrendo.
          </p>
        </div>
      </section>

      {/* Valores */}
      <section className="py-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-fg">
            No que a gente acredita
          </h2>
          <p className="mt-2 text-fg-muted">
            Quatro princípios que guiam cada decisão.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {VALORES.map((v) => (
            <div
              key={v.titulo}
              className="rounded-2xl border border-warm-200 bg-white p-6 shadow-warm-card transition-[transform,box-shadow] duration-300 hover:shadow-warm-hover motion-safe:hover:-translate-y-1"
            >
              <div
                className={`grid h-12 w-12 place-items-center rounded-[14px] border text-2xl ${
                  v.tone === "teal"
                    ? "border-[#20B2AA]/30 bg-[#E1F5EE]"
                    : "border-brand-500/30 bg-[#FFF4E8]"
                }`}
              >
                {v.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-fg">
                {v.titulo}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Cidades */}
      <section className="py-8">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-fg">
            Onde a rede atua
          </h2>
          <p className="mt-2 text-fg-muted">
            Nascemos local. A rede cobre as 9 cidades da Baixada Santista.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {CIDADES.map((cidade) => (
            <span
              key={cidade}
              className="rounded-full border border-warm-200 bg-warm-200/60 px-4 py-2 text-sm font-semibold text-brand-text"
            >
              {cidade}
            </span>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-fg-muted">
          🌱 Estamos começando — cada cadastro e cada compartilhamento fortalece
          a rede da sua cidade.
        </p>
      </section>

      {/* Como se sustenta */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#20B2AA]/25 bg-gradient-to-br from-[#E1F5EE] to-white p-9 shadow-warm-card">
          <h2 className="font-display text-2xl font-bold text-fg">
            Como a gente se sustenta 💡
          </h2>
          <p className="mt-2 text-fg-muted">
            Transparência total: o tutor nunca paga pra achar o pet. A
            plataforma se mantém de três formas — todas longe do bolso de quem
            está em pânico.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {SUSTENTO.map((s) => (
              <div
                key={s.titulo}
                className="rounded-2xl border border-warm-200 bg-white p-5"
              >
                <div className="text-2xl">{s.icon}</div>
                <h3 className="mt-2 font-display text-base font-bold text-fg">
                  {s.titulo}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Segurança */}
      <section className="py-4">
        <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-[#20B2AA]/40 bg-[#E1F5EE] px-6 py-5 text-sm leading-relaxed text-[#0F6E56]">
          <span className="text-lg">🔒</span>
          <p>
            <strong className="text-[#0F6E56]">
              Segurança em primeiro lugar.
            </strong>{" "}
            O SOS Pet nunca pede pagamento de recompensa, e o contato do tutor só
            aparece pra quem realmente clica pra ajudar. Desconfie de quem cobra
            pra "devolver" um pet — golpe se aproveita da dor de quem perdeu.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="rounded-3xl border border-warm-200 bg-gradient-to-br from-warm-200 to-white p-10 text-center shadow-warm-card">
          <h2 className="font-display text-[clamp(24px,3vw,32px)] font-black text-fg">
            Faça parte da rede 💚
          </h2>
          <p className="mt-2.5 text-fg-muted">
            Cada pessoa tem um papel: cadastrar, avisar um avistamento ou
            compartilhar.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/achados-e-perdidos/cadastrar"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 text-sm font-bold text-white shadow-warm-card transition-colors hover:bg-brand-400"
            >
              🆘 Perdi meu pet
            </Link>
            <Link
              href="/avistamentos"
              className="inline-flex items-center gap-2 rounded-full border border-warm-200 bg-white px-6 py-3 text-sm font-bold text-fg transition-colors hover:bg-warm-100"
            >
              👀 Vi um pet por aí
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
