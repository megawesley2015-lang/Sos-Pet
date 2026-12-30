---
name: ca-boundaries
description: Fronteiras arquiteturais e travessia de fronteira (Clean Architecture) — dados cruzam limites como estruturas simples (DTOs/Request-Response Models), nunca entidades ou rows de ORM. Use ao definir o que entra/sai de um use case.
---

# Boundaries & Boundary Crossing

> Clean Architecture (R. C. Martin). Linhas que separam componentes de software. O que
> cruza uma fronteira deve ser uma **estrutura de dados simples e isolada**.

## Intenção
Impedir que detalhes vazem entre camadas. A forma do dado que cruza não pode acoplar
o lado de dentro ao de fora.

## Regra
- Entrada do use case = **Request Model** (DTO de input).
- Saída do use case = **Response Model** (DTO de output).
- Nunca passe entidade de domínio, row de Prisma ou objeto do Next por uma fronteira.

## No SOS Pet
```ts
// application/dtos/ReportPet.ts
export interface ReportPetInput  { petId: string; reason: string }
export interface ReportPetOutput { reportCount: number; status: string }
```
O controller monta `ReportPetInput`; o presenter consome `ReportPetOutput`. A entity
`Pet` nunca aparece na assinatura pública do use case.

## Sentido da travessia
Quando o controle cruza para fora (use case → DB), a **dependência** ainda aponta
para dentro graças à inversão (`ca-dip`).

## Anti-padrões
- ❌ `return pet` (entidade) de um use case.
- ❌ Reaproveitar o tipo do Prisma como DTO de API.

## Relacionado
[[ca-dip]] [[ca-use-cases]] [[ca-dependency-rule]] [[ddd-value-object]]
