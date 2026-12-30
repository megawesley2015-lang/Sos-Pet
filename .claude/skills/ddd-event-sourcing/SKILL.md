---
name: ddd-event-sourcing
description: Event Sourcing (Implementing DDD, apêndice) — persistir a sequência de Domain Events como fonte da verdade, reconstruindo o estado do agregado por replay. Use quando histórico/auditoria completos forem requisito. Avançado e opcional.
---

# Event Sourcing

> Implementing DDD (V. Vernon, apêndice A). Em vez de salvar o estado atual, persiste-se
> o **fluxo de eventos**; o estado é derivado por replay. Padrão avançado — adote só
> quando o domínio pede auditoria/histórico forte.

## Intenção
Ter a história completa do agregado (toda mudança é um fato registrado), permitindo
auditoria, reconstrução temporal e projeções.

## No SOS Pet — onde faz sentido
Histórico de um pet perdido: `PetReportedLost → SightingLinked → PetReported(spam) →
PetResolved`. Para reconstruir a jornada e auditar moderação, o event store guarda a
sequência.
```ts
// reconstrução por replay
const pet = Pet.rehydrateFromEvents(await eventStore.streamFor(petId))
```
Projeções (read models) alimentam a listagem `pets_public` sem consultar o store a cada vez.

## Trade-offs
- ✅ Auditoria total, time-travel, integração natural por eventos.
- ❌ Complexidade alta, versionamento de eventos, eventual consistency nas leituras.

## Quando aplicar
- Requisito explícito de histórico/auditoria. Caso contrário, persistência de estado
  com Prisma (`prisma-orm-mapping`) é suficiente — não use por modismo.

## Anti-padrões
- ❌ Event sourcing em todo agregado "porque é DDD".
- ❌ Misturar event store e estado mutável sem fronteira clara.

## Relacionado
[[ddd-domain-event]] [[ddd-aggregate]] [[ddd-subdomains]] [[prisma-orm-mapping]]
