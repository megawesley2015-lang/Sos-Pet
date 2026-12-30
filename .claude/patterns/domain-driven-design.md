# Mapa de Padrões — *Implementing Domain-Driven Design* (Vaughn Vernon)

> Vaughn Vernon, *Implementing Domain-Driven Design* (2013). Mapeamento para skills
> do SOS Pet.

## 1. Design Estratégico

| Padrão | Essência | Skill |
|--------|----------|-------|
| **Ubiquitous Language** | Linguagem única entre devs e domínio, refletida no código | `ddd-ubiquitous-language` |
| **Bounded Context** | Fronteira explícita onde um modelo e sua linguagem são consistentes | `ddd-bounded-context` |
| **Subdomains** | Core / Supporting / Generic — onde investir esforço de modelagem | `ddd-subdomains` |
| **Context Mapping** | Relações entre contextos: Partnership, Shared Kernel, Customer-Supplier, Conformist, ACL, OHS, Published Language, Separate Ways | `ddd-context-mapping` |
| **Anti-Corruption Layer (ACL)** | Camada tradutora que isola o modelo de um sistema externo/legado | `ddd-anti-corruption-layer` |

### Bounded Contexts candidatos no SOS Pet
- **Achados & Perdidos** (pets lost/found, avistamentos, matching)
- **Adoção/ONG** (shelters, adoções, prontuário, vacinas)
- **Diretório de Prestadores** (prestadores, avaliações)
- **Loja/Plaquinhas** (catálogo Printful, pedidos, pagamento)
- **Identidade & Acesso** (profiles, auth) — subdomínio *generic*

## 2. Design Tático (building blocks)

| Padrão | Essência | Skill |
|--------|----------|-------|
| **Entity** | Identidade contínua ao longo do tempo; mutável | `ddd-entity` |
| **Value Object** | Definido por atributos, imutável, sem identidade | `ddd-value-object` |
| **Aggregate** | Cluster de objetos com uma raiz e fronteira de consistência transacional | `ddd-aggregate` |
| **Domain Event** | Algo relevante que aconteceu no domínio (passado) | `ddd-domain-event` |
| **Domain Service** | Operação de domínio sem lar natural numa entity/VO | `ddd-domain-service` |
| **Application Service** | Orquestra casos de uso; fronteira do domínio; transações | `ddd-application-service` |
| **Repository** | Coleção-ilusão para agregados; abstrai persistência | `ddd-repository` |
| **Factory** | Encapsula criação complexa de agregados/VOs | `ddd-factory` |
| **Module** | Partição nomeada do modelo dentro de um contexto | `ddd-module` |
| **Specification** | Predicado de regra de negócio reutilizável e combinável | `ddd-specification` |
| **Event Sourcing** | Persistir a sequência de eventos como fonte da verdade | `ddd-event-sourcing` |

## 3. Como tático e estratégico se encaixam

```
Subdomain ──contém──▶ Bounded Context ──fala──▶ Ubiquitous Language
                           │
                           ├── Module (partição)
                           │     └── Aggregate (raiz + fronteira de consistência)
                           │           ├── Entity (identidade)
                           │           ├── Value Object (imutável)
                           │           └── Domain Event (emitido)
                           ├── Repository (1 por Aggregate)
                           ├── Factory / Domain Service / Specification
                           └── Application Service (orquestra, transação)
```

## 4. Regras práticas de agregado (Vernon, "Effective Aggregate Design")

1. Modele agregados **pequenos**; prefira referenciar outros agregados por **id**.
2. Uma transação = **um** agregado. Consistência entre agregados é **eventual** (via Domain Events).
3. Invariantes ficam **dentro** da raiz do agregado.

## 5. Tradução para o SOS Pet (exemplo)

`Pet` é a raiz do agregado em *Achados & Perdidos*. `Location` (lat/long/bairro),
`Species`, `Contact` (telefone/whatsapp) são **Value Objects**. `PetReportedLost`
e `PetResolved` são **Domain Events**. `PetRepository` (port) é implementado por
`PrismaPetRepository` (infra). O `MatchingService` é um **Domain Service**.
