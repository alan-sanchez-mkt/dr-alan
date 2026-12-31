import type { Payload } from 'payload'

import { urlSitio } from './sitio'

type Cita = { id: number; nombre: string; fecha?: string | null }

// El nombre lo escribe quien llena el formulario: nunca va sin escapar al HTML.
const escapar = (texto: string) =>
  texto.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

// "2027-01-15" → "viernes, 15 de enero de 2027"
const formatearFecha = (fecha?: string | null) => {
  if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return 'Sin indicar'
  return new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeZone: 'UTC' }).format(
    new Date(`${fecha}T00:00:00Z`),
  )
}

const serif = "'Cormorant Garamond', Georgia, 'Times New Roman', serif"
const sans = "Jost, 'Helvetica Neue', Arial, sans-serif"

const dato = (etiqueta: string, valor: string) => `
  <tr><td style="padding:16px 0;border-top:1px solid #d9ccc0;">
    <div style="font:500 11px ${sans};letter-spacing:2px;text-transform:uppercase;color:#7c1d3f;">${etiqueta}</div>
    <div style="margin-top:6px;font:400 17px ${sans};color:#2a1e23;">${escapar(valor)}</div>
  </td></tr>`

// Tablas y estilos en línea: es lo que respetan los clientes de correo.
export function correoNuevaCita(cita: Cita, enlace: string) {
  return `<!doctype html>
<html lang="es">
<body style="margin:0;padding:0;background:#f7f2ec;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7f2ec;">
    <tr><td align="center" style="padding:32px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #d9ccc0;border-radius:8px;overflow:hidden;">
        <tr><td align="center" style="background:#7c1d3f;padding:28px 24px;">
          <div style="font:400 26px ${serif};color:#f7f2ec;">Dr. Alan Sánchez Gámez</div>
          <div style="margin-top:6px;font:400 10px ${sans};letter-spacing:4px;text-transform:uppercase;color:#f2dfe1;">Uroginecología</div>
        </td></tr>
        <tr><td style="padding:36px 36px 8px;">
          <h1 style="margin:0 0 10px;font:400 30px ${serif};color:#2a1e23;">Nueva solicitud de cita</h1>
          <p style="margin:0 0 24px;font:300 15px/1.6 ${sans};color:#6f6268;">Alguien dejó sus datos en el sitio y espera tu confirmación.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${dato('Nombre', cita.nombre)}
            ${dato('Fecha preferida', formatearFecha(cita.fecha))}
          </table>
        </td></tr>
        <tr><td align="center" style="padding:20px 36px 36px;">
          <a href="${escapar(enlace)}" style="display:inline-block;background:#7c1d3f;color:#ffffff;text-decoration:none;font:500 12px ${sans};letter-spacing:2px;text-transform:uppercase;padding:16px 32px;border-radius:999px;">Ver solicitud</a>
        </td></tr>
        <tr><td align="center" style="background:#ebe1d6;padding:18px 28px;font:300 12px/1.6 ${sans};color:#6f6268;">
          Por privacidad, el motivo de consulta y el mensaje solo se muestran en el panel.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

/**
 * Avisa por correo que llegó una solicitud. No incluye el motivo ni el mensaje:
 * son datos de salud y se consultan solo en el panel.
 */
export async function avisarNuevaCita(payload: Payload, cita: Cita) {
  try {
    const para = process.env.AVISOS_CORREO || (await payload.findGlobal({ slug: 'ajustes' })).correo
    if (!para) return

    const enlace = `${urlSitio}/admin/collections/citas/${cita.id}`
    await payload.sendEmail({
      to: para,
      subject: 'Nueva solicitud de cita',
      html: correoNuevaCita(cita, enlace),
      text: [
        'Llegó una nueva solicitud de cita desde el sitio.',
        '',
        `Nombre: ${cita.nombre}`,
        `Fecha preferida: ${formatearFecha(cita.fecha)}`,
        '',
        `Ver los detalles: ${enlace}`,
      ].join('\n'),
    })
  } catch (err) {
    // La solicitud ya quedó guardada: un fallo del correo no debe afectar a la paciente.
    payload.logger.error({ err, msg: `No se pudo avisar de la cita ${cita.id}` })
  }
}
