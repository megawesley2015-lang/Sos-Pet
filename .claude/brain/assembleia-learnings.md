# Assembleia — Learnings Acumulados

Este arquivo é mantido pelo agente `assembleia`.
Cada descoberta relevante — da internet, de vídeos, de interações — é registrada aqui para persistir entre sessões.

---

## Como usar
- O agente lê este arquivo no início de cada sessão
- Novos learnings são adicionados ao final com data
- Insights que se tornam skills são movidos para `.claude/skills/`

---

## Learnings

*(A assembleia começa a aprender a partir desta sessão.)*

---

### 2026-06-21 — Estrategia de redes sociais para estagio zero

**Decisao coletiva:** Nao comecar por Instagram/TikTok com calendario editorial. Comecar por WhatsApp (grupo de comunidade local) + Instagram como arquivo de reencontros (sem agenda).

**Ordem de execucao aprovada:**
1. Grupo WhatsApp "Guardioes Aumigo Santos" — 50 pessoas certas, custo zero
2. Instagram como vitrine de reencontros (post so quando acontecer, link com UTM)
3. Videos de visitas fisicas a pet shops — conteudo de fundador, sem edicao

**Insight chave (Bruno Okamoto):** Pessoa perdendo pet as 2h da manha vai para grupo de Facebook local, nao para Instagram. Facebook grupos locais sao canal de conversao imediata — subestimado por fundadores tech.

**Insight chave (Joao Kepler):** Definir metrica antes de postar: cadastros por canal via UTM. Seguidor e vanity metric. Cadastro e dado real.

**Insight chave (Alex Braga):** Conteudo de reencontro (foto perdido + video reencontro) e o unico formato que vale zero budget e tem alcance organico real.

**Feature pendente (Piangers):** Post automatico de reencontro quando status muda para "resolvido" — fecha o ciclo sem esforco manual. Esta no backlog mas ainda nao implementado.

**O que nao fazer nesse estagio:** TikTok, calendario editorial, social media contratado, campanha paga — qualquer um desses antes de 10 reencontros documentados e desperdicio.

---

### 2026-06-21 — Avistamentos: inline vs. rota separada

**Decisao:** Nao eliminar /avistamentos (feed). Eliminar /avistamentos/novo como rota obrigatoria no fluxo iniciado a partir de um pet especifico.

**Descoberta tecnica:** O botao "Vi esse animal" ja existe em /achados-e-perdidos/[id]/page.tsx (linha 217) e ja passa ?pet=uuid para /avistamentos/novo. O formulario ja tem logica de pre-selecao por querystring (pula tela de escolha). O problema e a tela intermediaria — nao a rota em si.

**Solucao aprovada:** Criar `components/sightings/SightingInlineButton.tsx` como Client Component com formulario colapsavel. Reutiliza `registrarAvistamento` action existente. Pet_id vem do contexto. Campos necessarios: GPS/endereco + descricao + nome (opcional).

**Regra derivada:** /avistamentos tem priority 0.8 no sitemap com changeFrequency hourly — nunca remover antes de avaliar impacto de indexacao. Formularios (/avistamentos/novo) nao sao indexados pelo Google — podem ser substituidos por inline sem impacto SEO.

---

### 2026-06-22 — Refinamento de design "clean" para SOS Pet

**Decisao coletiva:** APROVADO com foco cirurgico. Refinamento de design e execucao de produto — aumenta conversao, retem tutor em panico, sinaliza credibilidade B2B.

**Direcao de design definida:** "Urgent Clarity" — nem minimalismo clinico (frio demais para quem perdeu pet) nem vibrancy excessiva (distrai da urgencia). Combina:
- Hierarquia editorial forte (foto-first, nome grande, badge semantico proeminente)
- Profundidade sutil (shadow-warm-card + shadow-warm-hover ja em globals.css)
- Microinteracoes compositor-friendly (transform + opacity — nunca width/height/margin)
- Ritmo de espacamento com intencao (nao padding uniforme)

**Grids aprovados:**
- PetGrid: manter 4 colunas desktop / 2 tablet / 1 mobile — NENHUMA mudanca de estrutura
- PetCard: adicionar foto-first com aspect-[3/4] (portrait) no lugar de [4/3] — mais "magazine editorial"
- Hero landing: bento 2x2 ou split-screen com foto de reencontro + stats ao lado
- Prestadores: grid assimetrico 2/3 + 1/3 (lista longa esquerda, destaque direita)

**Tokens ja disponiveis em globals.css que DEVEM ser reaproveitados antes de criar novos:**
- .shadow-warm-card / .shadow-warm-hover — cards sobre cream bg
- .bg-radial-warm / .bg-radial-brand — atmosfera nas secoes hero
- .bg-warm-grid — textura grid nos fundos vazios
- .text-gradient-brand — apenas em <span> (nunca em paragrafo)
- .animate-fade-in / .animate-slide-in-right — entradas de componentes
- .ping-teal — indicador de agente/sinal ativo
- .glow-text-brand / .glow-text-cyan — destaques em dark mode

**Regras anti-regressao (112+ arquivos usam ink-* e color-*):**
- NUNCA alterar valores dos tokens existentes no @theme
- SEMPRE adicionar novos tokens sem remover os antigos
- Testar light E dark mode apos qualquer mudanca em globals.css
- Escala ink-* no light mode e INVERTIDA (ink-50 = mais escuro) — convencao intencional

**PetCard — melhorias aprovadas (impacto maximo, risco minimo):**
1. Foto-first com aspect-[3/4] (portrait) — psicologicamente mais "quem e esse animal"
2. Badge SOSBadge maior e mais proeminente (top-left, padding aumentado)
3. Hover: adicionar translateY(-2px) em transform — profundidade sem layout shift
4. Nome do pet em font-size maior (base → lg) com truncate
5. "Vi esse animal" button: mover para dentro do card hover state (visivel so no hover no desktop)
6. Adicionar stagger de animacao no PetGrid (cada card com delay 50ms * index)

**O que NAO fazer (aprendizado de pesquisa):**
- Nao animar width/height/margin/padding (layout-bound = CLS)
- Nao usar will-change permanente — so em hover:hover media query
- Nao bento grid no PetGrid (quebra acessibilidade de lista + SEO de structured data)
- Nao grain texture em mobile (performance)
- Nao glassmorphism em elementos de urgencia (blur reduz legibilidade do nome do pet)

**Referencia de mercado 2025-2026:**
- Bento 2.0: border-radius 12-24px + microinteracoes sutis (fonte: senorit.de)
- Bento aumenta dwell time 47% e CTR 38% vs grid uniforme (fonte: onecodesoft.com)
- Animacoes acima de 300ms = lento demais; abaixo de 150ms = rapido demais
- Card portrait (3:4) converte melhor para faces/animais que landscape (4:3)
- Foto hero de detalhe (LCP priority) deve permanecer 4/3 — portrait aumentaria 78% os pixels sem ganho informacional

---

### 2026-06-22 — Sessao de design "Urgent Clarity" — Ciclos 1-4 concluidos

**Commits desta sessao (em ordem):**
1. `feat(design): PetCard — portrait foto-first, urgencia e hover depth`
2. `feat(design): PetGrid — stagger fade-in, gap mobile, prefers-reduced-motion`
3. `feat(design): homepage — linguagem de hover unificada em HowItWorks e Trust`
4. `feat(design): detalhe do pet — entrada animada e hierarquia tipografica`

**O que mudou de fato:**
- PetCard: aspect [4/3] -> [3/4], badge left-2/top-2, nome text-base, hover -translate-y-0.5, ring urgente border-brand-500 + ring-2/60, botao Vi esse animal com focus-visible sem pointer-events
- PetGrid: gap-3 mobile, stagger animate-fade-in 50ms * index nos primeiros 8 cards, animationDelay via inline style (RSC-safe)
- globals.css: animate-fade-in fill-mode both -> forwards (elimina janela de invisibilidade no mobile lento), prefers-reduced-motion adicionado ao fim
- homepage HowItWorks + Trust: transition-all -> transition-[box-shadow,border-color,transform] + motion-safe:hover:-translate-y-0.5
- StatsSection e PrestadoresCTA: intocadas (ja eram boas)
- /achados-e-perdidos/[id]: animate-fade-in no bloco texto/metadados (nao na foto LCP), h1 text-2xl -> sm:text-3xl

**Padrao de microinteracao unificado (vocabulario do site):**
transition-[box-shadow,border-color,transform] duration-200 motion-safe:hover:-translate-y-0.5
Aplicado em: PetCard article, HowItWorks cards, Trust cards.
NAO aplicado em: botoes de acao full-width (semantica diferente — acao terminal vs navegacao).

**Bugs pre-existentes identificados mas fora do escopo (backlog):**
1. hover:border-border inerte no botao Ligar em /achados-e-perdidos/[id] — substituir por hover:border-border-strong
2. Badge de status na pagina de detalhe usa cores hardcoded inline (#FFF4E8 etc) em vez dos tokens --color-badge-lost-* do SOSBadge — refatorar para usar SOSBadge diretamente ou os mesmos tokens CSS

**Padroes proibidos descobertos nesta sessao:**
- sm:opacity-0 sm:pointer-events-none sm:group-hover:opacity-100 sm:group-hover:pointer-events-auto = dark pattern de acessibilidade (elemento focavel via Tab mas nao clicavel por usuario de teclado). Versao correta: sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 (sem tocar pointer-events)
- animation-fill-mode: both com animation-delay = cards ficam opacity:0 antes do delay em conexao lenta. Usar forwards no lugar de both quando ha delay
- transition-all em cards que nao mudam background = overhead sem beneficio, possivel animacao de props layout-bound. Sempre usar transition-[prop1,prop2,...] explicito

---

### 2026-06-22 — Tese Micro-SaaS de Bruno Okamoto aplicada ao SOS Pet

**Fonte:** Podcast TalksbyLeo #183 + Substack microsaas.substack.com + freemius.com State of Micro-SaaS 2025

**Veredicto da assembleia:** ATENCAO — a tese se encaixa PARCIALMENTE. E uma ferramenta de execucao, nao um modelo de identidade para o SOS Pet.

**O que a tese confirma no SOS Pet:**
- Distribuicao > tecnologia: SEO local + drama emocional + compartilhamento organico sao o canal correto
- Solo-friendly: Next.js + Supabase + n8n + IA = operavel por 1-2 pessoas ate R$15k MRR
- Recorrencia antes de escala: assinatura de prestadores PRECISA existir antes de qualquer expansao geografica
- Nicho local resolve problema real: "pet perdido em Santos" = alta intencao, baixa concorrencia — exatamente o que Okamoto recomenda
- R$10-15k MRR e o threshold de Okamoto para replicar o que funciona — meta tangivel para SOS Pet em Santos

**Onde a tese CONFLITA com o SOS Pet:**
1. "Micro para sempre" vs ambicao regional: SOS Pet tem playbook Santos -> SP -> Rio -> Brasil. Okamoto diria para conscientemente escolher: lifestyle ou startup. Nao existe meio-termo estavel.
2. Freemium estrutural: gratuito para tutores e necessidade de missao (impacto social), nao ineficiencia a eliminar. Freemius 2025 mostra conversao freemium de 3-4% vs trial com cartao de 50% — mas no SOS Pet o tutor NAO e o pagante. O prestador e. Logica diferente.
3. Impacto social como ativo: Okamoto foca em autonomia financeira do fundador. O SOS Pet tem componente de impacto (Hall de Reencontros, ONGs) que gera midia espontanea e B2B credibility — nao e overhead, e distribuicao.

**Dados de benchmark do mercado (freemius.com 2025):**
- Mediana lucrativa de micro-SaaS: R$4,2k MRR (~R$50k ARR)
- 95% atingem lucratividade no ano 1 quando mantêm escopo ajustado a receita
- Planos anuais reduzem churn 30% e elevam LTV 27% — aplicar desde o lancamento da assinatura
- Modelo recomendado para B2B local: flat subscription com expansao por uso (21% uplift vs flat puro)

**Decisao estrategica pendente para Wesley:**
Escolher conscientemente entre dois caminhos:
A) Lifestyle Micro-SaaS: Santos dominado, R$10-15k MRR, autonomia financeira, crescimento controlado
B) Startup regional: playbook de expansao, buscar capital em momento certo (com MRR provado), time crescendo

Os dois caminhos exigem o mesmo primeiro passo: assinatura recorrente de prestadores funcionando.

**Pricing recomendado para lancamento (baseado em benchmark):**
- Tier basico: R$97/mes (visibilidade basica, sem destaque)
- Tier profissional: R$197/mes (perfil destacado, emergencia 24h, badge verificado)
- Tier agencia/clinica: R$397/mes (multiplos profissionais, integracoes WhatsApp automatizadas)
- Desconto anual: 20% (equivalente a 2 meses gratis — padrao que reduz churn 30%)
- NAO oferecer freemium para prestadores: trial de 14 dias com cartao obrigatorio converte melhor

---

### 2026-06-28 — Incorporação de Thiago Finch — Tese "Para de polir a Ferrari"

**Novo membro convocado:** Thiago Finch (.claude/agents/assembleia-members/thiago-finch.md)

**Tese central:** Wesley tem máquina de gerar software (agentes IA + orquestrador) mas está usando essa capacidade para construir mais produto/engenharia, não para criar oferta/validação de mercado. Zero prestador pagando = zero negócio, independente de quantos testes existam.

**Calibração crítica aprovada pela assembleia:**
- "High ticket" do Finch = infoproduto R$2k-10k por compra pontual (audiência própria + tráfego pago)
- "High ticket" viável para SOS Pet B2B Santos = contrato institucional (prefeitura, rede de clínicas, condomínio com sentinela) — não pet shop individual
- Pet shop individual em Santos: teto realista R$97-397/mês recorrente (volume/mid-ticket, não high ticket Finch)
- Único caminho para high ticket real: comprador institucional (município, rede com 5+ unidades, white-label ONG)

**O que o Finch confirma que a assembleia já sabia:**
- Frente 3 (campo) ainda PENDENTE é o maior risco do projeto
- Oferta B2B inexiste como OFERTA — existe só como funcionalidade
- Oferta irresistível exige: dor específica + mecanismo único + prova + garantia + urgência (nada disso está articulado ainda)

**Riscos identificados (não repetir no projeto):**
- "High ticket" como justificativa para não vender (esperando produto mais polido)
- Criar VSL/funil sofisticado antes de ter a primeira conversa de venda real
- Confundir metodologia de infoproduto (audiência própria, lançamento) com B2B SaaS local (vendas consultivas, ciclo longo, relação)
- Continuar em design/engineering sem data de primeira venda

**Decisão dos próximos 30 dias:**
1. Criar página de oferta B2B com preço explícito (não feature list — dor + mecanismo + preço + garantia)
2. Executar Frente 3: 8 visitas físicas em Santos esta semana
3. Ter conversa de preço real com pelo menos 3 prestadores
4. Primeira venda (qualquer valor) antes de qualquer nova feature ou refatoração

---

### 2026-06-23 — Estado da Arte: Frameworks de Agentes de IA e Skills (pesquisa web)

**Frameworks de orquestração em 2025/2026:**

LangGraph venceu em produção enterprise (34.5M downloads mensais). Stateful, durable execution, graph-based. Melhor para fluxos determinísticos com branching complexo e recovery.

CrewAI se posiciona como o mais fácil para multi-agente com papéis (role-based). 100k+ desenvolvedores certificados. Bom para protótipo rápido mas menos controle em produção.

AutoGen (Microsoft) perdeu momentum — apenas bug fixes e security patches. Não investir.

OpenAI Agents SDK (março 2025) usa paradigma de "handoff" entre agentes. Bom para ecossistema OpenAI mas vendor lock-in.

Google ADK (abril 2025) com suporte nativo A2A protocol — relevante para multi-framework interop.

**Para o SOS Pet especificamente: n8n ganha sobre LangGraph.** n8n é visual, tem 500+ integrações, custo previsível, e funciona sem time de engenharia dedicado. LangGraph exige código Python/JS e é melhor para stateful complexo. Para automações SaaS pequenas: n8n é o caminho certo — já está na stack.

**Padrão Claude Skills em 2025/2026:**
- Skills = SKILL.md com YAML frontmatter (name + description) + body markdown
- Progressive disclosure de 3 níveis: metadata (100 tokens) -> body (5k tokens) -> references (sob demanda)
- O erro mais comum: description ruim. A description É o trigger de ativação, não para humanos.
- Padrão aberto adotado por Claude Code, OpenAI Codex e OpenClaw
- Incluir follow-up keywords na description: "rerun, update, improve, extend" para persistência

**Padrão Claude Subagents/Agent Teams em 2025/2026:**
- Agent Teams (lançado fev 2026): instâncias Claude Code independentes que se comunicam diretamente. Ideal para interdependência.
- Sub-agents: isolamento de contexto, paralelismo, mais barato. Sem comunicação direta entre si.
- MCP: conecta a sistemas externos (Supabase, GitHub, etc). Custo: 50k+ tokens upfront se não gerenciado.
- Composição recomendada: subagent em Haiku + skill de convenções + MCP scoped para dados ao vivo.

**Matching de pets — mercado:**
- Luccy.com: foto matching via IA em tempo real, alertas geolocation, busca por breed/color/markings.
- Petco Love: 100k+ reencontros documentados com DB nacional. Schema: foto + breed + city + features.
- Amazon Ring: câmeras de vizinhança como geofence. Pattern relevante: community network de avistamentos.
- Petnow.io: AI-powered shortcuts, facial recognition para pets. Diferencial: matching por foto sem tutor precisar descrever.
- Gap do SOS Pet vs mercado: matching automático por similaridade visual ainda não implementado (mês 3 no roadmap).
