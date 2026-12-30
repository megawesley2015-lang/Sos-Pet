# Retrofit backlog — pendências do Loop 1 (retrofit de mockups)

> Registro de diferenças mockup × app real que **não** foram implementadas automaticamente
> porque são 🟠 de superfície grande ou 🔴 (dependem de schema, lógica, preço, dado inexistente,
> rota nova ou decisão de negócio). Ver processo em [`loops/retrofit-mockup.md`](loops/retrofit-mockup.md)
> e regras em [`DESIGN-MERGE-RULES.md`](DESIGN-MERGE-RULES.md).
>
> Nada aqui deve ser implementado sem aprovação humana explícita.

## Bloco 1 — Prestadores & Serviços

### 1.1 🔴 `/para-prestadores` — hero e seção Planos são dark; mockup é warm
- **Rota real:** `app/(marketing)/para-prestadores/page.tsx` (mockup `mockups/planos-prestadores.html`).
- **Situação:** o hero e a seção `id="planos"` usam `data-theme="dark"` + `bg-ink-900`/`text-brand-400`/`shadow-glow-brand`; o mockup é totalmente warm/light.
- **Por que não mexer agora:**
  1. O hero dark é **intencional** — commit `418c0ec` ("fix(para-prestadores): força data-theme=dark no hero para texto branco visível em modo claro"). Reverter para warm desfaz uma correção deliberada.
  2. A seção Planos **contém os preços** dos planos (R$0 / R$49 / R$149) — regra proíbe mexer perto de billing/preço sem aprovação.
  3. Migrar seções dark inteiras de uma landing = decisão de tema separada (DESIGN-MERGE, sinais de alerta), não retrofit className isolado.
- **Decisão necessária:** manter o contraste dark proposital OU migrar a landing inteira para warm (lote próprio, com cuidado para não tocar preços).

### 1.2 🔴 Inconsistência de preço R$49 vs R$59 (registrar, não alterar)
- **Onde:** `app/(marketing)/para-prestadores/page.tsx` vende plano "Verificado" a **R$49/mês** (array `PLANOS`); `components/providers/AssinarPremiumButton.tsx` cobra **R$59/mês** (via `/api/prestadores/[id]/assinar`).
- **Também:** nomenclatura divergente — landing usa "Verificado"/"Parceiro Estratégico"; dashboard usa plano "Premium"; mockup usa "Parceiro Premium" com preços fake (R$197/R$397, **não** portar).
- **Natureza:** decisão de negócio/billing — fora de qualquer passe visual. Só registro.

### 1.3 🟢/🟡 Telas já concluídas (Lotes A/B/C — não refazer)
- `/prestadores`, `/prestadores/[slug]`, `/dashboard-prestador`, forms `novo`/`editar` (`PrestadorForm`, `ProviderPhotoUpload`), skeletons e componentes de contato/avaliação já foram migrados para warm e commitados/pushados (`52b853b`, `2375a26`, `b43384f`, `d4bc752`, `cf16c25`).
- Melhorias futuras já anotadas: layout 2-col sticky + seções "Serviços"/"Horários" em `/prestadores/[slug]` (dependem de checar/ter campo no schema).

## Bloco 2 — Adoção & ONG

- 🟢 Sem pendências. `/ong/dashboard` já warm (grep limpo). `/adotar` e `/adotar/[petId]` tinham 1 resíduo neon cada (`shadow-glow-brand` no chip ativo; `text-brand-400` num ícone) — corrigidos nesta passagem (className-only).

## Bloco 3 — Loja, Auth & Perfil

- 🟢/🟡 `/loja`, `/loja/[id]`, `/login`, `/perfil` (shell + `PerfilForm`): resíduos neon corrigidos nesta passagem (className-only). `/perfil` migrado para warm no mesmo padrão do Lote C (shell dark→warm; `FormField`/`ProviderPhotoUpload` já theme-aware).

### 3.1 🟠 `/perfil/[id]` — perfil público com acentos neon
- **Arquivo:** `app/perfil/[id]/page.tsx`.
- **Resíduos:** `shadow-glow-brand` (anel do avatar ×2), `text-brand-300`, `text-brand-400` (stats), `border-brand-500/50`.
- **Por que backlog:** não foi nomeado no bloco (só `/perfil`); o anel com glow do avatar é escolha visual deliberada — merece decisão (manter glow suave vs warm sem glow) em lote próprio.

### 3.2 🟠 `/perfil/configuracoes` — toggles dark
- **Arquivo:** `app/perfil/configuracoes/page.tsx`.
- **Resíduos:** container `bg-ink-700/40 border-white/10`; estados on/off dos toggles usam `bg-ink-600`/`bg-ink-500`.
- **Por que backlog:** mapear os estados on/off do toggle para warm (ex.: off `bg-warm-200`, on `bg-brand-500`) é decisão de design, não troca de token 1:1. Lote próprio.
