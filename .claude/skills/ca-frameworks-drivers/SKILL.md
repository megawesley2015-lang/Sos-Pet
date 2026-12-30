---
name: ca-frameworks-drivers
description: Camada Frameworks & Drivers (Clean Architecture) — o anel externo de detalhes descartáveis: Next.js, Prisma, Supabase, UI. Use ao posicionar dependências de framework e mantê-las fora do núcleo.
---

# Frameworks & Drivers — o anel externo

> Clean Architecture (R. C. Martin). Onde vivem os **detalhes**: web framework, banco,
> UI. "Mantenha-os do lado de fora, onde podem causar pouco dano."

## Intenção
Tratar Next.js, Prisma e Supabase como detalhes plugáveis. O glue code aqui conecta
o mundo externo aos anéis internos, mas nenhuma regra de negócio mora aqui.

## No SOS Pet
- `app/**/page.tsx`, `app/api/**/route.ts` → Next (driver web)
- `prisma/schema.prisma`, `@prisma/client` → ORM (driver de dados)
- `components/**` → UI
- `lib/prisma.ts`, `lib/supabase/*` → conexões

Estes só chamam para **dentro** (controllers/use cases), nunca o contrário.

## Regra de ouro
Se trocar Next por outro framework, ou Prisma por outro ORM, **apenas este anel**
deveria mudar. Se o domínio quebrar, a Regra da Dependência foi violada.

## Anti-padrões
- ❌ `import { Pet } from '@prisma/client'` aparecendo em use cases/domínio.
- ❌ Server Action com 200 linhas de regra de negócio.

## Relacionado
[[ca-dependency-rule]] [[prisma-orm-mapping]] [[ca-main-component]] [[ca-interface-adapters]]
