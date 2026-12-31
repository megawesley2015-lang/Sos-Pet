# Retrofit backlog — pendências do Loop 1 (retrofit de mockups)

> Registro de diferenças mockup × app real que **não** foram implementadas automaticamente
> porque são 🟠 de superfície grande ou 🔴 (dependem de schema, lógica, preço, dado inexistente,
> rota nova ou decisão de negócio). Ver processo em [`loops/retrofit-mockup.md`](loops/retrofit-mockup.md)
> e regras em [`DESIGN-MERGE-RULES.md`](DESIGN-MERGE-RULES.md).
>
> Nada aqui deve ser implementado sem aprovação humana explícita.

## Bloco 1 — Prestadores & Serviços

### 1.1 ✅ `/para-prestadores` — preços e planos alinhados com mockup (2026-12-30)
- **Commit:** `34999fd` — planos reais Grátis/R$197/R$397 com recursos ativos/inativos.
- **Feito:** nomes alinhados (Presença / Profissional / Parceiro Premium), preços corretos, recursos com estado ativo/inativo (✓/✕), strip de garantias, FAQ limpo, stats fictícios removidos do hero.
- **Mantido intencionalmente:** hero dark (`data-theme="dark"` + `bg-ink-900`) — contraste deliberado, commit `418c0ec`. Não migrar sem decisão explícita.
- **Pendente (decisão futura):** migrar hero e seção Planos para warm (lote próprio, não urgente).

### 1.2 ✅ Inconsistência de preço corrigida — `AssinarPremiumButton` (2026-12-31)
- **Commit:** `51b79fb` — billing unificado em R$197, título "Plano Profissional Mensal".
- **Feito:** `PREMIUM_PRICE 59 → 197`, `PREMIUM_TITLE` → "Plano Profissional Mensal", botão → "Assinar Plano Profissional — R$197/mês". Corrigido em ambos `AssinarPremiumButton.tsx` e `/api/prestadores/[id]/assinar/route.ts`.

### 1.3 🟢/🟡 Telas já concluídas (Lotes A/B/C — não refazer)
- `/prestadores`, `/prestadores/[slug]`, `/dashboard-prestador`, forms `novo`/`editar` (`PrestadorForm`, `ProviderPhotoUpload`), skeletons e componentes de contato/avaliação já foram migrados para warm e commitados/pushados (`52b853b`, `2375a26`, `b43384f`, `d4bc752`, `cf16c25`).
- Melhorias futuras já anotadas: layout 2-col sticky + seções "Serviços"/"Horários" em `/prestadores/[slug]` (dependem de checar/ter campo no schema).

## Bloco 2 — Adoção & ONG

- 🟢 Sem pendências. `/ong/dashboard` já warm (grep limpo). `/adotar` e `/adotar/[petId]` tinham 1 resíduo neon cada (`shadow-glow-brand` no chip ativo; `text-brand-400` num ícone) — corrigidos nesta passagem (className-only).

## Bloco 3 — Loja, Auth & Perfil

- 🟢/🟡 `/loja`, `/loja/[id]`, `/login`, `/perfil` (shell + `PerfilForm`): resíduos neon corrigidos nesta passagem (className-only). `/perfil` migrado para warm no mesmo padrão do Lote C (shell dark→warm; `FormField`/`ProviderPhotoUpload` já theme-aware).

### 3.1 ✅ `/perfil/[id]` — neon cleanup (2026-12-31)
- **Commit:** `13741c1` — neon tokens → warm equivalents.
- **Feito:** `shadow-glow-brand → shadow-warm-hover`, `border-brand-500/50 → border-brand-200`, `bg-brand-500/10 text-brand-300 → bg-brand-50 text-brand-600`, stats `text-brand-400 → text-brand-600`, `text-green-400 → text-green-600`.

### 3.2 ✅ `/perfil/configuracoes` — dark tokens cleanup (2026-12-31)
- **Commit:** `13741c1` — dark tokens → warm equivalents.
- **Feito:** warning box `yellow-500/30 → yellow-200/50/700`, city row container `ink-700/40 border-white/10 → warm-200/50`, WhatsApp on/off `green-500/20 text-green-400 → green-50 text-green-700`, Email on/off `blue-500/20 text-blue-400 → blue-50 text-blue-700`, inactive `bg-ink-600 → bg-warm-100 hover:warm-200`.
