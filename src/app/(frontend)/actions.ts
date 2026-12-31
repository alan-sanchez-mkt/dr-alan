'use server'

import { avisarNuevaCita } from '@/lib/avisos'
import { getClient } from '@/lib/data'

export type EstadoForm = { ok: boolean; mensaje: string }

export async function solicitarCita(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const texto = (k: string) => String(fd.get(k) ?? '').trim()
  const nombre = texto('nombre')
  const whatsapp = texto('whatsapp').replace(/[^\d+]/g, '')
  const correo = texto('correo')
  const motivo = texto('motivo')

  if (fd.get('website')) return { ok: true, mensaje: 'Gracias.' } // honeypot
  if (!nombre || !motivo) return { ok: false, mensaje: 'Completa tu nombre y el motivo de consulta.' }
  if (whatsapp.replace(/\D/g, '').length < 10)
    return { ok: false, mensaje: 'Escribe un número de WhatsApp de 10 dígitos.' }
  if (!/^\S+@\S+\.\S+$/.test(correo)) return { ok: false, mensaje: 'Escribe un correo válido.' }
  if (fd.get('privacidad') !== 'on')
    return { ok: false, mensaje: 'Debes aceptar el aviso de privacidad.' }

  try {
    const payload = await getClient()
    const cita = await payload.create({
      collection: 'citas',
      overrideAccess: true,
      data: {
        nombre,
        whatsapp,
        correo,
        motivo,
        fecha: texto('fecha') || undefined,
        mensaje: texto('mensaje') || undefined,
      },
    })
    await avisarNuevaCita(payload, cita)
    return { ok: true, mensaje: 'Recibimos tu solicitud. Te contactaremos para confirmar día y hora.' }
  } catch {
    return { ok: false, mensaje: 'No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.' }
  }
}
