---
name: ddd-subdomains
description: Subdomínios (Implementing DDD) — Core, Supporting e Generic; classificam onde concentrar esforço de modelagem e investimento. Use ao priorizar onde aplicar DDD tático rigoroso vs. solução pronta.
---

# Subdomains — Core · Supporting · Generic

> Implementing DDD (V. Vernon). Nem todo subdomínio merece o mesmo investimento.

| Tipo | Definição | Estratégia |
|------|-----------|------------|
| **Core** | Vantagem competitiva, razão de existir | DDD tático rigoroso, melhor time |
| **Supporting** | Necessário mas não diferencial | Modelagem simples, pode terceirizar |
| **Generic** | Resolvido por qualquer um | Comprar/usar pronto (lib, SaaS) |

## No SOS Pet
- **Core:** Achados & Perdidos + Matching (localizar pets é a missão).
- **Supporting:** Adoção/ONG, Diretório de Prestadores.
- **Generic:** Identidade/Auth (Supabase Auth), Pagamento (Mercado Pago), Email (Resend).

## Quando aplicar
- Antes de decidir esforço: investir DDD pesado só no Core; nos Generic, plugar serviço.

## Implicação prática
O orquestrador roda as 12 specs completas no **Core**; em subdomínios Generic,
basta um adapter fino (ACL) sobre o serviço externo.

## Anti-padrões
- ❌ Reescrever auth/pagamento do zero (Generic) com DDD elaborado.
- ❌ Tratar o Core (matching) como CRUD raso.

## Relacionado
[[ddd-bounded-context]] [[ddd-anti-corruption-layer]] [[ddd-domain-service]]
