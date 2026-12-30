---
name: ddd-context-mapping
description: Context Mapping (Implementing DDD) — padrões de relacionamento e integração entre bounded contexts (Partnership, Shared Kernel, Customer-Supplier, Conformist, ACL, OHS, Published Language, Separate Ways). Use ao integrar módulos ou sistemas externos.
---

# Context Mapping

> Implementing DDD (V. Vernon). Como bounded contexts se relacionam, técnica e
> organizacionalmente.

| Padrão | Quando |
|--------|--------|
| **Partnership** | Dois contextos sobem/caem juntos; coordenação mútua |
| **Shared Kernel** | Subconjunto pequeno de modelo compartilhado explicitamente |
| **Customer-Supplier** | Upstream serve downstream com compromisso |
| **Conformist** | Downstream adota o modelo do upstream sem tradução |
| **Anti-Corruption Layer** | Downstream traduz e se protege do upstream (`ddd-anti-corruption-layer`) |
| **Open Host Service (OHS)** | Upstream expõe API/protocolo estável para muitos |
| **Published Language** | Linguagem de troca bem definida (JSON schema, eventos) |
| **Separate Ways** | Sem integração; cada um por si |

## No SOS Pet
```
Achados&Perdidos ──Published Language(evento PetReportedLost)──▶ Notificações
Adoção/ONG       ──Customer-Supplier──▶ n8n (webhook adoção)
Loja             ──ACL──▶ Printful (API externa) / Mercado Pago
Identidade       ──Conformist──▶ Supabase Auth (adota o modelo do provedor)
```

## Quando aplicar
- Sempre que dados/eventos cruzam a fronteira de um contexto.

## Anti-padrões
- ❌ Importar a entidade de outro contexto direto (acopla modelos; use evento/DTO).

## Relacionado
[[ddd-bounded-context]] [[ddd-anti-corruption-layer]] [[ddd-domain-event]] [[ca-boundaries]]
