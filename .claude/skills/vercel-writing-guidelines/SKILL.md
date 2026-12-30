---
name: vercel-writing-guidelines
description: Revisão de documentação e copy contra padrões de escrita da Vercel. Checa voz, tom, consistência e clareza. Ativa ao pedir "revise minha documentação", "cheque estilo de escrita" ou "audit prose". Busca guidelines atualizadas do repositório oficial antes de cada avaliação. Por Vercel (MIT, v1.0.0).
---

# Writing Guidelines

> Busca guidelines atualizadas do repositório oficial antes de avaliar.
> Reporta violações no formato `arquivo:linha`.

## Quando usar
- "Revise minha documentação"
- "Cheque estilo de escrita"
- "Audit prose deste texto"
- "Verifique tom e voz"
- "Consistência de escrita"

---

## Como funciona

1. **Buscar guidelines atuais** do repositório oficial:
   ```
   https://raw.githubusercontent.com/vercel-labs/writing-guidelines/main/command.md
   ```

2. **Acessar os arquivos** indicados pelo usuário (ou pedir clarificação)

3. **Validar** contra as regras buscadas

4. **Reportar** violações no formato `arquivo:linha`

---

## Ao usar esta skill

Sempre execute o WebFetch abaixo primeiro:

```
GET https://raw.githubusercontent.com/vercel-labs/writing-guidelines/main/command.md
```

Depois aplique as regras ao conteúdo indicado.

---

## Áreas tipicamente cobertas

- **Voz ativa** vs passiva
- **Clareza** — frases curtas, vocabulário direto
- **Consistência** de terminologia (ex: sempre "deployment" ou sempre "deploy"?)
- **Tom** — formal/informal, técnico/acessível
- **Estrutura** — headings, listas, parágrafos curtos
- **Padrões de UI copy** — labels, CTAs, mensagens de erro
- **Avisos** de padrões de "AI slop" (veja também: `stop-slop`)

---

## Formato de saída

```
docs/readme.md:12 — [REGRA] Voz passiva: substituir "foi criado" por "criamos"
app/login/page.tsx:34 — [REGRA] CTA genérico: "Submit" → "Entrar com email"
```
