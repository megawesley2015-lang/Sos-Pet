---
name: context-engineering
description: Coleção abrangente de boas práticas para context engineering, harness engineering, arquiteturas multi-agente e sistemas de agentes em produção. Use quando construir, otimizar, debugar ou projetar sistemas de agentes de IA. Por Murat Can Koylan (v2.3.0, MIT).
---

# Context Engineering Collection

> "Contexto não é apenas o texto do prompt — é o estado completo
> disponível ao modelo no momento da inferência."

## Quando usar
- Construindo sistemas de agentes do zero
- Otimizando performance de agentes existentes
- Debugando falhas relacionadas ao contexto
- Projetando arquiteturas multi-agente
- Implementando memória e persistência
- Criando harnesses de avaliação autônomos

---

## 1. Fundamentos de Context Engineering

### O que é "contexto"

O contexto completo inclui:
- System prompt / instruções do sistema
- Definições de tools/funções disponíveis
- Documentos recuperados (RAG)
- Histórico de mensagens
- Outputs de chamadas de ferramentas

### Padrões de degradação de contexto

```
Fenômenos conhecidos:
  Lost-in-the-middle    → modelo ignora informação no meio do contexto
  U-shaped attention    → prioriza início e fim, ignora meio
  Context overflow      → comportamento degradado ao aproximar limite
  Stale state drift     → memória de turnos anteriores contamina raciocínio
```

### Princípio de compressão
> "Otimize tokens-por-tarefa, não tokens-por-requisição."

---

## 2. Padrões Arquiteturais

### Multi-agent coordination (3 padrões dominantes)

```
1. SUPERVISOR / ORCHESTRATOR
   ┌──────────┐
   │ Orquest. │ → delega tarefas a workers especializados
   └──────────┘
        │
   ┌────┴────┐
   Worker  Worker

2. PEER-TO-PEER SWARM
   Agent ←→ Agent ←→ Agent
   Consenso distribuído, sem central

3. HIERARCHICAL
   Orquestrador principal
     → Sub-orquestradores por domínio
         → Workers especializados
```

### Quando usar sub-agentes

> "Sub-agentes isolam contexto, não simulam papéis."

Use sub-agentes quando:
- A tarefa tem contexto independente que não deve contaminar o agente principal
- Precisa de paralelismo real (fan-out)
- Quer limite de contexto menor para tarefa específica
- A tarefa tem duração longa e pode ser delegada

### Memory architectures

| Tipo | Implementação | Escopo |
|------|--------------|--------|
| Scratchpad | Mensagens de sistema | Sessão atual |
| Buffer | Janela deslizante de N mensagens | Sessão atual |
| External DB | Supabase, Redis, vector DB | Persistente |
| Knowledge Graph | Neo4j, Memgraph | Persistente, relacional |
| Filesystem | Arquivos .md no projeto | Persistente, human-readable |

### Filesystem como contexto ilimitado

> "O filesystem fornece interface única para armazenar, recuperar e
> atualizar contexto efetivamente ilimitado."

Padrão recomendado:
```
.agents/
├── product-marketing.md    # Contexto do produto (lido por todas as skills)
├── decisions/              # ADRs e decisões arquiteturais
├── memory/                 # Memória persistente entre sessões
└── state/                  # Estado atual de trabalho em progresso
```

---

## 3. Operational Excellence

### Context compression (compactação)

Estratégias em ordem de prioridade:
1. **Prefix caching** — mantenha contexto estático no início, adicione dinâmico no fim
2. **Latent briefing** — passe estado condensado entre orquestrador e workers
3. **Compactação automática** — sumarize histórico quando aproximar 80% do limite
4. **Sliding window** — mantenha apenas N mensagens recentes mais contexto fixo

### Latent Briefing (KV memory sharing)

```
Orquestrador → Worker:
  {
    "task": "...",
    "context_summary": "Em 3 parágrafos: o que foi feito, o que importa, o que está pendente",
    "relevant_files": ["path/to/file1.ts", "path/to/file2.ts"],
    "constraints": ["não modificar X", "manter Y compatível"]
  }
```

### Evaluation frameworks

Para harnesses confiáveis, use verificações determinísticas:
```
Determinístico (preferido):
  - Build passa? (npm run build)
  - TypeScript sem erros? (tsc --noEmit)
  - Testes passam? (vitest run)
  - Schema válido? (zod.parse)

Probabilístico (complementar):
  - LLM-as-judge com rubrica fixada
  - Comparação com golden examples
  - Score de similaridade com referência
```

---

## 4. Tool Design

### Princípio de consolidação de tools

Prefira **poucas tools poderosas** a **muitas tools granulares**:

```
❌ Ruim (granular):
  get_user_name(id)
  get_user_email(id)
  get_user_role(id)

✓ Bom (consolidado):
  get_user(id, fields: ['name', 'email', 'role'])
```

### Design de tool schemas

```typescript
{
  name: "search_pets",
  description: "Busca pets por critérios. Sempre retorna array (vazio se não encontrar).",
  parameters: {
    type: "object",
    properties: {
      species: { type: "string", enum: ["dog", "cat", "bird", "other"] },
      city: { type: "string" },
      status: { type: "string", enum: ["lost", "found"] },
      limit: { type: "number", default: 10, maximum: 50 }
    },
    required: ["city"]
  }
}
```

### Outputs estruturados sempre
```
Tool outputs devem ser:
  - JSON estruturado, não texto livre
  - Sempre no mesmo schema (sucesso ou erro)
  - Com indicador explícito de sucesso/falha
  - Com metadados de paginação quando relevante
```

---

## 5. Development Methodology

### Task-model fit

| Tipo de tarefa | Modelo recomendado | Por quê |
|---------------|-------------------|---------|
| Workers frequentes, simples | Haiku | 3x mais barato, rápido |
| Orquestração, coding | Sonnet | Melhor custo-benefício |
| Raciocínio complexo, arquitetura | Opus | Profundidade máxima |

### Staged, idempotent pipelines

Cada etapa do pipeline deve ser:
1. **Idempotente** — rodar duas vezes tem o mesmo resultado que rodar uma
2. **Verificável** — tem gate de validação antes de prosseguir
3. **Recuperável** — falha deixa estado consistente para retry

```
Pipeline pattern:
  Step 1: Lê estado atual → decide ação
  Step 2: Executa ação
  Step 3: Verifica resultado (gate)
  Step 4: Salva novo estado
  [Se Step 3 falha → não avança, retorna erro]
```

### Minimal initial architecture

> "Comece simples. Adicione complexidade apenas quando a pressão for real."

```
Iteração 1: Agente único com tools
Iteração 2: Adicione memória se sessões ficarem longas
Iteração 3: Adicione sub-agentes se contexto ficar grande
Iteração 4: Adicione coordenação se precisar paralelismo real
```

---

## 6. Cognitive Architecture (BDI)

Modelagem de agentes racionais via Belief-Desire-Intention:

```
BELIEFS (o que o agente sabe):
  - Estado atual do sistema
  - Ferramentas disponíveis
  - Constraints e regras

DESIRES (o que o agente quer):
  - Objetivo final da tarefa
  - Critério de sucesso verificável

INTENTIONS (o que o agente vai fazer):
  - Plano atual de execução
  - Próxima ação decidida
```

Útil para:
- Depurar comportamento inesperado ("qual era a belief errada?")
- Projetar prompts mais precisos
- Explicar decisões do agente

---

## Checklist de harness production-ready

- [ ] Pipeline é idempotente (retry safe)?
- [ ] Cada step tem gate de validação?
- [ ] Context overflow tratado (compactação ou limit)?
- [ ] Tool schemas têm descrições claras e tipos estritos?
- [ ] Outputs são JSON estruturado (não texto livre)?
- [ ] Memória persistente separada de estado efêmero?
- [ ] Sub-agentes recebem latent brief (não todo o histórico)?
- [ ] Modelo escolhido é o mais barato que completa a tarefa?
- [ ] Evaluation tem checks determinísticos (não só LLM-as-judge)?
