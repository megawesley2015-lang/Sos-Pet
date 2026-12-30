---
name: ddd-bounded-context
description: Bounded Context (Implementing DDD) — fronteira explícita dentro da qual um modelo e sua Linguagem Ubíqua são consistentes. Use ao decidir onde um conceito começa/termina e ao separar módulos.
---

# Bounded Context

> Implementing DDD (V. Vernon). Uma fronteira semântica: dentro dela, cada termo tem
> um significado único e o modelo é internamente consistente.

## Intenção
Evitar o "Big Ball of Mud" onde `Pet` significa coisas diferentes para adoção, busca
e loja. Cada contexto tem seu próprio modelo de `Pet`.

## No SOS Pet
| Bounded Context | `Pet` significa |
|-----------------|-----------------|
| Achados & Perdidos | animal perdido/encontrado, com localização e contato |
| Adoção/ONG | animal sob tutela do abrigo, com prontuário e vacinas |
| Loja/Plaquinha | irrelevante — aqui o agregado é `Produto`/`Pedido` |

Cada contexto = um módulo `src/modules/<ctx>/` com seu próprio agregado, sem
compartilhar entidades cruas. A integração ocorre por id + eventos (`ddd-context-mapping`).

## Quando aplicar
- Quando o mesmo nome carrega significados conflitantes.
- Ao definir os limites de um módulo do scaffold.

## Anti-padrões
- ❌ Uma entidade `Pet` gigante servindo a todos os contextos.
- ❌ Modelo "canônico" único forçado sobre o sistema inteiro.

## Relacionado
[[ddd-ubiquitous-language]] [[ddd-context-mapping]] [[ddd-subdomains]] [[ca-cohesion]]
