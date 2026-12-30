---
name: vercel-react-view-transitions
description: Animações suaves entre estados de UI usando a View Transition API do React. Shared element transitions, reveals com Suspense, animações de lista e rotas. Suporte: Chromium 111+, Firefox 144+, Safari 18.2+ (graceful degradation nos demais). Por Vercel (MIT, v1.0.0).
---

# React View Transitions

> Anime entre estados de UI usando a API nativa do browser.
> Animações devem comunicar relações espaciais ou continuidade.

## Quando usar
- Transições entre páginas/rotas
- Elementos compartilhados entre telas (ex: card → detalhe)
- Animações de entrada/saída de listas
- Reveals com Suspense

## Suporte a browsers
- ✅ Chromium 111+
- ✅ Firefox 144+
- ✅ Safari 18.2+
- ✅ Graceful degradation nos demais (sem erro, sem animação)

---

## Ordem de implementação por prioridade

1. **Shared element transitions** — elemento que existe nas duas telas
2. **Suspense reveals** — conteúdo que aparece após loading
3. **List identity animations** — itens de lista que entram/saem
4. **State change animations** — mudanças de estado dentro de uma tela
5. **Route change animations** — transição de rota genérica

---

## Componente ViewTransition (React canary / Next.js built-in)

```tsx
import { ViewTransition } from 'react';  // ou next-view-transitions

// React auto-assign view-transition-name único e chama
// document.startViewTransition nos bastidores

function PetCard({ pet }: { pet: Pet }) {
  return (
    // ViewTransition DEVE aparecer ANTES do nó DOM para ativar enter/exit
    <ViewTransition name={`pet-card-${pet.id}`}>
      <div className="pet-card">
        <img src={pet.photo_url} alt={pet.name} />
        <h2>{pet.name}</h2>
      </div>
    </ViewTransition>
  );
}
```

---

## Triggers de animação

Animações ativam APENAS via:
- `startTransition()`
- `useDeferredValue()`
- `<Suspense>`

```tsx
import { startTransition } from 'react';

function PetList() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  function handleSelect(id: string) {
    // ✅ CORRETO: envolto em startTransition
    startTransition(() => setSelectedId(id));
  }

  return (
    <>
      {pets.map(pet => (
        <button key={pet.id} onClick={() => handleSelect(pet.id)}>
          <ViewTransition name={`pet-${pet.id}`}>
            <PetThumbnail pet={pet} />
          </ViewTransition>
        </button>
      ))}

      {selectedId && (
        <ViewTransition name={`pet-${selectedId}`}>
          <PetDetail id={selectedId} />
        </ViewTransition>
      )}
    </>
  );
}
```

---

## Shared element transition (card → detalhe)

```tsx
// Lista: card pequeno
function PetCardSmall({ pet }: { pet: Pet }) {
  return (
    <ViewTransition name={`pet-photo-${pet.id}`}>
      <img
        src={pet.photo_url}
        alt={pet.name}
        style={{ viewTransitionName: `pet-photo-${pet.id}` }}
      />
    </ViewTransition>
  );
}

// Detalhe: foto grande — mesmo name = animação de morph automática
function PetDetailHero({ pet }: { pet: Pet }) {
  return (
    <ViewTransition name={`pet-photo-${pet.id}`}>
      <img
        src={pet.photo_url}
        alt={pet.name}
        className="hero-image"
        style={{ viewTransitionName: `pet-photo-${pet.id}` }}
      />
    </ViewTransition>
  );
}
```

---

## Suspense reveal

```tsx
// ✅ Conteúdo animado ao resolver o Suspense
<Suspense fallback={<PetListSkeleton />}>
  <ViewTransition>
    <PetListAsync />
  </ViewTransition>
</Suspense>
```

---

## Animações context-aware (navegação forward/back)

```tsx
import { addTransitionType } from 'react';

// No link/navegação
function navigate(direction: 'forward' | 'back') {
  startTransition(() => {
    addTransitionType(direction);
    router.push(href);
  });
}
```

```css
/* CSS para animação direcional */
::view-transition-old(root) {
  animation: slide-out-left 0.3s ease;
}

@keyframes slide-out-left {
  to { transform: translateX(-100%); }
}

/* Quando tipo é 'back' */
:active-view-transition-type(back)::view-transition-old(root) {
  animation: slide-out-right 0.3s ease;
}
```

---

## CSS: propriedades de view transition

```css
/* Dar nome único a um elemento específico */
.pet-card-hero {
  view-transition-name: pet-hero;
}

/* Customizar animação do elemento compartilhado */
::view-transition-new(pet-hero),
::view-transition-old(pet-hero) {
  animation-duration: 0.4s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Desativar para usuários com reduced motion */
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

---

## Next.js (sem versão canary do React)

```tsx
// next-view-transitions: compatível sem canary
import { ViewTransitions } from 'next-view-transitions';

// app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ViewTransitions />
        {children}
      </body>
    </html>
  );
}
```

---

## Regras críticas

- ViewTransition DEVE aparecer **antes do nó DOM** para enter/exit funcionar
- Animações só ativam via `startTransition`, `useDeferredValue` ou `Suspense`
- `view-transition-name` deve ser **único** na página em qualquer momento
- Sempre adicionar `@media (prefers-reduced-motion: reduce)` para acessibilidade
- Graceful degradation: em browsers sem suporte, a mudança acontece sem animação (sem quebrar)
