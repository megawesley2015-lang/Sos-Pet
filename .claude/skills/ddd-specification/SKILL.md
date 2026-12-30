---
name: ddd-specification
description: Specification (Implementing DDD) — encapsula uma regra de negócio como um predicado reutilizável e combinável (and/or/not), usado para validação, seleção e construção sob demanda. Use ao expressar critérios de negócio repetidos.
---

# Specification

> Implementing DDD (V. Vernon). Objeto que responde "este candidato satisfaz a regra?".
> Combinável com `and`/`or`/`not`, reutilizável em validação, consulta e seleção.

## Intenção
Tirar regras de negócio espalhadas em `if`s e dar-lhes nome, teste e composição.

## No SOS Pet
```ts
// domain/specifications/MatchableSighting.ts
export class SameSpeciesSpec implements Specification<Sighting> {
  constructor(private readonly pet: Pet) {}
  isSatisfiedBy(s: Sighting) { return this.pet.species().equals(s.species()) }
}
export class WithinRadiusSpec implements Specification<Sighting> {
  constructor(private readonly pet: Pet, private readonly km: number) {}
  isSatisfiedBy(s: Sighting) { return this.pet.location().distanceTo(s.location()) <= this.km }
}
// composição
const candidate = new SameSpeciesSpec(pet).and(new WithinRadiusSpec(pet, 5))
const matches = sightings.filter(s => candidate.isSatisfiedBy(s))
```

## Quando aplicar
- A mesma regra aparece em validação + filtro de busca + seleção.
- Critérios de negócio que mudam e precisam de teste isolado.

## Anti-padrões
- ❌ Repetir o mesmo conjunto de `if`s em três lugares.
- ❌ Spec que acessa o banco (mantenha pura; a tradução para query fica na infra).

## Relacionado
[[ddd-domain-service]] [[ca-ocp]] [[ddd-aggregate]] [[matching-algorithm-logic]]
