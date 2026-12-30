---
name: ca-screaming-architecture
description: Screaming Architecture (Clean Architecture) — a estrutura de pastas deve gritar o domínio (o que o sistema faz), não o framework usado. Use ao organizar diretórios de um módulo ou repositório.
---

# Screaming Architecture

> Clean Architecture (R. C. Martin). Ao olhar a raiz do projeto, ela deve "gritar"
> *SOS Pet — achados, adoção, prestadores*, não "*Next.js app*".

## Intenção
A arquitetura comunica intenção de negócio. O framework é um detalhe que aparece
nas bordas, não no topo da hierarquia.

## No SOS Pet
Em vez de organizar só por tipo técnico (`app/`, `components/`, `lib/services/`),
o núcleo de negócio fica em módulos de domínio:
```
src/modules/
├── achados/        ← grita "achados e perdidos"
├── adocao/         ← grita "adoção/ONG"
├── prestadores/
└── loja/
```
Cada um com `domain/ application/ infrastructure/ interface/`. O `app/` do Next vira
fina casca de roteamento que delega aos módulos.

## Quando aplicar
- Ao iniciar um módulo novo ou planejar a migração incremental.

## Anti-padrões
- ❌ Toda a regra de negócio escondida em `lib/services/*` sem fronteira de contexto.

## Relacionado
[[ddd-bounded-context]] [[ddd-module]] [[module-scaffold]] [[ca-cohesion]]
