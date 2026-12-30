---
name: ddd-anti-corruption-layer
description: Anti-Corruption Layer (Implementing DDD) — camada tradutora que isola o modelo de domínio de um sistema externo/legado, convertendo entre os dois vocabulários. Use ao integrar Supabase, Printful, Mercado Pago ou n8n sem deixar o modelo deles vazar.
---

# Anti-Corruption Layer (ACL)

> Implementing DDD (V. Vernon). Uma camada que traduz entre o seu modelo limpo e o
> modelo (frequentemente bagunçado) de um sistema externo, impedindo contaminação.

## Intenção
Que conceitos externos (formato do Printful, payload do Mercado Pago, schema legado
do Supabase) **não** vazem para o domínio. A ACL fala "externo" de um lado e
"Linguagem Ubíqua" do outro.

## No SOS Pet
Durante a migração, o Supabase legado é um sistema externo. A ACL traduz:
```ts
// infrastructure/acl/SupabaseLegacyPetGateway.ts
export class SupabaseLegacyPetGateway implements PetRepository {
  async findById(id: string): Promise<Pet | null> {
    const { data } = await supabase.from('pets').select('...').eq('id', id).single()
    if (!data) return null
    return Pet.rehydrate({                 // traduz row legado → agregado limpo
      id: data.id, ownerId: data.owner_id, name: data.name,
      kind: data.kind, status: data.status,
      location: Location.create({ city: data.city, latitude: data.latitude, longitude: data.longitude }),
      species: Species.create(data.species),
    })
  }
  async save(pet: Pet) { /* traduz agregado → colunas legadas */ }
}
```
Quando o módulo migrar para Prisma, troca-se a ACL por `PrismaPetRepository` sem
tocar no domínio.

## Quando aplicar
- Integração com qualquer serviço externo ou banco legado (subdomínios Generic).

## Anti-padrões
- ❌ Usar o tipo do payload externo como se fosse entidade de domínio.

## Relacionado
[[ddd-context-mapping]] [[ddd-repository]] [[prisma-orm-mapping]] [[ca-interface-adapters]]
