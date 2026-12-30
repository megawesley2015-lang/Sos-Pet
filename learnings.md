# learnings.md — SOS Pet Aumigo
# Log de lições aprendidas (Anti-Erro)
# Formato: DATA | ERRO | CAUSA RAIZ | FIX | PREVENÇÃO
# ─────────────────────────────────────────────────────────────

## 2026-06-01

### L01 — Schema divergente entre componente e banco
**Erro:** `HallRreencontros.server.tsx` e `HeroSection.server.tsx` usavam colunas PT-BR
  (`nome`, `especie`, `status: 'resolvido'`) mas o schema real usa EN
  (`name`, `species`, `kind: 'lost'/'found'`, `status: 'active'/'resolved'`).
**Causa raiz:** Componentes foram gerados antes da consolidação do schema para inglês.
  O `CLAUDE.md` tinha schema desatualizado (PT-BR) enquanto o banco real já era EN.
**Fix:** Corrigir queries em ambos os server components para usar colunas reais.
  Adicionar try/catch com fallback para quando Supabase está indisponível.
**Prevenção:** Sempre verificar `supabase/schema.sql` antes de criar queries.
  Nunca confiar só no CLAUDE.md para nomes de colunas — é a 2ª fonte da verdade.

### L02 — Supabase free tier pausa após inatividade
**Erro:** "Connection closed." em TODAS as operações de auth e banco.
  Claude In Chrome passou 314 steps tentando debugar sem encontrar a causa.
**Causa raiz:** Projeto `odrybnjjpdxqjofgewam` pausado pelo free tier do Supabase.
**Fix:** Restore manual no dashboard Supabase (~2min).
**Prevenção:** Configurar alerta de inatividade no Supabase.
  Considerar upgrade para Pro ($25/mês) quando o produto tiver usuários reais.
  Alternativa: script de ping automático a cada 6 dias para evitar pausa.

### L03 — .env.local com project IDs misturados
**Erro:** `SUPABASE_SERVICE_ROLE_KEY` apontava para `enpgqgqinbdbvkqtnria`
  mas `NEXT_PUBLIC_SUPABASE_URL` apontava para `odrybnjjpdxqjofgewam`.
**Causa raiz:** Keys copiadas de projetos diferentes durante consolidação.
**Fix:** Verificar que TODOS os IDs de projeto em `.env.local` são do mesmo projeto.
**Prevenção:** Adicionar checklist pré-deploy: `grep supabase .env.local | sort | uniq -c`
  para detectar IDs diferentes no mesmo arquivo.

### L04 — HallRreencontros retornava null silenciosamente
**Erro:** Componente sumia da home sem nenhum log visível, deixando gap visual.
**Causa raiz:** `if (error || !data || data.length === 0) return null` sem fallback.
**Fix:** Adicionar mock data como fallback quando banco vazio ou inacessível.
  O mock mantém a prova social visível mesmo com DB pausado.
**Prevenção:** Server components de marketing NUNCA devem retornar null sem fallback visual.
  Regra: se o componente tem mocks planejados, implementar o fallback desde o início.

---

## 2026-06-22 — Sessão de design "Urgent Clarity"

### L05 — sm:pointer-events-none é dark pattern de acessibilidade
**Erro:** Botão "Vi esse animal" usava `sm:pointer-events-none sm:group-hover:pointer-events-auto`
  para esconder no desktop até hover. Elemento focável via Tab mas não clicável para
  usuários de teclado sem mouse — violação WCAG 2.1 critério 2.1.1.
**Causa raiz:** Tentativa de "esconder visualmente" reutilizando pointer-events como
  mecanismo de visibilidade, confundindo dois conceitos distintos.
**Fix:** Remover pointer-events inteiramente. Usar apenas `sm:opacity-0 sm:group-hover:opacity-100
  focus-visible:opacity-100`. Opacity 0 não remove do fluxo de foco — o elemento
  permanece clicável e acessível; a revelação em focus-visible cobre o caso de teclado.
**Prevenção:** Nunca usar pointer-events para visibilidade. pointer-events é para
  desabilitar interação permanentemente (ex: overlay desativado), não para estados
  condicionais de hover. Sempre adicionar focus-visible ao par com group-hover em
  elementos que ficam ocultos por padrão.

### L06 — animation-fill-mode: both com delay = invisibilidade em conexão lenta
**Erro:** `.animate-fade-in` usava `animation: fade-in 0.4s ease-out both`. Com
  `animationDelay` via inline style no stagger do PetGrid, cards 1-7 ficavam em
  opacity: 0 antes do delay terminar — janela de invisibilidade de até 350ms em
  mobile lento.
**Causa raiz:** `fill-mode: both` aplica o estado `from` da keyframe (opacity: 0)
  antes da animação iniciar. Comportamento correto sem delay, problemático com delay.
**Fix:** Trocar `both` por `forwards` em `.animate-fade-in`. `forwards` mantém o
  estado `to` após o fim (idêntico ao `both` neste aspecto) mas não aplica o estado
  `from` antes do delay. Cards aparecem visíveis imediatamente e animam quando chegam
  na vez.
**Prevenção:** Regra geral — `fill-mode: both` só é seguro quando não há
  `animation-delay`. Com delay: usar `forwards` para entrada, `backwards` para saída.

### L07 — transition-all em cards que não mudam background-color
**Erro:** Cards de HowItWorks e Trust usavam `transition-all` mas só alteravam
  `box-shadow` e `border-color` no hover. O `transition-all` tenta transicionar
  todas as propriedades incluindo potenciais props layout-bound, gerando overhead
  sem benefício visual.
**Fix:** Substituir por `transition-[box-shadow,border-color,transform]` com
  `duration-200` explícito.
**Prevenção:** Usar `transition-all` é aceitável em botões simples. Em cards com
  múltiplos filhos, use sempre propriedades explícitas. Benchmark mental: "quais
  propriedades CSS mudam no hover?" — liste exatamente essas.

### L08 — Foto LCP não deve receber fade-in
**Observação:** Na página de detalhe do pet, a foto é o elemento LCP (`priority`).
  Aplicar `animate-fade-in` ou qualquer transição de opacity sobre ela atrasa a
  renderização perceptível do LCP, penalizando Core Web Vitals (LCP target < 2.5s).
**Regra derivada:** Qualquer `<Image priority>` ou imagem above-the-fold deve ter
  `className` sem transições de opacity. O `animate-fade-in` foi aplicado apenas
  no bloco de texto/metadados abaixo da foto, nunca na foto em si.
**Extensão:** A mesma regra vale para hero images de qualquer página — não fade-in
  sobre elementos `priority` ou `fetchpriority="high"`.
