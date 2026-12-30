---
name: ddd-domain-service
description: Domain Service (Implementing DDD) — operação de domínio significativa que não pertence naturalmente a uma entity ou value object, geralmente envolvendo vários agregados. Sem estado. Use quando a regra cruza entidades.
---

# Domain Service

> Implementing DDD (V. Vernon). Quando uma operação importante do domínio não tem lar
> natural numa entity/VO — frequentemente porque coordena vários agregados — ela vira
> um **serviço de domínio** (sem estado, nome de verbo/atividade).

## Intenção
Evitar empurrar regra de domínio para o use case (camada de aplicação) só porque ela
não cabe numa entidade. O domínio continua dono da regra.

## No SOS Pet
Matching entre um pet perdido e avistamentos é regra de domínio que envolve dois
conceitos — não pertence a `Pet` nem a `Sighting`:
```ts
// domain/services/MatchingService.ts
export class MatchingService {
  score(pet: Pet, sighting: Sighting): MatchScore {
    // distância geográfica + espécie + cor + janela de tempo → 0..1
    return MatchScore.from({
      distance: pet.location().distanceTo(sighting.location()),
      sameSpecies: pet.species().equals(sighting.species()),
    })
  }
}
```
É o **Core** do SOS Pet (`ddd-subdomains`), então merece modelagem cuidadosa.

## Quando aplicar
- A regra é de negócio, sem estado, e cruza agregados/VOs.

## Anti-padrões
- ❌ Service anêmico que só repassa para o repositório (isso é use case).
- ❌ Colocar lógica de matching dentro do controller.

## Relacionado
[[ddd-application-service]] [[ca-use-cases]] [[ddd-specification]] [[ddd-aggregate]]
