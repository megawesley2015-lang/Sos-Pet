// app/achados-e-perdidos/[id]/page.tsx
// Rota consolidada: /pets/[id] é a rota canônica do detalhe do pet (visual
// alinhado ao mockup + todas as funcionalidades reais). Esta rota apenas
// redireciona, server-side, preservando ?novo=true. Sem metadata aqui para
// não conflitar com o canonical definido em /pets/[id].

import { redirect } from 'next/navigation'

type PageParams = {
  params:       Promise<{ id: string }>
  searchParams: Promise<{ novo?: string }>
}

export default async function PetDetailRedirect({ params, searchParams }: PageParams) {
  const { id }   = await params
  const { novo } = await searchParams

  const query = novo === 'true' ? '?novo=true' : ''
  redirect(`/pets/${id}${query}`)
}
