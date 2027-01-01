'use client'

import Link from 'next/link'
import { useState } from 'react'

const PASSOS = {
  lost: [
    { title: 'Cadastre o alerta agora', body: 'Quanto antes o pet entrar na rede, mais gente vê. Foto nítida + bairro onde sumiu fazem toda a diferença.' },
    { title: 'Procure no entorno imediato', body: 'Pets assustados costumam se esconder perto. Chame pelo nome com calma, leve petiscos e procure em garagens, vãos e quintais vizinhos.' },
    { title: 'Avise a vizinhança', body: 'Compartilhe o alerta nos grupos do bairro e com porteiros, feirantes e entregadores — eles circulam e enxergam muito.' },
    { title: 'Cole cartazes com a foto', body: 'Imprima o cartaz gerado pelo SOS Pet e cole em pontos de movimento perto de onde ele sumiu. Inclua um contato que você atende.' },
    { title: 'Acompanhe os avistamentos', body: 'Fique de olho no feed e no mapa. Quando alguém avistar um pet parecido, dá pra confirmar se é o seu.' },
    { title: 'Cuidado com golpes', body: 'Quem pede dinheiro pra "devolver" o pet sem mandar foto provando que está com ele provavelmente é golpe. Sempre exija prova de vida primeiro.' },
  ],
  found: [
    { title: 'Guarde-o em segurança', body: 'Ofereça água, abrigo e calma. Não solte de volta — ele pode se perder mais longe ainda.' },
    { title: 'Cadastre no SOS Pet', body: 'Registre como "encontrado" com foto nítida e o bairro onde você achou. Quanto mais informação, mais fácil o tutor reconhece.' },
    { title: 'Verifique o microchip', body: 'Leve a um veterinário ou pet shop para checar se tem chip. Na maioria dos lugares é gratuito e leva menos de 5 minutos.' },
    { title: 'Compare com os pets perdidos', body: 'O app mostra os pets perdidos na região. Veja se algum combina com o que você achou — espécie, cor, porte e bairro.' },
    { title: 'Aguarde o contato', body: 'O app conecta você ao tutor diretamente. Nunca exija recompensa — é proibido por lei e pode configurar extorsão.' },
  ],
}

const CTA = {
  lost:  { titulo: 'Não perca tempo. 🆘', desc: 'Cadastre seu pet perdido agora e ative a rede da Baixada.', label: 'Cadastrar pet perdido', href: '/achados-e-perdidos/cadastrar?kind=lost' },
  found: { titulo: 'Pode ser o pet de alguém. 🤲', desc: 'Registre o pet encontrado e ajude o tutor a reencontrar seu companheiro.', label: 'Cadastrar pet encontrado', href: '/achados-e-perdidos/cadastrar?kind=found' },
}

export function DicasTabs() {
  const [aba, setAba] = useState<'lost' | 'found'>('lost')
  const passos = PASSOS[aba]
  const cta    = CTA[aba]

  return (
    <>
      {/* Abas */}
      <div className="my-7 flex justify-center gap-2.5" role="tablist">
        <button
          role="tab"
          aria-selected={aba === 'lost'}
          onClick={() => setAba('lost')}
          className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
            aba === 'lost'
              ? 'border-brand-500 bg-brand-500 text-white'
              : 'border-warm-200 bg-warm-50 text-fg-muted hover:border-brand-300'
          }`}
        >
          😢 Perdi meu pet
        </button>
        <button
          role="tab"
          aria-selected={aba === 'found'}
          onClick={() => setAba('found')}
          className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-colors ${
            aba === 'found'
              ? 'border-accent bg-accent text-white'
              : 'border-warm-200 bg-warm-50 text-fg-muted hover:border-accent/40'
          }`}
        >
          🤲 Encontrei um pet
        </button>
      </div>

      {/* Passos */}
      <ul className="space-y-4" role="tabpanel">
        {passos.map((passo, i) => (
          <li
            key={passo.title}
            className="flex gap-4 rounded-2xl border border-warm-200 bg-white p-5 shadow-warm-card transition-[transform,box-shadow] duration-300 hover:shadow-warm-hover motion-safe:hover:-translate-y-0.5"
          >
            <div
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] border font-display text-xl font-extrabold ${
                aba === 'lost'
                  ? 'border-brand-500/30 bg-[#FFF4E8] text-brand-text'
                  : 'border-accent/30 bg-[#E6F7F6] text-accent'
              }`}
            >
              {i + 1}
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-fg">{passo.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{passo.body}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-12 rounded-3xl border border-warm-200 bg-gradient-to-br from-warm-200 to-white p-10 text-center shadow-warm-card">
        <h3 className="font-display text-2xl font-black text-fg">{cta.titulo}</h3>
        <p className="mt-2 text-fg-muted">{cta.desc}</p>
        <Link
          href={cta.href}
          className={`mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white transition-all ${
            aba === 'lost'
              ? 'bg-brand-500 hover:bg-brand-400'
              : 'bg-accent hover:bg-accent/85'
          }`}
        >
          {cta.label}
        </Link>
      </div>
    </>
  )
}
