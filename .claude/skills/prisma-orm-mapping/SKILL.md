---
name: prisma-orm-mapping
description: Como mapear Entities, Value Objects e Aggregates de DDD para modelos Prisma (mapeamento objeto-relacional), e implementar repositórios Prisma que devolvem objetos de domínio, não registros crus. Use ao criar prisma/schema.prisma ou um PrismaXRepository.
---

# Prisma ORM Mapping — DDD ↔ Prisma

> O Prisma vive na camada **mais externa** (`ca-frameworks-drivers`). O domínio
> nunca importa `@prisma/client`. Mappers traduzem nas duas direções.

## Princípios
1. **Aggregate = unidade de persistência.** O repositório carrega/salva o agregado inteiro.
2. **Value Objects** viram colunas embutidas (ou JSON), não tabelas próprias com id.
3. **Referência entre agregados por id** (FK escalar), nunca relação navegável que vaze a fronteira.
4. **Mapper** converte `PrismaPet` (row) → `Pet` (agregado de domínio) e volta. O use case nunca vê o row.

## Exemplo — `prisma/schema.prisma`
```prisma
model Pet {
  id            String   @id @default(uuid())
  ownerId       String                       // referência ao agregado Profile por id
  name          String
  species       String                       // VO Species (enum no domínio)
  kind          String                       // 'lost' | 'found'
  status        String   @default("active")
  // Value Object Location embutido:
  latitude      Float?
  longitude     Float?
  neighborhood  String?
  city          String
  createdAt     DateTime @default(now())
  @@index([city, status])
  @@map("pets")
}
```

## Mapper (infraestrutura)
```ts
// src/modules/achados/infrastructure/mappers/PetMapper.ts
import type { Pet as PrismaPet } from '@prisma/client'
import { Pet } from '../../domain/aggregates/Pet'
import { Location } from '../../domain/value-objects/Location'
import { Species } from '../../domain/value-objects/Species'

export const PetMapper = {
  toDomain(row: PrismaPet): Pet {
    return Pet.rehydrate({
      id: row.id,
      ownerId: row.ownerId,
      name: row.name,
      species: Species.create(row.species),
      kind: row.kind as 'lost' | 'found',
      status: row.status as 'active' | 'resolved' | 'removed',
      location: Location.create({
        latitude: row.latitude, longitude: row.longitude,
        neighborhood: row.neighborhood, city: row.city,
      }),
    })
  },
  toPersistence(pet: Pet) {
    const p = pet.toPrimitives()
    return {
      id: p.id, ownerId: p.ownerId, name: p.name,
      species: p.species, kind: p.kind, status: p.status,
      latitude: p.location.latitude, longitude: p.location.longitude,
      neighborhood: p.location.neighborhood, city: p.location.city,
    }
  },
}
```

## Repositório Prisma (implementa o port)
```ts
// src/modules/achados/infrastructure/prisma/PrismaPetRepository.ts
import { prisma } from '@/lib/prisma'
import type { PetRepository } from '../../application/ports/PetRepository'
import { PetMapper } from '../mappers/PetMapper'

export class PrismaPetRepository implements PetRepository {
  async findById(id: string) {
    const row = await prisma.pet.findUnique({ where: { id } })
    return row ? PetMapper.toDomain(row) : null
  }
  async save(pet: Pet) {
    const data = PetMapper.toPersistence(pet)
    await prisma.pet.upsert({ where: { id: data.id }, create: data, update: data })
  }
}
```

## Anti-padrões
- ❌ Retornar `PrismaPet` direto de um use case (vaza ORM através da fronteira — viola `ca-boundaries`).
- ❌ Colocar regra de negócio em `@@map`/hooks do Prisma.
- ❌ VO com `id` próprio só porque "o ORM pede".

## Relacionado
[[ddd-repository]] [[ca-boundaries]] [[ddd-aggregate]] [[ca-frameworks-drivers]]
