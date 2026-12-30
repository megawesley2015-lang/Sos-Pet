---
name: ca-ocp
description: Open–Closed Principle (Clean Architecture) — entidades de software devem ser abertas para extensão e fechadas para modificação. Use ao adicionar variações de comportamento (novos canais, provedores, estratégias) sem editar o núcleo.
---

# OCP — Open–Closed Principle

> Clean Architecture (R. C. Martin). Adicione comportamento novo **estendendo**,
> não **modificando** código existente. Conseguido com polimorfismo + DIP.

## Intenção
Proteger código de alto nível (use cases) de mudanças em código de baixo nível
(detalhes), orientando dependências por interfaces.

## No SOS Pet
Notificações por múltiplos canais. Em vez de `if canal === 'whatsapp' ... else if ...`:
```ts
// application/ports/NotificationChannel.ts
export interface NotificationChannel {
  send(to: string, message: string): Promise<void>
}
// infrastructure: WhatsappChannel, EmailChannel, TelegramChannel implementam a port.
```
Adicionar "push PWA" = nova classe, **zero** edição no use case `NotifyVolunteers`.

## Quando aplicar
- Você prevê variações de uma mesma operação (provedores, formatos, estratégias).

## Anti-padrões
- ❌ Cadeias de `switch`/`if` por tipo que crescem a cada feature nova.

## Relacionado
[[ca-dip]] [[ca-isp]] [[ddd-specification]]
