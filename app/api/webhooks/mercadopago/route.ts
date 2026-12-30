import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createServiceClient } from '@/lib/supabase/server'
import { sendEmail } from '@/lib/email/send'

function verifySignature(request: NextRequest, _body: string): boolean {
  const secret = process.env.MP_WEBHOOK_SECRET
  if (!secret) {
    // Fail-closed: sem secret em produção, rejeita o webhook.
    // (antes: `return true` aceitava webhooks NÃO assinados em prod)
    return process.env.NODE_ENV !== 'production'
  }

  // Formato do header: "ts=1234567890,v1=abc123hash"
  const xSignature = request.headers.get('x-signature') ?? ''
  const xRequestId = request.headers.get('x-request-id') ?? ''

  const parts = Object.fromEntries(
    xSignature.split(',').map(p => p.trim().split('=') as [string, string])
  )
  const ts = parts['ts'] ?? ''
  const v1 = parts['v1'] ?? ''

  if (!ts || !v1) return false

  const manifest = `id:${xRequestId};request-id:${xRequestId};ts:${ts};`
  const expected = crypto.createHmac('sha256', secret).update(manifest).digest('hex')

  const expectedBuf = Buffer.from(expected, 'hex')
  const receivedBuf = Buffer.from(v1, 'hex')

  if (expectedBuf.length !== receivedBuf.length) return false
  return crypto.timingSafeEqual(expectedBuf, receivedBuf)
}

export async function POST(request: NextRequest) {
  const body = await request.text()

  if (!verifySignature(request, body)) {
    return NextResponse.json({ success: false, error: 'Assinatura inválida' }, { status: 401 })
  }

  let payload: { action?: string; data?: { id?: string } }
  try {
    payload = JSON.parse(body)
  } catch {
    return NextResponse.json({ success: false, error: 'Payload inválido' }, { status: 400 })
  }
  const { action, data } = payload

  if (action !== 'payment.created' && action !== 'payment.updated') {
    return NextResponse.json({ success: true })
  }

  const paymentId = data?.id
  if (!paymentId) return NextResponse.json({ success: true })

  const mpToken = process.env.MP_ACCESS_TOKEN
  if (!mpToken) return NextResponse.json({ success: true })

  const paymentRes = await fetch(
    `https://api.mercadopago.com/v1/payments/${paymentId}`,
    { headers: { Authorization: `Bearer ${mpToken}` } }
  ).catch(() => null)

  if (!paymentRes?.ok) return NextResponse.json({ success: true })

  const payment = await paymentRes.json()
  if (payment.status !== 'approved') return NextResponse.json({ success: true })

  const service = createServiceClient()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = service as any

  // Assinatura premium de prestador
  if (payment.metadata?.tipo === 'premium_mensal' && payment.metadata?.prestador_id) {
    await db
      .from('prestadores')
      .update({ plan: 'premium', destaque: true })
      .eq('id', payment.metadata.prestador_id)
    return NextResponse.json({ success: true })
  }

  const { data: orders } = await db
    .from('store_orders')
    .select('id, items, shipping_address, user_id')
    .eq('mp_preference_id', payment.preference_id)
    .eq('status', 'pending')
    .limit(1)

  const order = orders?.[0]
  if (!order) return NextResponse.json({ success: true })

  await db.from('store_orders').update({
    status: 'paid',
    mp_payment_id: String(paymentId),
  }).eq('id', order.id)

  // Create Printful order
  const printfulKey = process.env.PRINTFUL_API_KEY
  if (printfulKey) {
    try {
      const pfRes = await fetch('https://api.printful.com/orders', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${printfulKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipient: order.shipping_address,
          items: (order.items ?? []).map((i: any) => ({
            variant_id: i.variant_id,
            quantity: i.quantity,
          })),
        }),
      })
      if (pfRes.ok) {
        const pfData = await pfRes.json()
        await db.from('store_orders').update({
          printful_order_id: String(pfData.result?.id ?? ''),
        }).eq('id', order.id)
      } else {
        const pfErr = await pfRes.text()
        await db.from('store_orders').update({ printful_error: pfErr }).eq('id', order.id)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      await db.from('store_orders').update({ printful_error: msg }).eq('id', order.id)
    }
  }

  if (order.user_id) {
    const { data: userData } = await service.auth.admin.getUserById(order.user_id)
    const email = userData?.user?.email
    if (email) {
      const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://aumigo.com.br'
      void sendEmail({
        to: email,
        subject: 'Pedido confirmado — SOS Pet Aumigo',
        html: `<p>Seu pedido foi confirmado! Número: <strong>${order.id.slice(0, 8)}</strong></p>
               <p><a href="${siteUrl}/loja/sucesso?payment_id=${paymentId}">Ver detalhes</a></p>`,
        templateName: 'order_confirmation',
      })
    }
  }

  return NextResponse.json({ success: true })
}
