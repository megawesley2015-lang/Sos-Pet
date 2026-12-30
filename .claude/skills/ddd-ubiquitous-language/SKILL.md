---
name: ddd-ubiquitous-language
description: Linguagem Ubíqua (Implementing DDD) — uma linguagem comum e rigorosa entre especialistas do domínio e desenvolvedores, refletida diretamente no código de um bounded context. Use ao nomear classes, métodos e eventos.
---

# Ubiquitous Language

> Implementing DDD (V. Vernon). Uma linguagem compartilhada por time e domínio,
> **dentro de um bounded context**, que aparece literalmente no código.

## Intenção
Eliminar tradução entre "linguagem de negócio" e "linguagem técnica". Se o protetor
diz "pet foi resgatado", o código tem `pet.markRescued()`, não `pet.setStatus(3)`.

## No SOS Pet — glossário de Achados & Perdidos
| Termo do domínio | No código |
|------------------|-----------|
| Pet perdido / encontrado | `kind: 'lost' \| 'found'` |
| Avistamento | `Sighting` (entity) |
| Reencontro | `pet.markResolved()` + evento `PetResolved` |
| Denúncia | `pet.report(reason)` + evento `PetReported` |
| Sentinela (rede de câmeras) | contexto `Sentinela` |

## Quando aplicar
- Antes de modelar: extraia o glossário com o especialista (ou do CLAUDE.md/PRD).
- A spec do orquestrador tem um bloco "Linguagem Ubíqua" obrigatório.

## Anti-padrões
- ❌ Nomes genéricos (`data`, `info`, `status=3`) que escondem o conceito.
- ❌ Mesmo termo com sentidos diferentes em contextos diferentes sem fronteira (use `ddd-bounded-context`).

## Relacionado
[[ddd-bounded-context]] [[ca-screaming-architecture]] [[ddd-entity]]
