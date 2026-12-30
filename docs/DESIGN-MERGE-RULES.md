# DESIGN-MERGE-RULES — Diretriz oficial do projeto

> **Objetivo:** transformar os mockups (`mockups/*.html`, tema warm/creme) no **design system
> oficial do SOS Pet** e aplicar esse visual **sobre** as funcionalidades reais — unindo o melhor
> dos dois mundos para um sistema mais robusto, informativo, elegante e otimizado.
>
> **Princípio central: merge inteligente, não substituição.**
>
> - **Mockup = design target**
> - **App real = functional source of truth**

Ler este arquivo no início de cada lote de retrofit visual.

Sempre que o pedido for "deixar igual ao mockup" / "aplicar o visual do mockup", entenda:
**não é substituir o conteúdo real pelo mockup — é aplicar o design do mockup mantendo e
organizando as funcionalidades reais.**

---

## As duas autoridades

| Camada | Quem manda | O que define |
|---|---|---|
| **Design / visual** | **Mockup** | visual, layout, hierarquia, espaçamento, cores, sombras, cards, filtros, badges e experiência |
| **Funcional** | **App real** | dados, auth, RLS, queries, validações, Server Actions, permissões, rotas, SEO, estados e funcionalidades |

---

## Regras oficiais

1. **Não tratar o mockup como substituto do código real.**
2. **Não copiar HTML estático destruindo lógica existente.**
3. **O mockup manda** em visual, layout, hierarquia, espaçamento, cores, sombras, cards, filtros, badges e experiência.
4. **O app real manda** em dados, auth, RLS, queries, validações, Server Actions, permissões, rotas, SEO, estados e funcionalidades.
5. **Se o app real tiver mais** campos, botões, estados, tabelas, ações ou informações que o mockup:
   - **preservar tudo**;
   - **reorganizar visualmente** para caber na estética do mockup.
6. **Se o mockup tiver algo útil que falta no app real:**
   - se for **copy/UX estática**, pode incorporar;
   - se depender de **dado novo, schema, tabela, lógica ou integração**, **não implementar direto** → listar como **melhoria futura**.
7. **Se mockup e app real divergirem** na mesma seção:
   - **combinar** o visual mais elegante do mockup com a funcionalidade mais completa do app real.
8. **Não inventar dados fake.**
9. **Não remover nada funcional** sem aprovação explícita.
10. **Não alterar** schema, rotas, queries, auth, RLS ou lógica de negócio sem aprovação separada.
11. **Primeiro comparar, depois propor mudanças mínimas, depois aguardar aprovação.**
12. **Quando aprovado, implementar com escopo controlado e rodar `typecheck`/`build`.**

---

## Tokens do design target (warm/light)

Direção visual oficial = tema **claro creme** dos mockups (`tokens.css` + `theme-warm.css`).
Equivalentes já usados no app:

- Fundos: `bg-warm-50`, `bg-white`, superfície clara; evitar `bg-ink-*` / `bg-bg` dark.
- Bordas: `border-warm-200` (em vez de `border-white/5..15`).
- Sombra de card: `shadow-warm-card`; hover: `shadow-warm-hover`.
- Acento primário (laranja âmbar): `text-brand-500` / `bg-brand-500/10` — **sem glow neon** (`glow-text-brand`, `shadow-glow-*`).
- Acento secundário (teal): texto `text-[#0F6E56]`, fundo `bg-[#E1F5EE]`, ring `border-[#20B2AA]/40`.
- Página dark legada: forçar claro com `data-theme="light"` no container raiz (padrão já usado em `/prestadores`, `/dashboard-prestador`, `/loja`).
- **A paleta é intocável** — não introduzir cores fora dos tokens (#FF851B brand, #20B2AA teal).

---

## Fluxo de cada lote (comparar ANTES de implementar — regra 11)

1. **Confirmar rota real** e arquivos envolvidos (a rota pode diferir do nome do mockup — ex.: `adotar-detalhe.html` → `/adotar/[petId]`).
2. **Ler** o mockup + a implementação real correspondente. **Não editar ainda.**
3. **Checar reuso de componentes:** se um componente é compartilhado com superfície dark, criar variante / ajuste local em vez de quebrar a outra tela.
4. Entregar, **por tela**:
   - Rota real confirmada
   - Arquivos reais envolvidos
   - O que já está igual ao mockup
   - O que falta ajustar visualmente
   - Conteúdo extra real a preservar (regra 5)
   - Conteúdo do mockup que é fake/decorativo ou depende de dado inexistente (regras 6, 8)
   - Mudanças mínimas propostas
   - Melhorias futuras (itens da regra 6 que dependem de dado/schema/lógica)
   - Riscos ou dúvidas
5. **Resumo executivo** com buckets:
   - 🟢 não precisa mexer
   - 🟡 só ajuste cosmético
   - 🟠 retrofit médio
   - 🔴 NÃO recomendo mexer agora (shell/layout compartilhado, redesign disfarçado)
6. **Parar e aguardar aprovação** antes de implementar (regra 11).
7. Aprovado → **implementar com escopo controlado** + `npm.cmd run typecheck` && `npm.cmd run build` (regra 12).

---

## Sinais de alerta (quando NÃO é "minimal")

- O mockup pede um **layout diferente** que afeta um **componente compartilhado** (`AuthCard`, layout `/ong`) → redesign, tratar como lote próprio.
- "Deixar igual" exigiria **inventar dados** (métricas, leads, avaliações) que não existem no schema → não fazer (regra 8); listar como melhoria futura (regra 6).
- Mexer numa página dentro de um **shell dark compartilhado** sem migrar o shell → inconsistência pior. Migrar a seção inteira é decisão separada.

---

*Resumo de uma linha: "Use o mockup como design target e o app real como functional source of truth."*
