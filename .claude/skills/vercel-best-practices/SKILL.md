---
name: vercel-best-practices
description: Boas práticas de produção Vercel para Next.js 15 + App Router + Turbopack + Supabase. Cobre caching, segurança, performance, imagens, fontes, variáveis de ambiente e checklist pré-deploy. Use quando for configurar, otimizar ou debugar o deploy do SOS Pet na Vercel. Baseado nas docs oficiais Vercel (2025).
---

# Vercel Best Practices — SOS Pet Stack

> Next.js 15 · App Router · Turbopack · Supabase · Vercel

## Quando usar
- "Otimize o cache desta rota"
- "Como configurar headers de segurança?"
- "O deploy quebrou — o que checar?"
- "Como evitar cold starts?"
- "Quero adicionar proteção contra bots"
- Checklist pré-deploy de qualquer feature

---

## 1. Caching (a alavanca mais importante)

### Três camadas de cache na Vercel

```
Browser           → Cache-Control: max-age=10
CDN outros        → CDN-Cache-Control: max-age=60
Vercel Edge CDN   → Vercel-CDN-Cache-Control: max-age=3600
```

### API Routes — padrão recomendado (App Router)

```typescript
// app/api/pets/route.ts
export async function GET() {
  return new Response(JSON.stringify(data), {
    headers: {
      'Cache-Control': 'public, s-maxage=1',
      'CDN-Cache-Control': 'public, s-maxage=60',
      'Vercel-CDN-Cache-Control': 'public, s-maxage=3600',
    },
  });
}
```

### Cache de dados com `unstable_cache` (Supabase queries)

```typescript
import { unstable_cache } from 'next/cache';

const getPetsAtivos = unstable_cache(
  async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from('pets_public')
      .select('id, name, species, kind, city, photo_url')
      .eq('kind', 'lost')
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(50);
    return data;
  },
  ['pets-ativos'],
  { revalidate: 60, tags: ['pets'] } // 1 min, invalidável por tag
);
```

### Invalidar cache por tag (Server Action ou webhook)

```typescript
import { revalidateTag } from 'next/cache';

// Chamar após INSERT/UPDATE em pets
export async function invalidatePetsCache() {
  revalidateTag('pets');
}
```

### Regras de cache por tipo de rota (SOS Pet)

| Rota | Estratégia | TTL |
|------|-----------|-----|
| `/` (home) | ISR | 60s |
| `/achados-e-perdidos` | ISR | 30s |
| `/prestadores` | ISR | 120s |
| `/api/pets` GET | CDN cache | 60s |
| `/api/pets/[id]` GET | CDN cache | 300s |
| `/mapa` | No store (geoloc) | — |
| `/login`, `/cadastro` | No cache | — |

---

## 2. Variáveis de Ambiente

### Regras invioláveis

```
✗ NUNCA usar NEXT_PUBLIC_ para segredos (exposto no bundle client)
✗ NUNCA commitar .env.local
✓ Usar --sensitive no CLI para segredos sensíveis
✓ Separar por ambiente: development / preview / production
```

### Adicionar segredo sensível via CLI

```bash
vercel env add SUPABASE_SERVICE_ROLE_KEY production --sensitive
vercel env add MP_ACCESS_TOKEN production --sensitive
vercel env add RESEND_API_KEY production --sensitive
```

### Variáveis de sistema disponíveis automaticamente

```bash
VERCEL_URL        # URL do deployment atual (sem https://)
VERCEL_ENV        # "production" | "preview" | "development"
VERCEL_REGION     # Região do edge (ex: "gru1" para São Paulo)
```

### Usar VERCEL_URL em vez de hardcode

```typescript
// lib/config.ts
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ?? `https://${process.env.VERCEL_URL}`
  ?? 'http://localhost:3000';
```

---

## 3. Segurança

### Firewall (ativar via Dashboard)

```
Vercel Dashboard → Project → Security → Firewall
Ativar: OWASP rules + Bot Protection
Ação recomendada: "challenge" (não "deny" — evita falsos positivos)
```

### Bloquear bots via CLI

```bash
vercel firewall rules add "Block scrapers" \
  --condition '{"type":"user_agent","op":"sub","value":"scraperapi"}' \
  --action deny --yes
```

### Bot Protection programático (Next.js 15.3+)

```typescript
// instrumentation-client.ts
import { initBotId } from 'botid/client/core';

initBotId({
  protect: [
    { path: '/api/pets', method: 'POST' },
    { path: '/api/parceiros', method: 'POST' },
    { path: '/api/pets/*/contact', method: 'GET' },
  ],
});
```

### Headers de segurança no `next.config`

```javascript
// next.config.js
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

module.exports = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
};
```

### Proteção de deployment (Preview)

```
Dashboard → Project → Settings → Deployment Protection
Ativar: "Vercel Authentication" para preview URLs
```

---

## 4. Performance — Imagens e Fontes

### `next/image` — configuração correta

```typescript
// Sempre especificar width + height ou fill
<Image
  src={pet.photo_url}
  alt={pet.name}
  width={400}
  height={300}
  loading="lazy"           // padrão — não mudar exceto hero
  placeholder="blur"       // + blurDataURL para melhor CLS
  sizes="(max-width: 768px) 100vw, 400px"
/>

// Hero image — eager + priority
<Image
  src="/hero.jpg"
  alt="Hero"
  fill
  priority                 // fetchpriority="high" + preload
  loading="eager"
  sizes="100vw"
/>
```

### Domínios permitidos para imagens (Supabase Storage)

```javascript
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};
```

### Fontes — usar `next/font` (zero layout shift)

```typescript
// app/layout.tsx
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',      // evita FOIT
  variable: '--font-inter',
});
```

---

## 5. Server Components vs Client Components

### Regra de ouro

```
✓ Tudo é Server Component por padrão — não adicione 'use client' sem necessidade
✓ 'use client' apenas para: hooks (useState, useEffect), event listeners, browser APIs
✓ Dados do Supabase → Server Components (sem expor service_role)
✓ Interatividade → Client Components (com dados passados como props)
```

### Padrão SOS Pet

```typescript
// CORRETO: busca no server, passa para client
// app/achados-e-perdidos/page.tsx (Server)
const { data: pets } = await supabase.from('pets_public').select(...)
return <PetGrid pets={pets} />  // client component

// ERRADO: busca no client (expõe anon key desnecessariamente)
'use client'
const supabase = createClient()
useEffect(() => supabase.from('pets_public').select(...), [])
```

---

## 6. Edge Functions vs Node.js Functions

| Use Edge quando | Use Node.js quando |
|----------------|-------------------|
| Middleware, redirects, auth checks | Supabase queries |
| A/B testing, geolocalização | Upload de arquivos |
| Respostas ultra-rápidas (< 1ms boot) | Processamento de imagens |
| Não precisa de Node.js APIs | Usa bibliotecas Node.js |

### Middleware (sempre Edge)

```typescript
// middleware.ts — roda em Edge automaticamente
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
```

---

## 7. Checklist Pré-Deploy

### Build local obrigatório antes de qualquer push para main

```bash
npm run typecheck   # 0 erros TypeScript
npm run build       # build completo (detecta erros de runtime)
npm run start       # testar em modo produção local
```

### Checklist de segurança

- [ ] `.env.local` não está no staging area (`git status`)
- [ ] Nenhuma chave hardcoded no código (`NEXT_PUBLIC_SERVICE_ROLE` → bloqueio)
- [ ] API routes com rate limiting (Upstash Redis)
- [ ] Server Actions validam `auth.uid()` antes de escrever

### Checklist de performance

- [ ] Imagens usam `next/image` com `width`+`height` ou `fill`
- [ ] Hero image tem `priority` e `loading="eager"`
- [ ] Fontes usam `next/font` com `display: 'swap'`
- [ ] Routes públicas têm `Cache-Control` configurado
- [ ] Queries do Supabase têm `select` explícito (nunca `select('*')`)

### Checklist de acessibilidade

- [ ] Imagens têm `alt` descritivo (não vazio em imagens informativas)
- [ ] Formulários têm `label` associado ao `input`
- [ ] Contraste de texto ≥ 4.5:1 (AA)
- [ ] Navegação por teclado funciona

---

## 8. Debug em Produção

### Ver logs em tempo real

```bash
vercel logs --environment production --follow
vercel logs --environment production --query "error" --since 1h
```

### Inspecionar cache de CDN

```bash
vercel httpstat /api/pets          # mostra headers de cache
vercel cache purge --type cdn --yes # limpar CDN
vercel cache invalidate --srcimg /public/hero.jpg # invalidar imagem
```

### Rollback imediato

```bash
vercel rollback  # volta ao deployment anterior
```

---

## 9. Referências

- Docs Vercel: vercel.com/docs
- Next.js Production Checklist: nextjs.org/docs/app/building-your-application/deploying/production-checklist
- Caching: vercel.com/docs/caching
- Firewall: vercel.com/docs/security/vercel-firewall
- Image Optimization: vercel.com/docs/image-optimization
