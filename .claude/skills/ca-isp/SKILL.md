---
name: ca-isp
description: Interface Segregation Principle (Clean Architecture) — não force um cliente a depender de métodos que não usa. Use ao desenhar ports/interfaces, preferindo várias interfaces pequenas e coesas a uma grande.
---

# ISP — Interface Segregation Principle

> Clean Architecture (R. C. Martin). Interfaces "gordas" criam dependências
> acidentais: quem usa um método é recompilado/afetado por mudanças em outro.

## Intenção
Quebrar interfaces grandes em papéis pequenos, para que cada cliente dependa só do
que realmente usa.

## No SOS Pet
Em vez de um `PetRepository` com 15 métodos (leitura, escrita, busca geo, contagem):
```ts
export interface PetReader { findById(id: string): Promise<Pet | null> }
export interface PetWriter { save(pet: Pet): Promise<void> }
export interface PetGeoQuery { nearby(loc: Location, km: number): Promise<Pet[]> }
```
O use case `ShowPet` depende só de `PetReader`. O job de matching usa `PetGeoQuery`.

## Quando aplicar
- Uma port cresce e clientes diferentes usam subconjuntos distintos.

## Anti-padrões
- ❌ "Fat repository" com tudo; clientes acoplados a métodos irrelevantes.

## Relacionado
[[ca-srp]] [[ca-dip]] [[ddd-repository]]
