---
name: ddd-domain-event
description: Domain Event (Implementing DDD) — registro imutável de algo relevante que aconteceu no domínio, no passado, usado para consistência eventual entre agregados e integração entre contextos. Use ao propagar efeitos de uma mudança de estado.
---

# Domain Event

> Implementing DDD (V. Vernon). Algo que o negócio se importa que **aconteceu**.
> Nome no passado: `PetReportedLost`, `PetResolved`.

## Intenção
Desacoplar o que causa do que reage. O agregado emite o evento; handlers em outros
agregados/contextos reagem (consistência eventual).

## No SOS Pet
```ts
// domain/events/PetReportedLost.ts
export class PetReportedLost implements DomainEvent {
  readonly occurredOn = new Date()
  constructor(readonly petId: PetId, readonly location: Location) {}
}
```
O agregado acumula eventos; o use case os publica após salvar:
```ts
await pets.save(pet)
events.publishAll(pet.pullEvents())   // → handler dispara notificação de voluntários
```
Integração entre contextos usa o evento como Published Language (`ddd-context-mapping`).

## Quando aplicar
- Uma mudança de estado precisa disparar efeitos fora do agregado (notificar, indexar, integrar n8n).

## Anti-padrões
- ❌ Chamar diretamente o serviço de notificação de dentro da entity (acopla; perde transação).
- ❌ Evento mutável ou no tempo presente (`ResolvePet`).

## Relacionado
[[ddd-aggregate]] [[ddd-event-sourcing]] [[ddd-context-mapping]] [[ca-use-cases]]
