---
name: vercel-cli-with-tokens
description: Deploy e gestão de projetos Vercel via CLI com autenticação por token (sem vercel login interativo). Use quando trabalhar com Vercel CLI em ambientes automatizados ou sandboxed — CI/CD, agentes, scripts. Por Vercel (MIT, v1.0.0).
---

# Vercel CLI with Tokens

> Autenticação por token — sem `vercel login` interativo.
> Sempre preview por padrão. Produção só quando explicitamente pedido.

## Quando usar
- Deploy em ambientes CI/CD ou automatizados
- Sem acesso a login interativo
- Scripts de automação com Vercel

---

## Passo 1: Localizar o token

```bash
# A) Já está no ambiente?
printenv VERCEL_TOKEN

# B) No .env como VERCEL_TOKEN?
grep '^VERCEL_TOKEN=' .env 2>/dev/null
export VERCEL_TOKEN=$(grep '^VERCEL_TOKEN=' .env | cut -d= -f2-)

# C) Nome diferente? (tokens Vercel começam com vca_)
grep -i 'vercel' .env 2>/dev/null
```

**Nunca passar token como flag:**
```bash
# ❌ Expõe no shell history
vercel deploy --token "vca_abc123"

# ✅ CLI lê VERCEL_TOKEN automaticamente
export VERCEL_TOKEN="vca_abc123"
vercel deploy
```

---

## Passo 2: Localizar projeto e time

```bash
printenv VERCEL_PROJECT_ID
printenv VERCEL_ORG_ID

# Ou verificar .vercel/project.json
cat .vercel/project.json 2>/dev/null
```

`VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` devem ser setados juntos.

---

## Setup do CLI

```bash
npm install -g vercel
vercel --version
```

---

## Deploying

### Com VERCEL_PROJECT_ID no ambiente (mais simples)
```bash
vercel deploy -y --no-wait

# Com team scope
vercel deploy --scope <team-slug> -y --no-wait

# Produção (só quando explicitamente pedido)
vercel deploy --prod --scope <team-slug> -y --no-wait
```

### Sem project ID — linkar primeiro
```bash
# Verificar estado
git remote get-url origin 2>/dev/null
cat .vercel/project.json 2>/dev/null

# Linkar (com git remote — preferido)
vercel link --repo --scope <team-slug> -y

# Linkar (sem git remote)
vercel link --scope <team-slug> -y

# Deploy após linkar
vercel deploy --scope <team-slug> -y --no-wait
```

### Verificar status
```bash
vercel inspect <deployment-url>
vercel inspect <deployment-url> --logs  # build logs
```

---

## Variáveis de ambiente

```bash
# Adicionar
echo "valor" | vercel env add NOME production --scope <team-slug>

# Listar
vercel env ls --scope <team-slug>

# Puxar para .env.local
vercel env pull --scope <team-slug>

# Remover
vercel env rm NOME --scope <team-slug> -y
```

---

## Inspecionar deployments

```bash
vercel ls --format json --scope <team-slug>
vercel inspect <url>
vercel inspect <url> --logs
vercel logs <url>             # ao vivo
vercel logs <url> --no-follow # snapshot
```

---

## Gerenciar domínios

```bash
vercel domains ls --scope <team-slug>
vercel domains add <dominio> --scope <team-slug>
```

---

## Troubleshooting

```bash
# Token não encontrado
printenv | grep -i vercel
grep -i vercel .env 2>/dev/null

# Verificar autenticação
vercel whoami

# Time errado
vercel whoami --scope <team-slug>

# Build falhou
vercel inspect <url> --logs
```

---

## Regras de ouro

- Verificar ambiente e `.env` **antes** de pedir token ao usuário
- **Preview por padrão** — produção só quando pedido
- **Pedir aprovação** antes de `git push`
- **Não modificar** `.vercel/` — só leitura
- **Não fazer curl** na URL para verificar — só retornar o link
- Usar `-y` em comandos que pedem confirmação
- Usar `--format json` quando precisar processar saída
