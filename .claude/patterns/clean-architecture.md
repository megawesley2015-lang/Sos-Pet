# Mapa de Padrões — *Clean Architecture* (Robert C. Martin)

> Robert C. Martin, *Clean Architecture: A Craftsman's Guide to Software Structure
> and Design* (2017). Mapeamento para skills do SOS Pet.

## 1. Princípios de classe — SOLID

| Padrão | Essência | Skill |
|--------|----------|-------|
| **SRP** — Single Responsibility | Um módulo tem uma, e só uma, razão para mudar (um ator) | `ca-srp` |
| **OCP** — Open–Closed | Aberto para extensão, fechado para modificação | `ca-ocp` |
| **LSP** — Liskov Substitution | Subtipos substituíveis sem quebrar o contrato | `ca-lsp` |
| **ISP** — Interface Segregation | Não depender de métodos que não usa | `ca-isp` |
| **DIP** — Dependency Inversion | Depender de abstrações, nunca de concretos voláteis | `ca-dip` |

## 2. Princípios de componente

| Grupo | Padrões | Essência | Skill |
|-------|---------|----------|-------|
| Coesão | REP, CCP, CRP | O que agrupar num componente liberável | `ca-cohesion` |
| Acoplamento | ADP, SDP, SAP | Grafo de dependências acíclico, estável, abstrato | `ca-coupling` |

- **REP** Reuse/Release Equivalence · **CCP** Common Closure · **CRP** Common Reuse
- **ADP** Acyclic Dependencies · **SDP** Stable Dependencies · **SAP** Stable Abstractions

## 3. Arquitetura — os anéis

```
        ┌───────────────────────────────────────┐
        │  Frameworks & Drivers (Next, Prisma)   │  ca-frameworks-drivers
        │  ┌─────────────────────────────────┐   │
        │  │ Interface Adapters              │   │  ca-interface-adapters
        │  │ (Controllers/Presenters/Gateway)│   │
        │  │  ┌───────────────────────────┐  │   │
        │  │  │ Use Cases (App Bus. Rules)│  │   │  ca-use-cases
        │  │  │  ┌─────────────────────┐  │  │   │
        │  │  │  │ Entities (Ent. Rules)│ │  │   │  ca-entities
        │  │  │  └─────────────────────┘  │  │   │
        │  │  └───────────────────────────┘  │   │
        │  └─────────────────────────────────┘   │
        └───────────────────────────────────────┘
                 Dependências apontam → para dentro
```

| Conceito | Essência | Skill |
|----------|----------|-------|
| **The Dependency Rule** | Código-fonte só depende para dentro; nada interno conhece o externo | `ca-dependency-rule` |
| **Entities** | Regras de negócio corporativas, o mais estável | `ca-entities` |
| **Use Cases** | Regras de aplicação; orquestram entities | `ca-use-cases` |
| **Interface Adapters** | Convertem dados entre use cases e o mundo (controllers, presenters, gateways) | `ca-interface-adapters` |
| **Frameworks & Drivers** | Detalhes: web, DB, UI — descartáveis | `ca-frameworks-drivers` |

## 4. Travessia de fronteiras

| Padrão | Essência | Skill |
|--------|----------|-------|
| **Boundaries / Boundary Crossing** | Linhas arquiteturais; dados cruzam como structs simples (DTOs), nunca entidades de ORM | `ca-boundaries` |
| **Humble Object** | Separa o difícil de testar (view) do testável (presenter) | `ca-humble-object` |
| **Main Component** | Raiz de composição: cria e injeta tudo (impuro), depois cede controle | `ca-main-component` |
| **Screaming Architecture** | A estrutura de pastas grita o domínio, não o framework | `ca-screaming-architecture` |

## 5. Tradução para o SOS Pet

| Camada Clean Arch | Onde vive hoje | Onde vai viver (alvo) |
|-------------------|----------------|------------------------|
| Entities | espalhado em `lib/services/*` | `src/modules/<ctx>/domain/` |
| Use Cases | `app/**/actions.ts`, `lib/services/*` | `src/modules/<ctx>/application/` |
| Interface Adapters | `app/api/**/route.ts` | `src/modules/<ctx>/interface/` |
| Frameworks & Drivers | Next.js, Supabase | Next.js + **Prisma** (`infrastructure/`) |
