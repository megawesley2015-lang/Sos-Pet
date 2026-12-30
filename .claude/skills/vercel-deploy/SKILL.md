---
name: vercel-deploy
description: Deploy e gestão de projetos na Vercel via CLI com token-based authentication. Use quando precisar fazer deploy, gerenciar env vars, inspecionar deployments ou resolver problemas de build na Vercel. Sempre deploy como preview por padrão; produção só quando explicitamente solicitado. Por Vercel (MIT, v3.0.0).
---

# Deploy to Vercel

> Preview por padrão. Produção só quando explicitamente pedido.
> Nunca fazer git push sem aprovação explícita do usuário.

## Quando usar
- "Fazer deploy na Vercel"
- "Configurar Vercel neste projeto"
- "Adicionar variável de ambiente"
- "O deploy quebrou — o que checar?"

---

## Passo 1: Localizar o token

```bash
# A) Já está no ambiente?
printenv VERCEL_TOKEN

# B) Está no .env?
grep '^VERCEL_TOKEN=' .env 2>/dev/null
export VERCEL_TOKEN=$(grep '^VERCEL_TOKEN=' .env | cut -d= -f2-)

# C) Tem nome diferente? (tokens Vercel começam com vca_)
grep -i 'vercel' .env 2>/dev/null
```

**IMPORTANTE:** Nunca passar o token como `--token` flag — fica visível no shell history.
```bash
# ❌ ERRADO
vercel deploy --token "vca_abc123"

# ✅ CORRETO
export VERCEL_TOKEN="vca_abc123"
vercel deploy
```

---

## Passo 2: Verificar projeto e time

```bash
# IDs no ambiente?
printenv VERCEL_PROJECT_ID
printenv VERCEL_ORG_ID

# Ou no .vercel/project.json (projeto já linkado)
cat .vercel/project.json 2>/dev/null
```

`VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` devem ser setados juntos — um só causa erro.

---

## Fluxos de deploy

### A) Projeto já linkado + tem git remote (SOS Pet — padrão)
```bash
# PEDIR APROVAÇÃO DO USUÁRIO ANTES
git add .
git commit -m "feat: descrição"
git push  # Vercel detecta e faz deploy automático

# Ver URL do deployment
sleep 5
vercel ls --format json --scope <team-slug>
```

### B) Projeto linkado + sem git remote
```bash
vercel deploy -y --no-wait
vercel inspect <deployment-url>
```

### C) Projeto não linkado
```bash
# Com git remote (preferido)
vercel link --repo --scope <team-slug> -y

# Sem git remote
vercel link --scope <team-slug> -y

# Depois linkar, fazer deploy
vercel deploy --scope <team-slug> -y --no-wait
```

### Deploy de produção (só quando explicitamente pedido)
```bash
vercel deploy --prod --scope <team-slug> -y --no-wait
```

---

## Variáveis de ambiente

```bash
# Adicionar para todos os ambientes
echo "valor" | vercel env add NOME_VAR --scope <team-slug>

# Adicionar para ambiente específico
echo "valor" | vercel env add NOME_VAR production --scope <team-slug>
echo "valor" | vercel env add NOME_VAR preview --scope <team-slug>

# Listar
vercel env ls --scope <team-slug>

# Puxar para .env.local
vercel env pull --scope <team-slug>

# Remover
vercel env rm NOME_VAR --scope <team-slug> -y
```

---

## Inspecionar deployments

```bash
# Listar recentes
vercel ls --format json --scope <team-slug>

# Inspecionar deployment específico
vercel inspect <deployment-url>

# Build logs
vercel inspect <deployment-url> --logs

# Runtime logs (ao vivo)
vercel logs <deployment-url>

# Snapshot (não-live)
vercel logs <deployment-url> --no-follow
```

---

## Rollback

```bash
vercel rollback  # volta ao deployment anterior imediatamente
```

---

## Troubleshooting

### Build falhou
```bash
vercel inspect <deployment-url> --logs
```
Causas comuns:
- Dependências faltando no `package.json`
- Env vars ausentes → `vercel env add`
- TypeScript errors → `npm run typecheck` local primeiro

### Token inválido
```bash
vercel whoami  # verifica se VERCEL_TOKEN está correto
```

### Time errado
```bash
vercel whoami --scope <team-slug>
```

---

## Regras de ouro

- **Nunca** passar `VERCEL_TOKEN` como `--token` flag
- **Verificar** env e `.env` antes de pedir token ao usuário
- **Preview por padrão** — produção só quando pedido explicitamente
- **Pedir aprovação** antes de qualquer `git push`
- **Não modificar** `.vercel/` manualmente — só leitura
- **Não fazer curl** na URL deployada para verificar — só retornar o link
