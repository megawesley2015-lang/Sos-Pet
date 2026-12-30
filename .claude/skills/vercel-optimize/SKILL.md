---
name: vercel-optimize
description: Ferramenta de auditoria de custo e performance para projetos Vercel deployados. Pipeline determinístico baseado em métricas de produção reais — não análise de repositório genérica. Suporte completo: Next.js App Router/Pages Router, SvelteKit, Nuxt. Por Vercel (MIT, v1.2.0).
---

# Vercel Optimize

> Métricas de produção primeiro — não análise de repositório cega.
> Pipeline determinístico: sinais → gate → investigação → recomendações.

## Quando usar
- "Auditar performance do deploy"
- "Por que minha rota está lenta?"
- "Reduzir custos de serverless functions"
- "Analisar cold starts"

## Pré-requisitos
- Vercel CLI v53+
- Sessão autenticada (`vercel login`) e projeto linkado (`vercel link`)
- Node.js 20+
- Observability Plus (para recomendações por rota)

---

## Suporte por framework

| Framework | Status | Observações |
|-----------|--------|------------|
| Next.js App Router | ✅ Completo | Melhor mapeamento de rotas |
| Next.js Pages Router | ✅ Completo | Idioms do Pages Router |
| SvelteKit | ✅ Completo | Mapeamento `src/routes` |
| Nuxt | ✅ Completo | Verificações genéricas/plataforma |
| Astro | ⚠️ Limitado | Menos recomendações específicas |
| Hono/Remix | ⚠️ Bloqueado | Requer aceite do usuário |

---

## Pipeline de auditoria

### Step 1: Coletar sinais de produção
```bash
node scripts/collect-signals.mjs [projectId] > signals.json
node scripts/scan-codebase.mjs <repo-root> > codebase.json
node scripts/merge-signals.mjs signals.json codebase.json --out signals.json
```

Verificar bloqueadores antes de prosseguir:
- Framework suportado?
- Observability Plus ativo?
- Projeto linkado?

### Step 2: Gate de candidatos
```bash
node scripts/gate-investigations.mjs signals.json > gate.json
```
Budget padrão: 6 candidatos com diversidade de rotas.

### Step 3: Deep-dive investigação
```bash
node scripts/deep-dive.mjs signals.json gate.json --cwd <project-dir>
node scripts/reconcile-candidates.mjs investigation-evidence.json --out reconciled.json
```

### Step 4: Gerar briefs
```bash
node scripts/prepare-investigation-brief.mjs signals.json reconciled.json --list
```
Fan-out: 1-2 briefs inline; 3+ briefs → sub-agentes.

### Step 5: Verificar e renderizar
```bash
node scripts/verify-and-regen.mjs recommendations.json --signals signals.json
node scripts/render-report.mjs verify.json gate.json signals.json --project <nome>
```

---

## Princípios do pipeline

- **Métricas primeiro**: sinais de produção reais, não análise de repositório
- **Gate determinístico**: scripts decidem o que investigar com base em dados
- **Escopo limitado**: só lê arquivos nomeados pelos candidatos
- **Citações verificadas**: arquivos com número de linha, não estimativas

---

## Regras de recomendação

✅ Fazer:
- Rastrear recomendações para candidatos com evidência de métricas
- Citar arquivos verificados com números de linha
- Usar números observados reais, não savings estimados
- Nomear políticas de cache específicas ao recomendar caching

❌ Não fazer:
- Recomendar redução de duration para Vercel Workflow runtime endpoints
- Dropar achados `COLD-PATH` e `NO-ROUTE-MAPPING` sem evidência de tráfego
- Para rotas de streaming/long-lived, requerer evidência de trabalho evitável

---

## Cenários de falha

| Cenário | Ação |
|---------|------|
| Sem tráfego | Métricas esparsas; checar scanner e settings only |
| Observability Plus indisponível | Oferecer upgrade ou auditoria code-only |
| Projeto não linkado | `vercel link` antes de reusar |
| Mapeamento de rotas ruim | Mostrar rotas matchadas; notar não-matchadas no relatório |

---

## Linguagem do relatório

✅ Usar:
- "recommendations ready"
- "observations from investigation"
- "investigated, no change recommended"
- "not investigated in this run"

❌ Evitar:
- "sub-agent", "abstention", "gate", "LLM"
- "passRate", "quality score"
- Savings estimados sem evidência
