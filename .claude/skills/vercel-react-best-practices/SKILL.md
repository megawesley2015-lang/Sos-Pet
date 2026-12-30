---
name: vercel-react-best-practices
description: React e Next.js performance optimization guidelines da Vercel Engineering. Use ao escrever, revisar ou refatorar código React/Next.js para garantir padrões de performance ideais. 70 regras em 8 categorias priorizadas por impacto. Por Vercel (MIT, v1.0.0).
---

# Vercel React Best Practices

> 70 regras em 8 categorias — priorizadas por impacto.
> Baseado nas diretrizes oficiais de Vercel Engineering.

## Quando usar
- Escrevendo novos componentes React ou páginas Next.js
- Implementando data fetching (client ou server-side)
- Revisando código por problemas de performance
- Refatorando código React/Next.js existente
- Otimizando bundle size ou load times

---

## Categorias por prioridade

| Prioridade | Categoria | Impacto | Prefixo |
|-----------|----------|---------|--------|
| 1 | Eliminando Waterfalls | CRÍTICO | `async-` |
| 2 | Otimização de Bundle | CRÍTICO | `bundle-` |
| 3 | Performance Server-Side | ALTO | `server-` |
| 4 | Data Fetching Client-Side | MÉDIO-ALTO | `client-` |
| 5 | Otimização de Re-renders | MÉDIO | `rerender-` |
| 6 | Performance de Rendering | MÉDIO | `rendering-` |
| 7 | Performance JavaScript | BAIXO-MÉDIO | `js-` |
| 8 | Padrões Avançados | BAIXO | `advanced-` |

---

## 1. Eliminando Waterfalls (CRÍTICO)

### `async-parallel` — Promise.all para operações independentes
```typescript
// ❌ ERRADO: sequential (waterfall)
const user = await getUser(id);
const pets = await getPets(userId);
const prestadores = await getPrestadores(cidade);

// ✅ CORRETO: paralelo
const [user, pets, prestadores] = await Promise.all([
  getUser(id),
  getPets(userId),
  getPrestadores(cidade),
]);
```

### `async-defer-await` — Mover await para onde é realmente usado
```typescript
// ❌ ERRADO: await antes de precisar
async function handler() {
  const data = await fetchData();
  if (condition) return null;  // await foi desnecessário
  return process(data);
}

// ✅ CORRETO: checar condição primeiro
async function handler() {
  if (condition) return null;
  const data = await fetchData();
  return process(data);
}
```

### `async-cheap-condition-before-await` — Condições baratas antes de awaits
```typescript
// ✅ Verificar cache/flags síncronos antes de awaits remotos
if (!featureFlag) return null;
const data = await fetchRemoteData();
```

### `async-suspense-boundaries` — Usar Suspense para streaming
```tsx
// ✅ Stream conteúdo progressivamente
<Suspense fallback={<PetCardSkeleton />}>
  <PetList />
</Suspense>
```

---

## 2. Otimização de Bundle (CRÍTICO)

### `bundle-barrel-imports` — Importar direto, evitar barrel files
```typescript
// ❌ ERRADO: barrel import (inclui tudo no bundle)
import { PetCard, FilterBar, PetGrid } from '@/components';

// ✅ CORRETO: import direto
import { PetCard } from '@/components/pets/PetCard';
import { FilterBar } from '@/components/pets/FilterBar';
```

### `bundle-dynamic-imports` — next/dynamic para componentes pesados
```typescript
// ✅ Lazy load componentes pesados
const LeafletMap = dynamic(() => import('@/components/map/LeafletMap'), {
  ssr: false,
  loading: () => <MapSkeleton />,
});
```

### `bundle-defer-third-party` — Analytics/logging após hydration
```typescript
// ✅ Carregar analytics só depois que o app hydratou
useEffect(() => {
  import('@/lib/analytics').then(({ init }) => init());
}, []);
```

### `bundle-preload` — Preload on hover para perceived speed
```tsx
// ✅ Precarregar rota quando usuário passa o mouse
<Link
  href="/pets/123"
  onMouseEnter={() => router.prefetch('/pets/123')}
>
  Ver pet
</Link>
```

---

## 3. Performance Server-Side (ALTO)

### `server-cache-react` — React.cache() para deduplicação por request
```typescript
// ✅ Mesma função chamada N vezes na mesma request = 1 fetch
import { cache } from 'react';

export const getPet = cache(async (id: string) => {
  const supabase = await createClient();
  const { data } = await supabase.from('pets_public').select('*').eq('id', id).single();
  return data;
});
```

### `server-parallel-fetching` — Reestruturar componentes para paralelizar
```typescript
// ❌ ERRADO: componente pai espera antes de renderizar filho
async function PetPage({ id }: { id: string }) {
  const pet = await getPet(id);  // filho espera esse await
  return <PetDetail pet={pet} />;
}

// ✅ CORRETO: iniciar ambas as promises ao mesmo tempo
async function PetPage({ id }: { id: string }) {
  const petPromise = getPet(id);
  const sightingsPromise = getSightings(id);
  const [pet, sightings] = await Promise.all([petPromise, sightingsPromise]);
  return <PetDetail pet={pet} sightings={sightings} />;
}
```

### `server-hoist-static-io` — Hoistear I/O estático para module level
```typescript
// ❌ ERRADO: re-cria a cada request
async function handler() {
  const font = await readFile('./fonts/Inter.woff2');
}

// ✅ CORRETO: carrega uma vez no module level
const font = await readFile('./fonts/Inter.woff2');
async function handler() {
  // usa font diretamente
}
```

### `server-auth-actions` — Autenticar Server Actions como API routes
```typescript
// ✅ Server Actions devem verificar auth
async function updatePet(petId: string, data: PetUpdate) {
  'use server';
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');
  // ... prosseguir
}
```

### `server-after-nonblocking` — after() para operações não-bloqueantes
```typescript
import { after } from 'next/server';

async function createPet(formData: FormData) {
  'use server';
  const pet = await savePet(formData);
  // Log não bloqueia a resposta
  after(async () => {
    await logPetCreation(pet.id);
  });
  return pet;
}
```

---

## 4. Data Fetching Client-Side (MÉDIO-ALTO)

### `client-swr-dedup` — SWR para deduplicação automática de requests
```typescript
// ✅ Múltiplos componentes com o mesmo key = 1 fetch
import useSWR from 'swr';

function usePets(cidade: string) {
  return useSWR(`/api/pets?cidade=${cidade}`, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 30000,
  });
}
```

### `client-passive-event-listeners` — Passive listeners para scroll
```typescript
// ✅ Passive para melhor performance de scroll
window.addEventListener('scroll', handler, { passive: true });
```

---

## 5. Otimização de Re-renders (MÉDIO)

### `rerender-memo` — Extrair trabalho pesado em componentes memoizados
```tsx
// ✅ Memoizar componente que recebe props estáveis
const PetCard = memo(function PetCard({ pet }: { pet: Pet }) {
  return <div>{pet.name}</div>;
});
```

### `rerender-memo-with-default-value` — Hoistear defaults não-primitivos
```typescript
// ❌ ERRADO: novo objeto a cada render = re-render desnecessário
function PetList({ filters = {} }) { ... }

// ✅ CORRETO: default fora do componente
const DEFAULT_FILTERS = {};
function PetList({ filters = DEFAULT_FILTERS }) { ... }
```

### `rerender-derived-state-no-effect` — Derivar estado durante render
```typescript
// ❌ ERRADO: state sincronizado via effect
const [filtered, setFiltered] = useState(pets);
useEffect(() => {
  setFiltered(pets.filter(p => p.city === selectedCity));
}, [pets, selectedCity]);

// ✅ CORRETO: derivar direto no render
const filtered = pets.filter(p => p.city === selectedCity);
```

### `rerender-functional-setstate` — useState funcional para callbacks estáveis
```typescript
// ✅ Callback estável sem precisar de dep no useCallback
const increment = useCallback(() => {
  setCount(prev => prev + 1);  // não precisa de count nas deps
}, []);
```

### `rerender-use-deferred-value` — Adiar renders pesados para manter input responsivo
```typescript
// ✅ Input permanece responsivo enquanto lista filtra
const [query, setQuery] = useState('');
const deferredQuery = useDeferredValue(query);
const results = useMemo(() => filterPets(pets, deferredQuery), [pets, deferredQuery]);
```

### `rerender-no-inline-components` — Não definir componentes dentro de componentes
```tsx
// ❌ ERRADO: PetItem recriado a cada render do pai
function PetList({ pets }) {
  function PetItem({ pet }) { return <div>{pet.name}</div>; }
  return pets.map(pet => <PetItem key={pet.id} pet={pet} />);
}

// ✅ CORRETO: definir fora
function PetItem({ pet }: { pet: Pet }) {
  return <div>{pet.name}</div>;
}
function PetList({ pets }: { pets: Pet[] }) {
  return pets.map(pet => <PetItem key={pet.id} pet={pet} />);
}
```

---

## 6. Performance de Rendering (MÉDIO)

### `rendering-conditional-render` — Ternário, não && para condicionais
```tsx
// ❌ ERRADO: renderiza "0" se pets.length === 0
{pets.length && <PetGrid pets={pets} />}

// ✅ CORRETO: ternário explícito
{pets.length > 0 ? <PetGrid pets={pets} /> : null}
```

### `rendering-hydration-no-flicker` — Inline script para dados client-only
```html
<!-- ✅ Evita flicker de tema carregando preferência antes de hydration -->
<script dangerouslySetInnerHTML={{
  __html: `document.documentElement.dataset.theme = localStorage.getItem('theme') ?? 'dark'`
}} />
```

---

## 7. Performance JavaScript (BAIXO-MÉDIO)

### `js-index-maps` — Map para lookups repetidos
```typescript
// ✅ O(1) em vez de O(n) a cada busca
const petsById = new Map(pets.map(p => [p.id, p]));
const pet = petsById.get(id);
```

### `js-set-map-lookups` — Set para checagens de inclusão
```typescript
// ✅ O(1) em vez de .includes() O(n)
const cidadesPermitidas = new Set(['Santos', 'Guarujá', 'São Vicente']);
if (cidadesPermitidas.has(cidade)) { ... }
```

### `js-early-exit` — Retornar cedo das funções
```typescript
// ✅ Menos nesting, mais legível
function processarPet(pet: Pet | null) {
  if (!pet) return null;
  if (pet.status !== 'active') return null;
  return transformar(pet);
}
```

### `js-combine-iterations` — Combinar filter/map em um loop
```typescript
// ❌ ERRADO: duas iterações
const result = pets.filter(p => p.active).map(p => p.name);

// ✅ CORRETO: uma iteração com reduce ou flatMap
const result = pets.flatMap(p => p.active ? [p.name] : []);
```

---

## 8. Padrões Avançados (BAIXO)

### `advanced-use-latest` — useLatest para callbacks estáveis sem stale closure
```typescript
function useLatest<T>(value: T) {
  const ref = useRef(value);
  useLayoutEffect(() => { ref.current = value; });
  return ref;
}

// ✅ Handler sempre usa a versão mais recente sem ser dep do effect
const latestHandler = useLatest(onSuccess);
useEffect(() => {
  socket.on('message', data => latestHandler.current(data));
}, []);  // sem deps problemáticas
```
