import {
  HeartHandshake,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Building2,
  Newspaper,
  Landmark,
  Heart,
} from "lucide-react";
import { PageHeader } from "@/components/marketing/PageHeader";
import { ParceriaForm } from "./ParceriaForm";

export const metadata = {
  title: "Parcerias",
  description:
    "Empresas, ONGs e profissionais que querem ampliar a rede de resgate. Vamos conversar.",
  alternates: { canonical: "/parcerias" },
  openGraph: { url: "/parcerias", type: "website" as const },
};

const tiposParceria = [
  {
    icon: Heart,
    title: "ONGs & protetores",
    desc: "Divulgue adoções e resgates na rede.",
  },
  {
    icon: Building2,
    title: "Empresas",
    desc: "Patrocine a causa e apareça pra comunidade.",
  },
  {
    icon: Newspaper,
    title: "Imprensa",
    desc: "Conte histórias de reencontro da Baixada.",
  },
  {
    icon: Landmark,
    title: "Poder público",
    desc: "Integre serviços de zoonoses e proteção animal.",
  },
];

const beneficios = [
  {
    icon: Megaphone,
    title: "Visibilidade na rede",
    desc: "Apareça pra tutores ativos e quem busca cuidado pro pet — destaque, badge verificado e estatísticas.",
  },
  {
    icon: HeartHandshake,
    title: "Causa real",
    desc: "Sua marca conectada com reencontros que mudam vidas. Histórias que viralizam organicamente.",
  },
  {
    icon: ShieldCheck,
    title: "Sem pagar pra falar",
    desc: "MVP é gratuito pra cadastrar prestador. Parcerias institucionais são pra escalar reach e operação.",
  },
];

export default function ParceriasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Parcerias"
        title="Vamos juntos resgatar mais pets"
        description="Conte sobre sua organização e como você quer somar com a rede SOS Pet Aumigo."
      />

      {/* Tipos de parceiro */}
      <section className="pt-4">
        <div className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiposParceria.map((t) => (
            <div
              key={t.title}
              className="rounded-2xl border border-warm-200 bg-white p-5 text-center shadow-sm"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <t.icon className="h-5 w-5" strokeWidth={2.2} />
              </div>
              <h3 className="font-display text-base font-bold text-fg">
                {t.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                {t.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 lg:grid-cols-[1.1fr_1fr]">
          {/* Esquerda: pitch */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-700">
              <Sparkles className="h-3 w-3" />
              Por que se juntar
            </span>

            <h2 className="mt-4 font-display text-2xl font-black leading-tight text-fg sm:text-3xl">
              Trabalhamos com{" "}
              <span className="text-brand-500">ONGs, prefeituras e marcas</span>{" "}
              que cuidam de pets.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              Se você é abrigo, clínica em rede, distribuidora pet, app de
              transporte ou tem uma comunidade engajada, dá pra fazer mais junto
              do que separado. Conta pra gente o que tem em mente.
            </p>

            <ul className="mt-6 space-y-4">
              {beneficios.map((b) => (
                <li key={b.title} className="flex gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                    <b.icon className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-fg">
                      {b.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-fg-muted">
                      {b.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Direita: form */}
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm sm:p-8">
            <ParceriaForm />
          </div>
        </div>
      </section>
    </>
  );
}
