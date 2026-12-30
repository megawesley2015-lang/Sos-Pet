---
name: ca-lsp
description: Liskov Substitution Principle (Clean Architecture) — subtipos devem ser substituíveis por seus tipos base sem quebrar o contrato esperado. Use ao criar implementações de uma interface/port ou hierarquias de tipos.
---

# LSP — Liskov Substitution Principle

> Clean Architecture (R. C. Martin). Qualquer implementação de uma interface deve
> honrar o **contrato** dela — pré-condições não mais fortes, pós não mais fracas.

## Intenção
Garantir que trocar uma implementação por outra (ex.: repositório) não introduza
comportamento surpreendente que force `if (impl instanceof X)`.

## No SOS Pet
`PetRepository.save(pet)` deve persistir e ser idempotente em **todas** as impls:
```ts
PrismaPetRepository.save()      // upsert — ok
InMemoryPetRepository.save()    // map.set — ok, mesmo contrato (usado em testes)
```
Se `InMemory` lançasse erro ao re-salvar o mesmo id e `Prisma` não, violaria LSP e
os testes deixariam de representar a produção.

## Quando aplicar
- Toda vez que houver mais de uma implementação de uma port (prod + teste contam).

## Anti-padrões
- ❌ Subtipo que lança `NotSupported` em método herdado.
- ❌ `if (repo instanceof PrismaPetRepository)` no use case.

## Relacionado
[[ca-dip]] [[ddd-repository]] [[ca-boundaries]]
