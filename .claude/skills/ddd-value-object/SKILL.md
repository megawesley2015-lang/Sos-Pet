---
name: ddd-value-object
description: Value Object (Implementing DDD) — objeto definido pelos seus atributos, sem identidade, imutável e auto-validado. Use ao modelar medidas, descrições e conceitos comparáveis por valor (Location, Species, Contact, Money).
---

# Value Object

> Implementing DDD (V. Vernon). Definido por seus atributos, **imutável**, sem id, e
> idealmente auto-validável. Dois VOs com os mesmos valores são iguais.

## Intenção
Tornar conceitos primitivos ricos e seguros: em vez de `latitude: number` solto,
um `Location` que valida e não pode ser mutado.

## No SOS Pet
```ts
// domain/value-objects/Location.ts
export class Location {
  private constructor(
    readonly latitude: number | null,
    readonly longitude: number | null,
    readonly neighborhood: string | null,
    readonly city: string,
  ) {}
  static create(p: { latitude?: number|null; longitude?: number|null; neighborhood?: string|null; city: string }) {
    if (!p.city) throw new DomainError('Cidade é obrigatória')
    if (p.latitude != null && (p.latitude < -90 || p.latitude > 90))
      throw new DomainError('Latitude inválida')
    return new Location(p.latitude ?? null, p.longitude ?? null, p.neighborhood ?? null, p.city)
  }
  equals(o: Location) { return this.city === o.city && this.latitude === o.latitude && this.longitude === o.longitude }
  withCity(city: string) { return Location.create({ ...this, city }) }   // imutável: retorna novo
}
```
Outros VOs do projeto: `Species`, `Contact` (telefone/whatsapp), `PetId`.

## Quando aplicar
- Sempre que um valor tem regra de validação ou comportamento próprio.

## Anti-padrões
- ❌ VO com setter (`location.city = ...`) — viola imutabilidade.
- ❌ Espalhar validação de lat/long em vários use cases.

## Relacionado
[[ddd-entity]] [[ddd-aggregate]] [[ca-boundaries]] [[prisma-orm-mapping]]
