---
name: ddd-factory
description: Factory (Implementing DDD) — encapsula a criação complexa de agregados ou value objects, garantindo que nasçam em estado válido e com invariantes satisfeitas. Use quando a construção envolve regras além de um construtor simples.
---

# Factory

> Implementing DDD (V. Vernon). Quando criar um agregado/VO exige conhecimento que não
> deve poluir o objeto criado nem o cliente, use uma factory. Garante objeto **válido
> desde o nascimento**.

## Intenção
Centralizar montagem complexa (validações cruzadas, geração de id, eventos de criação)
para que o cliente não precise conhecer os detalhes.

## No SOS Pet
Factory methods estáticos no próprio agregado já cobrem a maioria dos casos:
```ts
Pet.reportLost({ ownerId, name, species, location })   // factory method (emite PetReportedLost)
```
Quando a criação depende de outro agregado ou de regra externa, use uma factory dedicada:
```ts
// domain/factories/PetFromSightingFactory.ts
export class PetFromSightingFactory {
  static createFoundPet(sighting: Sighting, finderId: string): Pet {
    return Pet.reportFound({
      ownerId: finderId,
      name: 'Sem nome',
      species: sighting.species(),
      location: sighting.location(),     // herda a localização do avistamento
    })
  }
}
```

## Quando aplicar
- Construção com invariantes cruzadas, geração de identidade ou montagem a partir de outro agregado.

## Anti-padrões
- ❌ Cliente montando o agregado campo a campo e podendo criá-lo inválido.
- ❌ Factory que também persiste (isso é repositório/use case).

## Relacionado
[[ddd-aggregate]] [[ddd-value-object]] [[ddd-entity]]
