---
name: ca-entities
description: Camada de Entities (Clean Architecture) — regras de negócio corporativas, o anel mais interno e estável, independente de aplicação, UI e banco. Use ao modelar regras que valeriam mesmo sem o app.
---

# Entities — Enterprise Business Rules

> Clean Architecture (R. C. Martin). O anel central. Encapsula as regras de negócio
> mais gerais e estáveis — as que existiriam mesmo sem software.

## Intenção
Concentrar a lógica que muda menos e por motivos de negócio puro. Não conhece use
cases, HTTP, Prisma nem Next.

## No SOS Pet
"Um pet só pode ser marcado como `resolved` se estiver `active`" é regra corporativa
— vive na entidade/agregado, não no controller:
```ts
// domain/aggregates/Pet.ts
markResolved() {
  if (this.status !== 'active') {
    throw new DomainError('Só pets ativos podem ser resolvidos')
  }
  this.status = 'resolved'
}
```

## Quando aplicar
- A regra valeria em qualquer interface (web, app, importação em lote, n8n).

## Anti-padrões
- ❌ Regra de negócio dentro do `route.ts` ou do componente React.
- ❌ Entity importando Prisma/Zod.

## Relacionado
[[ddd-entity]] [[ddd-aggregate]] [[ca-dependency-rule]] [[ca-use-cases]]
