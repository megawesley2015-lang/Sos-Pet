---
name: ca-use-cases
description: Camada de Use Cases (Clean Architecture) — regras de negócio específicas da aplicação; interactors que orquestram entities e ports para realizar uma intenção do usuário. Use ao implementar uma ação/fluxo do sistema.
---

# Use Cases — Application Business Rules

> Clean Architecture (R. C. Martin). Orquestram o fluxo de dados de/para as entities
> para cumprir um objetivo da aplicação. Dependem de entities; não dependem de UI/DB.

## Intenção
Um use case = uma intenção do usuário ("denunciar pet", "registrar avistamento").
Recebe um Request Model (DTO), usa ports, devolve um Response Model.

## No SOS Pet
```ts
// application/use-cases/ReportPet.ts
export class ReportPet {
  constructor(
    private readonly pets: PetRepository,
    private readonly events: DomainEventBus,
  ) {}
  async run(input: ReportPetInput): Promise<ReportPetOutput> {
    const pet = await this.pets.findById(input.petId)
    if (!pet) throw new NotFoundError('pet')
    pet.report(input.reason)                 // regra de negócio na entity
    await this.pets.save(pet)
    this.events.publishAll(pet.pullEvents())  // PetReported → notifica admin
    return { reportCount: pet.reportCount }
  }
}
```

## Quando aplicar
- Toda ação que coordena domínio + persistência + efeitos colaterais.

## Anti-padrões
- ❌ Use case retornando entidade crua ou row de Prisma (use Response Model — `ca-boundaries`).
- ❌ Lógica de formatação para UI dentro do use case (vai no presenter).

## Relacionado
[[ddd-application-service]] [[ca-boundaries]] [[ca-dip]] [[ca-entities]]
