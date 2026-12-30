---
name: ca-dip
description: Dependency Inversion Principle (Clean Architecture) — módulos de alto nível e detalhes dependem de abstrações; o fluxo de controle e o de dependência de código apontam em direções opostas. Use ao conectar use cases a repositórios/serviços externos.
---

# DIP — Dependency Inversion Principle

> Clean Architecture (R. C. Martin). O coração da arquitetura. Políticas (use cases)
> não dependem de detalhes (Prisma/HTTP); ambos dependem de **abstrações** definidas
> pela política.

## Intenção
Inverter a seta de dependência de código: o use case declara a **port**; a infra
**implementa** a port. Em runtime o controle vai use case → infra; em compilação a
dependência vai infra → use case.

## No SOS Pet
```ts
// application/ports/PetRepository.ts  (alto nível DEFINE a abstração)
export interface PetRepository { findById(id: string): Promise<Pet | null> }

// application/use-cases/ShowPet.ts   (depende só da port)
export class ShowPet {
  constructor(private readonly pets: PetRepository) {}
  run(id: string) { return this.pets.findById(id) }
}

// infrastructure/prisma/PrismaPetRepository.ts (detalhe IMPLEMENTA a port)
export class PrismaPetRepository implements PetRepository { /* ... */ }
```
A injeção acontece no Main/composition root (`ca-main-component`).

## Anti-padrões
- ❌ `import { prisma } from '@/lib/prisma'` dentro de um use case.
- ❌ Domínio importando `@supabase/supabase-js`.

## Relacionado
[[ca-dependency-rule]] [[ca-main-component]] [[ddd-repository]] [[ca-boundaries]]
