---
name: ddd-repository
description: Repository (Implementing DDD) — ilusão de coleção em memória para um agregado, abstraindo a persistência; uma interface (port) por aggregate root. Use ao definir como agregados são carregados e salvos.
---

# Repository

> Implementing DDD (V. Vernon). Simula uma coleção em memória de **um tipo de
> aggregate root**. Esconde o mecanismo de persistência atrás de uma interface.

## Princípios
1. **Um repositório por aggregate root** (não por tabela).
2. A interface (port) vive na **aplicação/domínio**; a impl vive na **infra** (`ca-dip`).
3. Devolve **agregados de domínio**, não rows (tradução no mapper — `prisma-orm-mapping`).
4. Métodos na Linguagem Ubíqua: `findById`, `nearbyLostPets`, não `selectStar`.

## No SOS Pet
```ts
// application/ports/PetRepository.ts  (port — alto nível)
export interface PetRepository {
  findById(id: string): Promise<Pet | null>
  save(pet: Pet): Promise<void>
  nearbyLost(location: Location, km: number): Promise<Pet[]>
}
```
Implementações intercambiáveis (`ca-lsp`): `PrismaPetRepository` (prod),
`SupabaseLegacyPetGateway` (ACL durante migração), `InMemoryPetRepository` (testes).

## Quando aplicar
- Todo aggregate root que precisa ser persistido/recuperado.

## Anti-padrões
- ❌ Repositório expondo query builder/Prisma para o use case.
- ❌ Um "PetRepository" que também salva Avistamentos (dois aggregate roots).

## Relacionado
[[ddd-aggregate]] [[ca-dip]] [[ca-isp]] [[prisma-orm-mapping]] [[ddd-anti-corruption-layer]]
