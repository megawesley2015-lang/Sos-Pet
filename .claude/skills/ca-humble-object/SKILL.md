---
name: ca-humble-object
description: Humble Object pattern (Clean Architecture) — separa o que é difícil de testar (view/IO) do que é fácil (presenter/lógica), empurrando comportamento para a parte testável. Use ao tornar UI ou bordas de IO testáveis.
---

# Humble Object Pattern

> Clean Architecture (R. C. Martin). Divide um comportamento em duas partes: o
> **Humble Object** (difícil de testar, sem lógica) e a parte testável que carrega a
> lógica.

## Intenção
Tornar testável o que normalmente não é (telas, bordas de framework), movendo a
inteligência para um objeto puro.

## No SOS Pet
A View (componente React) é o objeto humilde: só renderiza. O **Presenter** monta o
View Model — 100% testável sem DOM:
```ts
// interface/presenters/PetPresenter.ts
export function presentPet(out: ShowPetOutput): PetViewModel {
  return {
    title: out.name,
    badge: out.kind === 'lost' ? 'PERDIDO' : 'ENCONTRADO',
    distanceLabel: out.distanceKm != null ? `${out.distanceKm.toFixed(1)} km` : '—',
    showContact: out.viewerIsOnDetailPage,   // contato só em /[id] (regra de segurança)
  }
}
```
```tsx
// components/pets/PetCard.tsx — humilde, sem lógica
export function PetCard({ vm }: { vm: PetViewModel }) {
  return <article><h3>{vm.title}</h3><span>{vm.badge}</span>…</article>
}
```

## Quando aplicar
- Formatação, máscaras, decisões de exibição → presenter testável.

## Anti-padrões
- ❌ `toFixed`, `if kind === ...` espalhados dentro do JSX.

## Relacionado
[[ca-interface-adapters]] [[ca-boundaries]] [[ca-srp]]
