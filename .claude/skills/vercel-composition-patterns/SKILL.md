---
name: vercel-composition-patterns
description: Padrões de composição React para componentes escaláveis. Evita boolean prop proliferation usando compound components, context compartilhado, variantes explícitas e APIs baseadas em children. Use ao refatorar componentes com muitas props booleanas, ao criar bibliotecas reutilizáveis ou ao projetar APIs de componente flexíveis. Por Vercel (MIT, v1.0.0).
---

# React Composition Patterns

> Resolva problemas de escala de componentes com composição em vez de boolean props.
> Baseado nas diretrizes oficiais de Vercel Engineering.

## Quando usar
- Componente tem muitas props booleanas (`isLoading`, `isDisabled`, `hasHeader`, etc.)
- Precisando criar biblioteca de componentes reutilizáveis
- Projetando APIs de componente flexíveis
- Refatorando para tornar componentes mais extensíveis

---

## Categorias por prioridade

### ALTO — Arquitetura de Componentes

#### ❌ Boolean prop proliferation
```tsx
// ERRADO: boolean props que controlam variantes internas
<Button loading disabled withIcon size="large" rounded />
```

#### ✅ Composição com variantes explícitas
```tsx
// CORRETO: variantes como componentes separados
<Button.Primary>
  <Button.Icon><SpinnerIcon /></Button.Icon>
  Salvar
</Button.Primary>
```

#### ✅ Compound components com context compartilhado
```tsx
// Context interno para estado compartilhado entre filhos
const TabsContext = createContext<TabsContextValue>(null!);

function Tabs({ defaultValue, children }: TabsProps) {
  const [active, setActive] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ active, setActive }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

Tabs.List = function TabsList({ children }: { children: ReactNode }) {
  return <div role="tablist">{children}</div>;
};

Tabs.Trigger = function TabsTrigger({ value, children }: TabsTriggerProps) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button role="tab" aria-selected={active === value} onClick={() => setActive(value)}>
      {children}
    </button>
  );
};
```

---

### MÉDIO — Gerenciamento de Estado

#### ✅ Desacoplar detalhes de implementação
```tsx
// Interface genérica para injeção de dependência
interface DataProvider<T> {
  fetch: () => Promise<T[]>;
  key: string;
}

function DataList<T>({ provider, renderItem }: { provider: DataProvider<T>; renderItem: (item: T) => ReactNode }) {
  // implementação desacoplada do tipo de dado
}
```

#### ✅ Lift state para providers (comunicação entre siblings)
```tsx
// Em vez de prop drilling, usar provider
function PetFormProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<PetDraft>({});
  return (
    <PetFormContext.Provider value={{ draft, setDraft }}>
      {children}
    </PetFormContext.Provider>
  );
}

// Siblings se comunicam via context, não via props
function PhotoUpload() {
  const { setDraft } = useContext(PetFormContext);
  // ...
}

function FormPreview() {
  const { draft } = useContext(PetFormContext);
  // ...
}
```

---

### MÉDIO — Padrões de Implementação

#### ✅ Preferir children-based composition sobre render props
```tsx
// PREFERIDO: children
<Card>
  <Card.Header>Mel — Golden Retriever</Card.Header>
  <Card.Body>Perdida em Santos</Card.Body>
  <Card.Actions>
    <Button>Ver contato</Button>
  </Card.Actions>
</Card>

// EVITAR: render props (mais complexo sem ganho claro)
<Card
  renderHeader={() => <Header>Mel</Header>}
  renderBody={() => <Body>Santos</Body>}
/>
```

---

### MÉDIO — React 19+ APIs

#### ✅ Substituir `forwardRef` pelo hook `use()`
```tsx
// React 18 (antigo)
const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => (
  <input ref={ref} {...props} />
));

// React 19+ (novo) — ref é prop normal
function Input({ ref, ...props }: InputProps & { ref?: Ref<HTMLInputElement> }) {
  return <input ref={ref} {...props} />;
}
```

---

## Checklist de qualidade

- [ ] Componente tem menos de 5 props booleanas?
- [ ] Variantes são componentes separados em vez de flags?
- [ ] Estado compartilhado está em context, não em prop drilling?
- [ ] API usa `children` em vez de render props quando possível?
- [ ] `forwardRef` foi substituído por ref-as-prop (React 19+)?
