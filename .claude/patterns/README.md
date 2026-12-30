# Padrões de Projeto — Clean Architecture + Implementing DDD

> **Status:** artefato de TESTE. Mapeia os padrões dos dois livros para skills
> acionáveis e para o pipeline de 12 specs paralelas. Não migra o código vivo.

## O que há aqui

| Arquivo | Conteúdo |
|---------|----------|
| [clean-architecture.md](clean-architecture.md) | Mapa completo dos padrões de *Clean Architecture* (R. C. Martin) → skill correspondente |
| [domain-driven-design.md](domain-driven-design.md) | Mapa completo dos padrões de *Implementing DDD* (V. Vernon) → skill correspondente |

## Como as peças se conectam

```
1 PROMPT
   │
   ▼
skill: sos-pet-12spec-orchestrator   ← fan-out
   │   gera 12 specs (specs/<modulo>/NN-*.spec.md)
   │   despacha 12 subagentes "dev" em paralelo
   │
   ├── spec 01  domínio: entidades + value objects   → skills ddd-entity, ddd-value-object
   ├── spec 02  domínio: agregados + eventos          → skills ddd-aggregate, ddd-domain-event
   ├── spec 03  domínio: serviços de domínio          → skill  ddd-domain-service
   ├── spec 04  aplicação: use cases + ports          → skills ca-use-cases, ddd-application-service
   ├── spec 05  aplicação: DTOs/boundaries            → skill  ca-boundaries
   ├── spec 06  infra: prisma schema + ORM mapping    → skill  prisma-orm-mapping
   ├── spec 07  infra: repository impl (prisma)       → skill  ddd-repository
   ├── spec 08  infra: anti-corruption (supabase/n8n) → skill  ddd-anti-corruption-layer
   ├── spec 09  interface: route handlers (controllers)→ skill ca-interface-adapters
   ├── spec 10  interface: presenters/view-models     → skill  ca-humble-object
   ├── spec 11  frontend: páginas/componentes Next.js → skill  ca-frameworks-drivers
   └── spec 12  composição: main/DI + testes          → skill  ca-main-component
   │
   ▼  cada subagente roda o GATE: npm run typecheck && npm run build
```

## Estrutura-alvo de um módulo refatorado

A Regra da Dependência aponta sempre para dentro (`domain` não importa nada de fora):

```
src/modules/<bounded-context>/
├── domain/            # Entities, Value Objects, Aggregates, Domain Events, Domain Services
│                      # ZERO imports de framework/Prisma/Next
├── application/       # Use Cases (interactors) + Ports (interfaces de repositório) + DTOs
├── infrastructure/    # PrismaXRepository (implementa Port), adapters, ACL
└── interface/         # Route handlers (controllers) + Presenters (view-models)
```

## Índice de skills geradas

- **Clean Architecture (16):** `ca-srp`, `ca-ocp`, `ca-lsp`, `ca-isp`, `ca-dip`,
  `ca-cohesion`, `ca-coupling`, `ca-dependency-rule`, `ca-entities`, `ca-use-cases`,
  `ca-interface-adapters`, `ca-frameworks-drivers`, `ca-boundaries`, `ca-humble-object`,
  `ca-screaming-architecture`, `ca-main-component`
- **DDD (16):** `ddd-ubiquitous-language`, `ddd-bounded-context`, `ddd-subdomains`,
  `ddd-context-mapping`, `ddd-anti-corruption-layer`, `ddd-entity`, `ddd-value-object`,
  `ddd-aggregate`, `ddd-domain-event`, `ddd-domain-service`, `ddd-application-service`,
  `ddd-repository`, `ddd-factory`, `ddd-module`, `ddd-specification`, `ddd-event-sourcing`
- **Ponte/infra (2):** `prisma-orm-mapping`, `module-scaffold`
- **Orquestrador (1):** `sos-pet-12spec-orchestrator`
