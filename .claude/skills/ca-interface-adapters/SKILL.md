---
name: ca-interface-adapters
description: Camada de Interface Adapters (Clean Architecture) — controllers, presenters e gateways que convertem dados entre o formato dos use cases e o formato do mundo externo (web/DB). Use ao escrever route handlers ou adaptar entrada/saída.
---

# Interface Adapters — Controllers, Presenters, Gateways

> Clean Architecture (R. C. Martin). Convertem dados do formato mais conveniente
> para use cases/entities ↔ formato conveniente para web, DB ou serviços externos.

## Os três papéis
- **Controller**: traduz entrada externa (HTTP request) → Request Model do use case.
- **Presenter**: traduz Response Model → View Model (string/flags prontos para UI).
- **Gateway**: interface para serviços externos, implementada na infra.

## No SOS Pet
```ts
// interface/controllers/PetController.ts
export const PetController = {
  async report(req: Request) {
    const body = reportPetSchema.parse(await req.json())     // Zod aqui, não no domínio
    const out = await reportPet.run({ petId: body.petId, reason: body.reason })
    return ok(out)                                            // lib/api-response
  },
}
// app/api/reports/[id]/route.ts apenas chama PetController.report(req)
```

## Quando aplicar
- Sempre que um `route.ts` precisa falar com um use case.

## Anti-padrões
- ❌ Regra de negócio no controller.
- ❌ Controller acessando Prisma direto (deve passar pelo use case).

## Relacionado
[[ca-humble-object]] [[ca-boundaries]] [[ca-frameworks-drivers]] [[ddd-anti-corruption-layer]]
