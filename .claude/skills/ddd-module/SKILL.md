---
name: ddd-module
description: Module (Implementing DDD) — partição nomeada do modelo dentro de um bounded context, com alta coesão interna e baixo acoplamento externo, refletindo a Linguagem Ubíqua. Use ao organizar pacotes/pastas dentro de um contexto.
---

# Module

> Implementing DDD (V. Vernon). Mais que um namespace técnico: um **módulo** agrupa
> conceitos do modelo que pertencem juntos, com nome da Linguagem Ubíqua.

## Intenção
Dar estrutura cognitiva ao modelo. Os módulos contam a história do domínio; alguém
lendo as pastas entende os conceitos sem abrir os arquivos.

## No SOS Pet
Dentro do bounded context `achados`, módulos por conceito de domínio (não por tipo técnico):
```
src/modules/achados/
├── domain/
│   ├── pet/          ← agregado Pet + VOs + eventos
│   ├── sighting/     ← agregado/entity Avistamento
│   └── matching/     ← MatchingService + MatchScore + Specifications
├── application/
├── infrastructure/
└── interface/
```
Cada submódulo é coeso (CCP/CRP — `ca-cohesion`) e depende minimamente dos outros.

## Quando aplicar
- O contexto cresceu e tem subáreas de modelo distintas.

## Anti-padrões
- ❌ Pastas só por tipo técnico (`interfaces/`, `classes/`) que escondem o domínio.
- ❌ Módulos com dependência circular entre si.

## Relacionado
[[ddd-bounded-context]] [[ca-screaming-architecture]] [[ca-cohesion]] [[ca-main-component]] [[module-scaffold]]
