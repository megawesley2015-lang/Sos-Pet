---
name: ca-dependency-rule
description: A Regra da Dependência (Clean Architecture) — dependências do código-fonte apontam só para dentro; nada de um anel interno conhece algo de um anel externo. Regra central que governa todas as camadas. Use sempre que um import cruzar camadas.
---

# The Dependency Rule

> Clean Architecture (R. C. Martin). A regra que sustenta tudo: **dependências de
> código-fonte apontam apenas para dentro**, em direção a políticas de alto nível.

## Os anéis (de fora para dentro)
```
Frameworks & Drivers → Interface Adapters → Use Cases → Entities
        (instável)                                      (estável)
nada interno menciona nada externo (nem nome de classe, função, variável)
```

## No SOS Pet — o que pode importar o quê
```
domain/         importa: (nada externo)        proibido: prisma, next, supabase, zod
application/    importa: domain, ports          proibido: prisma, next, impls de infra
infrastructure/ importa: application, domain    pode: @prisma/client, supabase
interface/      importa: application, domain    pode: next/server, zod
app/** (Next)   importa: interface/controllers  proibido: pular para infrastructure
```

## Travessia
Dados cruzam fronteiras como **DTOs simples** (`ca-boundaries`), nunca como entidades
de domínio nem rows de ORM. A inversão de dependência (`ca-dip`) é o mecanismo que
permite o controle fluir para fora enquanto a dependência aponta para dentro.

## Como o orquestrador fiscaliza
Cada subagente de camada é proibido de editar outras camadas; o gate roda
`madge --circular` + typecheck para flagrar violações.

## Anti-padrões
- ❌ Entity com `created_at: Date` vindo direto do Prisma e voltando pra UI sem mapper.

## Relacionado
[[ca-dip]] [[ca-boundaries]] [[ca-entities]] [[ca-use-cases]] [[ca-coupling]]
