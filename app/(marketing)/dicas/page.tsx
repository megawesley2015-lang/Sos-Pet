import { DicasTabs } from "@/components/marketing/DicasTabs";
import { faqJsonLd } from "@/lib/utils/jsonld";
import { safeJsonLd } from "@/lib/utils/json-ld";

export const metadata = {
  title: "Dicas para encontrar seu pet",
  description:
    "Guia rápido com o que fazer nas primeiras horas após perder um pet, como cadastrar bem e como aumentar suas chances de reencontro.",
  alternates: { canonical: "/dicas" },
  openGraph: { url: "/dicas", type: "website" as const },
};

const faqs = [
  {
    question: "É realmente gratuito?",
    answer:
      "Sim. Cadastrar e procurar pets é 100% gratuito para tutores. A plataforma se mantém com prestadores parceiros e produtos, nunca cobrando de quem está em pânico.",
  },
  {
    question: "Preciso criar conta?",
    answer:
      "Não para buscar. Para cadastrar um pet você só precisa de um contato válido — sem login obrigatório e sem burocracia.",
  },
  {
    question: "Meu telefone fica exposto?",
    answer:
      "Não na listagem. Seu contato só aparece na página individual do pet, para quem realmente clicar pra ajudar. Você está sempre no controle.",
  },
  {
    question: "Achei um pet, e agora?",
    answer:
      "Cadastre como 'encontrado', deixe-o seguro com água e abrigo, e aguarde o cruzamento com os pets perdidos. Nunca exija recompensa.",
  },
];

const faqSchema = faqJsonLd(faqs);

export default function DicasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqSchema) }}
      />

      <header className="px-4 pb-2 pt-14 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-[clamp(30px,4vw,44px)] font-extrabold tracking-tight text-fg">
            Perdeu ou achou um pet?{" "}
            <span className="text-brand-500">Aja rápido.</span>
          </h1>
          <p className="mx-auto mt-2.5 max-w-[560px] text-fg-muted">
            As primeiras horas são as mais importantes. Escolha seu caso e siga o guia.
          </p>
        </div>
      </header>

      <section className="py-10">
        <div className="mx-auto max-w-3xl px-4">
          <DicasTabs />

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-center font-display text-2xl font-bold text-fg">
              Perguntas frequentes
            </h2>
            <div className="mx-auto mt-6 space-y-2.5">
              {faqs.map((faq, i) => (
                <details
                  key={faq.question}
                  open={i === 0}
                  className="group rounded-2xl border border-warm-200 bg-white px-5 py-4 shadow-warm-card"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-bold text-fg">
                    {faq.question}
                    <span
                      className="text-xl text-brand-600 group-open:hidden"
                      aria-hidden="true"
                    >
                      +
                    </span>
                    <span
                      className="hidden text-xl text-brand-600 group-open:inline"
                      aria-hidden="true"
                    >
                      −
                    </span>
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
