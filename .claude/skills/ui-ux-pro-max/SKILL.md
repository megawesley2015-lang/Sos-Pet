---
name: ui-ux-pro-max
description: Design intelligence para UI/UX profissional. Gera sistemas de design completos com estilos, paletas, tipografia, regras de UX e guidelines por stack. Use quando precisar criar ou revisar UI/UX de qualquer tela, componente ou design system. Suporta React, Vue, Svelte, Flutter, SwiftUI e mais.
---

# UI/UX Pro Max — Design Intelligence

> Base de dados de design com 50+ estilos, 161 paletas, 57 font pairings,
> 99 diretrizes de UX e 25 tipos de chart. Ative para qualquer tarefa de UI.

## Quando usar
- "Crie uma interface para X" / "Design o componente Y"
- "Sugira paleta de cores para Z"
- "Revise o design desta tela"
- "Crie um design system para [produto]"
- "Qual estilo visual combina com [contexto]?"

## Flags de uso

| Flag | O que faz |
|------|-----------|
| `--design-system` | Gera sistema completo: estilo + paleta + tipografia + tokens |
| `--domain <categoria>` | Deep-dive numa área: `accessibility`, `animation`, `forms`, `charts` |
| `--stack <framework>` | Boas práticas específicas: `react`, `vue`, `flutter`, `swiftui` |
| `--persist` | Cria arquivo `design-system.md` + `design-overrides.md` no projeto |

## Estilos disponíveis (50+)

Glassmorphism · Claymorphism · Minimalism · Brutalism · Neumorphism ·
Neo-brutalism · Dark Luxury · Light Luxury · Swiss/International ·
Retro-futurism · Bento Layout · Scrollytelling · 3D Integration ·
Editorial/Magazine · Cyberpunk · Material Design · iOS HIG ·
Flat 2.0 · Skeuomorphism · Aurora · Vaporwave · Corporate Clean

## Sistema de regras por prioridade (10 camadas)

### CRÍTICO
1. **Acessibilidade** — contraste mínimo WCAG AA (4.5:1 texto, 3:1 UI), aria-labels, keyboard nav
2. **Touch & Interação** — targets mínimos 44×44px, feedback visual em <100ms, haptic quando disponível

### ALTO
3. **Performance** — lazy loading, otimização de imagens, zero layout shift
4. **Seleção de Estilo** — consistência interna, SVG icons, adaptação de plataforma
5. **Layout & Responsive** — mobile-first, viewport configurado, grid semântico
6. **Navegação** — back behavior correto, deep linking, suporte a gestos nativos

### MÉDIO
7. **Tipografia & Cor** — tokens semânticos, hierarquia de escala, legibilidade
8. **Animação** — 150-300ms, motion que explica causa-efeito, `prefers-reduced-motion`
9. **Forms & Feedback** — labels visíveis, erros inline, progressive disclosure

### BAIXO
10. **Charts & Dados** — legendas legíveis, cores acessíveis, tooltips em pontos de dados

## Diretrizes fundamentais

- **Cor não é o único indicador** — sempre combine cor com forma/texto/ícone
- **Toda animação deve comunicar** — se não adiciona significado, remova
- **Hierarquia > Consistência** — não uniformize o que deve ser diferente
- **Platforma idiom primeiro** — respeite iOS HIG e Material Design antes de inventar
- **Estado vazio é conteúdo** — design empty states, loading states, error states

## Paletas por categoria (161 disponíveis)

```
Fintech/SaaS      → Azuis neutros + verde ação + vermelho alerta
Saúde             → Verde teal + branco clínico + cinza suave
Marketplace       → Laranja âmbar + dark bg + accent teal (SOS Pet style)
E-commerce        → Neutros + CTA primário de alto contraste
Social            → Cores vibrantes + gradientes dinâmicos
B2B Enterprise    → Azul corporativo + cinzas + branco
```

## Font pairings recomendados (57 disponíveis)

| Estilo | Display | Body |
|--------|---------|------|
| Moderno | Inter | Inter |
| Editorial | Playfair Display | Source Serif |
| Tech | JetBrains Mono | Inter |
| Elegante | Cormorant | Crimson Text |
| Humanista | DM Serif | DM Sans |
| Geométrico | Outfit | Outfit |

## Checklist de qualidade UI

- [ ] Hierarquia visual clara em ≤3 níveis de peso/tamanho
- [ ] Estados hover/focus/active/disabled desenhados em todos os interativos
- [ ] Versão mobile testada (320px mínimo)
- [ ] Contraste WCAG AA verificado para texto e UI
- [ ] Empty state, loading state e error state existem
- [ ] `prefers-reduced-motion` respeitado nas animações
- [ ] Não parece template Tailwind/shadcn padrão — tem ponto de vista próprio

## Anti-padrões banidos

- Gradiente blob decorativo + headline centrada + CTA genérico
- Cards uniformes sem hierarquia
- Cinza-sobre-branco com um accent de cor
- Animações sem propósito
- Fontes default sem escolha deliberada
- Todos os elementos com border-radius idêntico
