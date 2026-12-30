---
name: vercel-web-design-guidelines
description: Revisão de UI para conformidade com Web Interface Guidelines da Vercel. Checa acessibilidade, UX patterns e boas práticas visuais. Ativa ao pedir "revise minha UI", "cheque acessibilidade", "audit design" ou "revise UX". Busca guidelines atualizadas do repositório oficial antes de cada avaliação. Por Vercel (MIT, v1.0.0).
---

# Web Design Guidelines

> Busca guidelines atualizadas do repositório oficial antes de avaliar.
> Reporta achados no formato `arquivo:linha`.

## Quando usar
- "Revise minha UI"
- "Cheque acessibilidade"
- "Audit design desta página"
- "Revise UX deste componente"
- "Verifique contra boas práticas"

---

## Como funciona

1. **Buscar guidelines atuais** do repositório oficial:
   ```
   https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
   ```

2. **Acessar os arquivos** indicados pelo usuário (ou pedir clarificação se nenhum foi fornecido)

3. **Validar** contra as regras buscadas

4. **Reportar** achados no formato definido nas guidelines

---

## Ao usar esta skill

Sempre execute o WebFetch abaixo primeiro para garantir guidelines atualizadas:

```
GET https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md
```

Depois aplique as regras retornadas ao código indicado pelo usuário.

---

## Áreas cobertas pelas guidelines (típicas)

- Hierarquia visual e uso de tipografia
- Contraste e acessibilidade de cores (WCAG)
- Espaçamento e ritmo visual
- Estados interativos (hover, focus, active, disabled)
- Feedback visual e loading states
- Consistência de componentes com o design system
- Navegação e UX de formulários
- Mobile e responsividade

---

## Formato de saída

```
components/pets/PetCard.tsx:42 — [REGRA] Descrição do problema encontrado
app/achados-e-perdidos/page.tsx:15 — [REGRA] Descrição do problema encontrado
```
