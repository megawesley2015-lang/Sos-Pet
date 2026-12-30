---
name: ddd-entity
description: Entity (Implementing DDD) — objeto de domínio definido por uma identidade contínua no tempo, não por seus atributos; mutável. Use ao modelar algo que precisa ser rastreado mesmo quando seus dados mudam.
---

# Entity

> Implementing DDD (V. Vernon). Definida por **identidade** (id estável), não por
> valores. Dois pets com os mesmos atributos são pets diferentes.

## Intenção
Modelar conceitos com continuidade: o mesmo `Pet` ao longo do tempo, mesmo que mude
de status, foto ou descrição.

## No SOS Pet
```ts
// domain/entities/Sighting.ts  (avistamento de um pet)
export class Sighting {
  private constructor(
    public readonly id: SightingId,
    private location: Location,
    private seenAt: Date,
    private note: string,
  ) {}
  static register(input: { location: Location; note: string }): Sighting {
    return new Sighting(SightingId.new(), input.location, new Date(), input.note)
  }
  equals(other: Sighting) { return this.id.equals(other.id) }  // identidade, não valor
}
```

## Quando aplicar
- O conceito é rastreado por id e seus atributos mudam ao longo da vida.

## Anti-padrões
- ❌ Comparar entidades por todos os campos.
- ❌ Entity anêmica: só getters/setters, regra de negócio fora dela.

## Relacionado
[[ddd-value-object]] [[ddd-aggregate]] [[ca-entities]]
