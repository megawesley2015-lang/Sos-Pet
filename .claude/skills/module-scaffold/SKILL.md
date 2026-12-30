---
name: module-scaffold
description: Estrutura padrão de pastas e responsabilidades para criar um novo módulo (bounded context) no SOS Pet em Clean Architecture + DDD, com backend, frontend e Prisma. Use ao iniciar um módulo novo ou refatorar um existente para camadas.
---

# Module Scaffold — estrutura de um módulo SOS Pet

> Um módulo = um Bounded Context (`ddd-bounded-context`). A Regra da Dependência
> (`ca-dependency-rule`) aponta sempre para `domain`.

## Árvore

```
src/modules/<contexto>/
├── domain/
│   ├── entities/            # Entity (identidade) — ddd-entity
│   ├── value-objects/       # imutáveis — ddd-value-object
│   ├── aggregates/          # raiz + invariantes — ddd-aggregate
│   ├── events/              # Domain Events — ddd-domain-event
│   ├── services/            # Domain Services — ddd-domain-service
│   └── specifications/      # regras combináveis — ddd-specification
├── application/
│   ├── use-cases/           # interactors — ca-use-cases
│   ├── ports/               # interfaces de repositório — ddd-repository + ca-dip
│   └── dtos/                # request/response models — ca-boundaries
├── infrastructure/
│   ├── prisma/              # PrismaXRepository implementa ports — prisma-orm-mapping
│   ├── acl/                 # tradutores p/ Supabase/n8n/Printful — ddd-anti-corruption-layer
│   └── mappers/             # domínio <-> persistência
└── interface/
    ├── controllers/         # adapta route handlers Next — ca-interface-adapters
    └── presenters/          # view-models p/ a UI — ca-humble-object
```

## Regra de import (lint mental)
- `domain/` importa **nada** de `application/infrastructure/interface` nem de Prisma/Next.
- `application/` importa só `domain/` e os **ports** (não as impls).
- `infrastructure/` e `interface/` podem importar `application` + `domain`.
- `app/**` (Next) chama `interface/controllers`, nunca pula direto para `infrastructure`.

## Backend (fluxo de uma requisição)
```
app/api/<rota>/route.ts
   └─▶ interface/controllers/XController        (valida com Zod, monta DTO)
         └─▶ application/use-cases/DoXUseCase    (regra de aplicação)
               ├─▶ domain/...                    (regra de negócio pura)
               └─▶ application/ports/XRepository  (interface)
                     └─▶ infrastructure/prisma/PrismaXRepository (impl)
```

## Frontend (fluxo de render)
```
app/<rota>/page.tsx (Server Component)
   └─▶ interface/controllers/XController.list()  → DTO
         └─▶ interface/presenters/XPresenter      → ViewModel (string formatada, flags)
               └─▶ components/<...> (apresentacional puro)
```

## Onde encaixa no SOS Pet atual
Migrar incrementalmente: começar por **1 contexto** (ex.: Achados & Perdidos),
manter `lib/services/*` como ACL temporária até a `infrastructure/prisma` substituir.
