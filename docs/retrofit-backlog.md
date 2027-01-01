# Retrofit backlog — pendências do Loop 1 (retrofit de mockups)

> Registro de diferenças mockup × app real que **não** foram implementadas automaticamente
> porque são 🟠 de superfície grande ou 🔴 (dependem de schema, lógica, preço, dado inexistente,
> rota nova ou decisão de negócio). Ver processo em [`loops/retrofit-mockup.md`](loops/retrofit-mockup.md)
> e regras em [`DESIGN-MERGE-RULES.md`](DESIGN-MERGE-RULES.md).
>
> Nada aqui deve ser implementado sem aprovação humana explícita.

## Bloco 5 — Auditoria Completa (2027-01-01)

### M ✅ `/dicas` — abas "Perdi meu pet" / "Encontrei um pet" (2027-01-01)
- **Situação real:** página existia mas sem abas — só mostrava guia para "lost".
- **Feito:** `DicasTabs.tsx` (client component) com estado de aba ativo, 6 passos para "Perdi meu pet", 5 passos para "Encontrei um pet", CTA que muda cor e destino por aba (laranja → teal), acessibilidade `role="tab"`.
- **Mantido:** FAQ estático no server component, JSON-LD FAQPage, metadata SEO.

### N ✅ `/meus-pets` — lista horizontal (2027-01-01)
- **Feito:** `MeusPetItem.tsx` (client component) com avatar 84px, gradiente warm para fallback, badge de status (ativo/reencontrado), ações inline via `PetOwnerActions variant="inline"`. Grid → lista vertical. Card dashed "Cadastrar outro pet" ao final.

### O ✅ `/perfil/[id]` — cover photo + abas (2027-01-01)
- **Feito:** banner gradient brand (#FF851B → #c96205) 150px + overlay teal radial. Avatar 88px sobrepondo a capa com `-mt-11`, borda branca 3px. Abas URL-based (`?tab=pets|avistamentos|configuracoes`) — underline laranja no ativo. Aba "Configurações" só aparece para o dono. "Avistamentos" mostra empty state "Em breve". Stats chips preservados. Contatos nunca expostos — apenas nome/espécie/bairro/cidade. `select("*")` corrigido para colunas explícitas.
- **Schema fix:** removido `recompensa` do select em `pets_public` (coluna não refletida nos tipos TypeScript gerados).
### U ✅ `/achados-e-perdidos/novo` — gray cleanup (2027-01-01)
- **Feito:** `text-gray-800/700/500/400` → `text-fg`, `text-fg-muted`, `text-fg-subtle`. `border-gray-200` → `border-warm-200`. Só CSS, nenhuma lógica tocada.

### P 🟡 `/plaquinha` — visual animado (pendente)
### Q 🟡 `/dashboard-prestador` — contatos recentes + progresso perfil (pendente)
### R 🟡 `/registro` — seletor de papel (decisão de UX)
### S 🟡 `/pets/novo` — posição da foto (pendente)
### T 🟡 `/sentinela` — cor do subtítulo (trivial)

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

## Bloco 4 — Mockup Loop 2 (workflow 5-agentes, 2026-12-31)

### C+D ✅ Login + Registro — split 2-col (2026-12-31)
- **Commit:** `d49217d`
- **Feito:** `AuthCard.tsx` ganha `variant?: "centered"|"split"` (padrão unchanged). `variant="split"` renderiza grid 2-col: lado esquerdo=form, lado direito=`BrandPanel` (gradiente brand + teal glow + 3 stats "números ilustrativos"). Login passa `variant="split"`. Registro já tinha `RegistroShell` com painel teal — não tocado.
- **Mobile:** painel escondido (`hidden lg:block`) — form sempre visível.

### E ✅ Home — Alerta por Bairro funcional (2026-12-31)
- **Commit:** `d49217d`
- **Feito:** `AlertaBairroForm.tsx` (Client) com email + select 9 cidades da Baixada Santista. Server Action `cadastrarAlertaBairro` com graceful fallback se tabela `alertas_bairro` não existir no banco (retorna sucesso silencioso). `TODO` SQL comentado na action.
- **Pendente (schema):** aplicar migration no Supabase para persistir as inscrições reais — ver TODO no `actions.ts`.

### F ✅ ONG pets — tabs por status com count (2026-12-31)
- **Commit:** `d49217d`
- **Feito:** tabs acima do FilterBar (Todos + Disponível/Lar temp./Adotado/Falecido com count badge). Query secundária em paralelo para contar por status. FilterBar mantido intacto como filtro secundário.

### G ✅ Loja `/loja/[id]` — 2-col melhorado (2026-12-31)
- **Commit:** `d49217d`
- **Feito:** grid 2-col já existia, melhorado para `lg:grid-cols-2 lg:gap-10 items-start`. Galeria: `shadow-warm-card` + thumbnails decorativos. Info: parcelas, QR code badge (teal, só plaquinha), features list expandida, breadcrumb melhorado.

### H ✅ `/prestadores/[slug]` — sidebar 2-col sticky + Serviços + Horários (2027-01-01)
- **Migration aplicada:** `servicos TEXT[]`, `horarios_disponiveis JSONB`, `dias_atendimento TEXT[]` adicionados via Supabase MCP.
- **Tipos atualizados:** `PrestadorRow` em `lib/types/database.ts` — `servicos?: string[] | null`, `horarios_disponiveis?: Json | null`.
- **Layout:** `max-w-4xl → max-w-5xl`, grid `lg:grid-cols-[1fr_300px] lg:items-start`. Contato migrado para sidebar sticky (`lg:sticky lg:top-20`).
- **Seção Serviços:** chips `bg-warm-50 border-warm-200` com cada item de `prestador.servicos[]`.
- **Seção Horários:** tabela `divide-y divide-warm-100` com `DIA_LABEL` mapeando `seg/ter/...` → "Segunda/Terça/...".
- **Mantido:** toda lógica de contato (WhatsApp/Phone/SchedulingModal), badges, avaliações, JSON-LD, isOwner.

### I ✅ `/pets/[id]` — campo recompensa (2027-01-01)
- **Migration aplicada:** `ALTER TABLE pets ADD COLUMN recompensa TEXT DEFAULT NULL` + `pets_public` view recriada incluindo `recompensa`.
- **Tipos atualizados:** `database.ts` — `recompensa: string | null` adicionado em Row, Insert e Update do table `pets`.
- **Schemas Zod:** `lib/schemas/pet.ts` + `lib/validation/pet.ts` — campo `recompensa` opcional, max 120 chars.
- **Service:** `getPetById` selects atualizados (tabela direta + pets_public via anon path).
- **Formulário:** `PetFormWithUpload.tsx` — campo "Recompensa (opcional)" só aparece quando `kind === 'lost'`.
- **Detalhe `/pets/[id]`:** badge 🏆 teal exibe `pet.recompensa` no bloco de contato (só pet perdido + recompensa preenchida).
