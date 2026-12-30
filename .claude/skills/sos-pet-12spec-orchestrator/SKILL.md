---
name: sos-pet-12spec-orchestrator
description: A partir de UM prompt, gera 12 specs (Clean Architecture + DDD) para um módulo e despacha 12 subagentes em paralelo, cada um implementando uma spec com gate de typecheck/build. Use quando o usuário pedir "crie o módulo X com 12 specs", "fan-out de specs", ou "refatore X para Clean Arch + DDD".
---

# SOS Pet — Orquestrador de 12 Specs (fan-out paralelo)

> Transforma um pedido único ("crie o módulo de adoção") num módulo inteiro
> estruturado em Clean Architecture + DDD, com Prisma como ORM.

## Quando usar
- "Crie o módulo `<contexto>` seguindo Clean Arch + DDD"
- "Gere as 12 specs e implemente em paralelo"
- "Refatore `<área>` para domínio/aplicação/infra/interface"

## Pré-requisito
`CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1` para o fan-out real de subagentes.
Sem isso, gera as 12 specs e implementa sequencialmente.

## As 12 specs (sempre nesta ordem de dependência)

| # | Spec | Camada | Skills-fonte |
|---|------|--------|--------------|
| 01 | Entities + Value Objects | domain | `ddd-entity`, `ddd-value-object`, `ca-entities` |
| 02 | Aggregates + Domain Events | domain | `ddd-aggregate`, `ddd-domain-event` |
| 03 | Domain Services + Specifications | domain | `ddd-domain-service`, `ddd-specification` |
| 04 | Use Cases + Ports (repo interfaces) | application | `ca-use-cases`, `ddd-application-service`, `ca-dip` |
| 05 | DTOs / Boundaries | application | `ca-boundaries` |
| 06 | Prisma schema + ORM mapping | infrastructure | `prisma-orm-mapping` |
| 07 | Repository impl (Prisma) | infrastructure | `ddd-repository` |
| 08 | Anti-Corruption Layer (Supabase/n8n/Printful) | infrastructure | `ddd-anti-corruption-layer`, `ddd-context-mapping` |
| 09 | Route handlers (controllers) | interface | `ca-interface-adapters` |
| 10 | Presenters / view-models | interface | `ca-humble-object` |
| 11 | Páginas + componentes Next.js | frameworks | `ca-frameworks-drivers` |
| 12 | Composição (main/DI) + testes Vitest | frameworks | `ca-main-component`, `ddd-module` |

## Pipeline

```
Fase 0 — CONTEXTO
  Ler CLAUDE.md, specs/index.md, .claude/patterns/*.
  Identificar o bounded context e a Ubiquitous Language (ddd-ubiquitous-language).

Fase 1 — GERAR SPECS
  Para cada uma das 12, escrever specs/<contexto>/NN-<slug>.spec.md
  usando templates/spec-template.md (notação EARS).
  Declarar em cada spec: "Depende de: [#NN, #NN]".

Fase 2 — GRAFO DE DEPENDÊNCIAS (ondas de paralelismo)
  Onda A (paralela): 01, 02, 03, 06          (domínio + schema, sem deps cruzadas)
  Onda B (paralela): 04, 05, 07, 08          (precisam de A)
  Onda C (paralela): 09, 10, 11              (precisam de B)
  Onda D: 12                                  (integra tudo)

Fase 3 — FAN-OUT
  Para cada spec da onda atual, despachar 1 subagente `dev` (.claude/agents/dev.md):
    Agent(subagent_type="dev",
          prompt="Implemente specs/<ctx>/NN-*.spec.md. Não saia da sua camada.
                  Rode o GATE ao final. Reporte arquivos criados + resultado do gate.")
  Esperar a onda inteira antes de abrir a próxima.

Fase 4 — GATE (cada subagente, obrigatório)
  npm run typecheck && npm run build
  Falhou → o subagente corrige dentro da própria spec antes de reportar pronto.

Fase 5 — CONSOLIDAR
  Marcar specs concluídas, atualizar specs/index.md, rodar a suíte de testes.
```

## Regras invioláveis
1. **Regra da Dependência**: nenhum subagente de `domain` importa Prisma/Next. Ver `ca-dependency-rule`.
2. **Uma transação = um agregado**. Consistência entre agregados via Domain Events.
3. **DTOs cruzam fronteiras**, nunca modelos Prisma ou entidades de domínio cruas. Ver `ca-boundaries`.
4. Cada subagente fica **confinado à sua camada** — não edita as dos outros.
5. Gate verde é condição de "pronto". Sem gate, não está pronto.

## Saída esperada
- `specs/<contexto>/01..12-*.spec.md`
- `src/modules/<contexto>/{domain,application,infrastructure,interface}/...`
- `prisma/schema.prisma` atualizado
- Testes em `__tests__/modules/<contexto>/`
- `specs/index.md` atualizado

> Detalhe de estrutura de pastas e responsabilidades: skill `module-scaffold`.
