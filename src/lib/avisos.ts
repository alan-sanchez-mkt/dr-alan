import type { Payload } from 'payload'

import { urlSitio } from './sitio'

type Cita = { id: number; nombre: string; fecha?: string | null }

/**
 * Avisa por correo que llegó una solicitud. No incluye el motivo ni el mensaje:
 * son datos de salud y se consultan solo en el panel.
 */
export async function avisarNuevaCita(payload: Payload, cita: Cita) {
  try {
    const para = process.env.AVISOS_CORREO || (await payload.findGlobal({ slug: 'ajustes' })).correo
    if (!para) return

    await payload.sendEmail({
      to: para,
      subject: 'Nueva solicitud de cita',
      text: [
        'Llegó una nueva solicitud de cita desde el sitio.',
        '',
        `Nombre: ${cita.nombre}`,
        `Fecha preferida: ${cita.fecha || 'sin indicar'}`,
        '',
        `Ver los detalles: ${urlSitio}/admin/collections/citas/${cita.id}`,
      ].join('\n'),
    })
  } catch (err) {
    // La solicitud ya quedó guardada: un fallo del correo no debe afectar a la paciente.
    payload.logger.error({ err, msg: `No se pudo avisar de la cita ${cita.id}` })
  }
}
