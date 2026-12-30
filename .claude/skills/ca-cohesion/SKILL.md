---
name: ca-cohesion
description: Princípios de coesão de componentes (Clean Architecture) — REP, CCP e CRP guiam o que agrupar num componente liberável. Use ao decidir os limites de um módulo/pacote.
---

# Coesão de Componentes — REP · CCP · CRP

> Clean Architecture (R. C. Martin). Três forças (em tensão) sobre o que pertence
> ao mesmo componente liberável.

| Princípio | Regra | Implicação |
|-----------|-------|------------|
| **REP** Reuse/Release Equivalence | A unidade de reúso é a unidade de release | Componente tem versão e changelog próprios |
| **CCP** Common Closure | Junte o que muda junto, pelas mesmas razões | Minimiza componentes tocados por uma mudança |
| **CRP** Common Reuse | Não obrigue quem usa um pouco a depender de tudo | Evita releases por mudanças irrelevantes |

> CCP ≈ SRP em nível de componente. CRP ≈ ISP em nível de componente.

## No SOS Pet
O módulo `src/modules/achados/` agrupa Pet + Avistamento + Matching porque mudam
juntos (CCP) e são reusados juntos pelo fluxo de busca (CRP). Já `Loja/Printful`
muda por razões totalmente diferentes → componente separado.

## Quando aplicar
- Ao definir as fronteiras de um bounded context / pacote.

## Anti-padrões
- ❌ Pacote "utils" que tudo importa e que muda por qualquer motivo.

## Relacionado
[[ca-coupling]] [[ddd-module]] [[ddd-bounded-context]]
