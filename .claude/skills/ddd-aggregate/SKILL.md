---
name: ddd-aggregate
description: Aggregate e Aggregate Root (Implementing DDD) — cluster de entities/VOs tratado como unidade de consistência transacional, acessado apenas pela raiz. Use ao definir fronteiras de consistência e o que persistir junto.
---

# Aggregate & Aggregate Root

> Implementing DDD (V. Vernon). Um cluster de objetos com uma **raiz** e uma
> **fronteira de consistência**. Tudo de fora acessa só a raiz.

## Regras de design eficaz (Vernon)
1. Agregados **pequenos**.
2. Referencie outros agregados **por id**, não por objeto.
3. **Uma transação = um agregado**. Entre agregados, consistência **eventual** via eventos.
4. Invariantes vivem **dentro** da raiz.

## No SOS Pet
`Pet` é a raiz; protege invariantes e expõe operações de negócio:
```ts
// domain/aggregates/Pet.ts
export class Pet {
  private events: DomainEvent[] = []
  private constructor(
    readonly id: PetId, readonly ownerId: string,   // referência ao Profile por id
    private name: string, private species: Species,
    private kind: 'lost' | 'found',
    private status: 'active' | 'resolved' | 'removed',
    private location: Location, private reportCount = 0,
  ) {}

  static reportLost(p: { ownerId: string; name: string; species: Species; location: Location }): Pet {
    const pet = new Pet(PetId.new(), p.ownerId, p.name, p.species, 'lost', 'active', p.location)
    pet.events.push(new PetReportedLost(pet.id, p.location))   // consistência eventual
    return pet
  }
  markResolved() {
    if (this.status !== 'active') throw new DomainError('Só pets ativos podem ser resolvidos')
    this.status = 'resolved'
    this.events.push(new PetResolved(this.id))
  }
  report(reason: string) { this.reportCount += 1; this.events.push(new PetReported(this.id, reason)) }
  pullEvents() { const e = this.events; this.events = []; return e }
}
```

## Quando aplicar
- Ao decidir o que carregar/salvar junto e onde mora cada invariante.

## Anti-padrões
- ❌ Agregado gigante (`Pet` contendo lista de todos os avistamentos como objetos).
- ❌ Atualizar dois agregados na mesma transação.

## Relacionado
[[ddd-entity]] [[ddd-value-object]] [[ddd-domain-event]] [[ddd-repository]] [[prisma-orm-mapping]]
