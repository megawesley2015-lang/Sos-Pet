---
name: ca-srp
description: Single Responsibility Principle (Clean Architecture) — um módulo deve ter uma, e só uma, razão para mudar, ou seja, responder a um único ator. Use ao decidir como dividir classes/arquivos ou quando uma classe serve a vários atores.
---

# SRP — Single Responsibility Principle

> Clean Architecture (R. C. Martin), parte III. "Um módulo deve ter uma só razão
> para mudar" = responder a **um único ator**.

## Intenção
Separar código que muda por motivos diferentes (atores diferentes). Acoplar lógica
de atores distintos cria conflitos de merge e mudanças acidentais.

## No SOS Pet
`lib/services/pets.ts` hoje mistura três atores:
- regra do **tutor** (validar dados do pet),
- relatório do **admin** (contagem de denúncias),
- formato para a **UI** (texto do card).

SRP separa em três:
```
domain/aggregates/Pet.ts          → regra do tutor (negócio)
application/use-cases/ReportPet.ts → fluxo de moderação (admin)
interface/presenters/PetPresenter.ts → formatação (UI)
```

## Quando aplicar
- Uma classe é editada por times/motivos diferentes.
- Métodos de uma classe servem a públicos distintos.

## Anti-padrões
- ❌ "God service" (`lib/services/X.ts`) que faz validação + persistência + formatação.

## Relacionado
[[ca-cohesion]] [[ddd-domain-service]] [[ca-humble-object]]
