---
name: ca-coupling
description: Princípios de acoplamento de componentes (Clean Architecture) — ADP (sem ciclos), SDP (depender na direção da estabilidade) e SAP (estável = abstrato). Use ao revisar o grafo de dependências entre módulos.
---

# Acoplamento de Componentes — ADP · SDP · SAP

> Clean Architecture (R. C. Martin). Governam o **grafo de dependências** entre
> componentes.

| Princípio | Regra |
|-----------|-------|
| **ADP** Acyclic Dependencies | O grafo de dependências não pode ter ciclos |
| **SDP** Stable Dependencies | Dependa na direção da **estabilidade** (de instável → estável) |
| **SAP** Stable Abstractions | Um componente estável deve ser **abstrato** (interfaces) |

## No SOS Pet
- `domain/` é o mais **estável e abstrato** → ninguém de fora o faz mudar; ele não
  depende de nada (SDP + SAP).
- `interface/` e `infrastructure/` são **instáveis** (mudam com Next/Prisma) e
  dependem de `application` + `domain`, nunca o contrário.
- Ciclo proibido: `domain → infrastructure → domain`. Quebrar com uma port (DIP).

## Como detectar ciclos
`npx madge --circular src/` no gate do orquestrador.

## Anti-padrões
- ❌ `domain` importando algo de `interface` (cria ciclo + inverte estabilidade).

## Relacionado
[[ca-cohesion]] [[ca-dependency-rule]] [[ca-dip]]
