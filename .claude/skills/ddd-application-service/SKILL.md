---
name: ddd-application-service
description: Application Service (Implementing DDD) — fronteira do domínio; orquestra o caso de uso, controla transação e segurança, sem conter regra de negócio. Equivale ao Use Case/Interactor do Clean Architecture. Use ao expor uma operação do domínio para o mundo.
---

# Application Service

> Implementing DDD (V. Vernon). A fina camada que recebe o comando, carrega agregados
> via repositório, invoca a regra de domínio, persiste e publica eventos. **Não contém
> regra de negócio** — só coordena.

## Relação com Clean Architecture
Application Service (DDD) ≡ Use Case / Interactor (`ca-use-cases`). Mesmo papel, dois
vocabulários.

## No SOS Pet
```ts
// application/use-cases/ResolvePet.ts  (application service)
export class ResolvePet {
  constructor(
    private readonly pets: PetRepository,
    private readonly tx: UnitOfWork,
    private readonly events: DomainEventBus,
  ) {}
  async run(input: { petId: string; requesterId: string }): Promise<void> {
    await this.tx.run(async () => {
      const pet = await this.pets.findById(input.petId)
      if (!pet) throw new NotFoundError('pet')
      if (pet.ownerId !== input.requesterId) throw new ForbiddenError()  // autorização
      pet.markResolved()                  // regra de negócio fica na entity
      await this.pets.save(pet)
      this.events.publishAll(pet.pullEvents())
    })
  }
}
```

## Responsabilidades (e só elas)
Transação · autorização · carregar/salvar via repositório · publicar eventos ·
montar Response Model.

## Anti-padrões
- ❌ `if (pet.status !== 'active')` dentro do application service (isso é da entity).
- ❌ Application service retornando entidade crua (use Response Model — `ca-boundaries`).

## Relacionado
[[ca-use-cases]] [[ddd-domain-service]] [[ddd-repository]] [[ca-boundaries]]
