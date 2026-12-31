'use server'

import { avisarNuevaCita } from '@/lib/avisos'
import { getClient } from '@/lib/data'

export type EstadoForm = { ok: boolean; mensaje: string }

// Límites contra envíos automáticos.
const SEGUNDOS_MINIMOS = 3
const MAX_POR_CONTACTO_HORA = 3
const MAX_AVISOS_HORA = 10
const tieneEnlace = /https?:\/\/|www\.|<a\s/i

export async function solicitarCita(_prev: EstadoForm, fd: FormData): Promise<EstadoForm> {
  const texto = (k: string) => String(fd.get(k) ?? '').trim()
  const nombre = texto('nombre')
  const whatsapp = texto('whatsapp').replace(/[^\d+]/g, '')
  const correo = texto('correo').toLowerCase()
  const motivo = texto('motivo')
  const mensaje = texto('mensaje')
  const fecha = texto('fecha')
  const inicio = Number(texto('inicio'))

  if (fd.get('website')) return { ok: true, mensaje: 'Gracias.' } // honeypot
  if (!nombre || !motivo) return { ok: false, mensaje: 'Completa tu nombre y el motivo de consulta.' }
  if (whatsapp.replace(/\D/g, '').length < 10)
    return { ok: false, mensaje: 'Escribe un número de WhatsApp de 10 dígitos.' }
  if (!/^\S+@\S+\.\S+$/.test(correo)) return { ok: false, mensaje: 'Escribe un correo válido.' }
  if (fd.get('privacidad') !== 'on')
    return { ok: false, mensaje: 'Debes aceptar el aviso de privacidad.' }

  if (nombre.length > 80 || correo.length > 120 || whatsapp.length > 16 || mensaje.length > 1000)
    return { ok: false, mensaje: 'Algún campo es demasiado largo.' }
  if (tieneEnlace.test(nombre) || tieneEnlace.test(mensaje))
    return { ok: false, mensaje: 'Quita los enlaces de tu nombre o mensaje.' }
  if (fecha && !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return { ok: false, mensaje: 'Elige una fecha válida.' }
  // Una persona tarda más que esto en llenar el formulario.
  if (!inicio || Date.now() - inicio < SEGUNDOS_MINIMOS * 1000)
    return { ok: false, mensaje: 'Espera unos segundos e intenta de nuevo.' }

  try {
    const payload = await getClient()
    const haceUnaHora = { createdAt: { greater_than: new Date(Date.now() - 3_600_000).toISOString() } }

    const delContacto = await payload.count({
      collection: 'citas',
      where: { and: [haceUnaHora, { or: [{ whatsapp: { equals: whatsapp } }, { correo: { equals: correo } }] }] },
    })
    if (delContacto.totalDocs >= MAX_POR_CONTACTO_HORA)
      return { ok: false, mensaje: 'Ya recibimos tus solicitudes. Si es urgente, escríbenos por WhatsApp.' }
    const cita = await payload.create({
      collection: 'citas',
      overrideAccess: true,
      data: {
        nombre,
        whatsapp,
        correo,
        motivo,
        fecha: fecha || undefined,
        mensaje: mensaje || undefined,
      },
    })
    // Ante una avalancha se siguen guardando las solicitudes, pero se dejan de enviar correos.
    const recientes = await payload.count({ collection: 'citas', where: haceUnaHora })
    if (recientes.totalDocs <= MAX_AVISOS_HORA) await avisarNuevaCita(payload, cita)
    else payload.logger.warn(`Aviso omitido por volumen: cita ${cita.id}`)
    return { ok: true, mensaje: 'Recibimos tu solicitud. Te contactaremos para confirmar día y hora.' }
  } catch {
    return { ok: false, mensaje: 'No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.' }
  }
}
