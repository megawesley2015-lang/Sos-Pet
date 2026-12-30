---
name: ca-main-component
description: Main Component / Composition Root (Clean Architecture) — o ponto mais externo e impuro que instancia e injeta todas as dependências concretas, depois cede o controle às políticas. Use ao montar a wiring/DI de um módulo.
---

# Main Component — Composition Root

> Clean Architecture (R. C. Martin). O `Main` é o detalhe definitivo: cria objetos
> concretos, conecta-os (DI) e entrega o controle ao sistema. É o único lugar que
> conhece todos os detalhes.

## Intenção
Concentrar a montagem (qual repositório concreto, qual canal, qual gateway) num único
ponto, mantendo o resto do código dependente só de abstrações.

## No SOS Pet
```ts
// src/modules/achados/main.ts  (composition root do módulo)
import { prisma } from '@/lib/prisma'
import { PrismaPetRepository } from './infrastructure/prisma/PrismaPetRepository'
import { ReportPet } from './application/use-cases/ReportPet'
import { InMemoryEventBus } from './infrastructure/events/InMemoryEventBus'

const pets   = new PrismaPetRepository(prisma)
const events = new InMemoryEventBus()

export const reportPet = new ReportPet(pets, events)   // injeção
// interface/controllers importa { reportPet } daqui — nunca instancia infra direto
```

## Quando aplicar
- Uma vez por módulo; é onde a spec #12 do orquestrador costura tudo.

## Anti-padrões
- ❌ `new PrismaPetRepository()` dentro de um use case ou controller.
- ❌ Vários pontos de wiring espalhados.

## Relacionado
[[ca-dip]] [[ddd-module]] [[sos-pet-12spec-orchestrator]] [[ca-frameworks-drivers]]
