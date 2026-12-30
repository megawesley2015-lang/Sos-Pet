# Spec NN — <Título> (<camada>)

> Bounded Context: `<contexto>` · Skills-fonte: `<skill-a>`, `<skill-b>`
> Depende de: [#NN, #NN] · Gate: `npm run typecheck && npm run build`

## Objetivo (1 frase)
<o que esta spec entrega>

## Linguagem Ubíqua (termos usados aqui)
- **<Termo>**: <definição curta no domínio>

## Requisitos (notação EARS)
- **Ubíquo:** O sistema DEVE <regra sempre verdadeira>.
- **Evento:** QUANDO <gatilho>, o sistema DEVE <resposta>.
- **Estado:** ENQUANTO <estado>, o sistema DEVE <comportamento>.
- **Condição:** SE <condição> ENTÃO o sistema DEVE <resposta>.

## Arquivos a criar/editar
- `src/modules/<contexto>/<camada>/<arquivo>.ts`

## Contratos (assinaturas, sem implementação)
```ts
// ports / tipos que esta spec expõe para as outras camadas
```

## Invariantes / Regras de negócio
1. <invariante mantida dentro do agregado/VO>

## Critérios de aceite (testáveis)
- [ ] <comportamento verificável>
- [ ] `npm run typecheck` verde
- [ ] `npm run build` verde
- [ ] Teste Vitest cobrindo o caminho feliz + 1 borda

## Fora de escopo
- <o que pertence a outra spec — evita invasão de camada>
