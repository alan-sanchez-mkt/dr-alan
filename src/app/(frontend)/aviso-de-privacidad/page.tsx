import type { Metadata } from 'next'

import { getAjustes } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Aviso de privacidad',
  description: 'Cómo se tratan y protegen tus datos personales.',
}

export default async function AvisoPrivacidadPage() {
  const a = await getAjustes()

  return (
    <article className="section legal">
      <p className="eyebrow">Legal</p>
      <h1 className="display h-md">Aviso de privacidad</h1>
      <p>Última actualización: 31 de diciembre de 2026</p>

      <h2>Responsable</h2>
      <p>
        El Dr. Alan Sánchez Gámez, con domicilio en MEDIFEM, {a.direccion}, es responsable del
        tratamiento de tus datos personales, conforme a la Ley Federal de Protección de Datos
        Personales en Posesión de los Particulares. Contacto:{' '}
        <a href={`mailto:${a.correo}`}>{a.correo}</a>.
      </p>

      <h2>Datos que recabamos</h2>
      <ul>
        <li>Identificación y contacto: nombre, número de WhatsApp y correo electrónico.</li>
        <li>Datos de la cita: fecha preferida.</li>
        <li>
          Datos personales sensibles: información sobre tu salud, incluida la que escribas en el
          motivo de consulta o en el mensaje.
        </li>
      </ul>

      <h2>Finalidades</h2>
      <p>Usamos tus datos únicamente para:</p>
      <ul>
        <li>Atender tu solicitud y contactarte.</li>
        <li>Agendar, confirmar o reprogramar tu cita.</li>
        <li>Preparar tu atención médica.</li>
      </ul>
      <p>No usamos tus datos para publicidad ni para fines distintos de los anteriores.</p>

      <h2>Consentimiento para datos sensibles</h2>
      <p>
        Al marcar la casilla de aceptación y enviar el formulario, otorgas tu consentimiento expreso
        para el tratamiento de los datos de salud que proporciones, para las finalidades de este aviso.
      </p>

      <h2>Transferencias y servicios de terceros</h2>
      <p>
        No vendemos ni compartimos tus datos con terceros, salvo en los casos que la ley permite, como
        el requerimiento de una autoridad competente. Si nos escribes por WhatsApp o consultas el mapa
        de Google, esos proveedores tratan información conforme a sus propias políticas de privacidad.
        Para operar este sitio y avisarnos de tu solicitud usamos proveedores de alojamiento y de
        correo, que tratan los datos por cuenta nuestra.
      </p>

      <h2>Derechos ARCO y revocación del consentimiento</h2>
      <p>
        Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su tratamiento, así como
        revocar tu consentimiento o limitar el uso de tus datos. Envía tu solicitud a{' '}
        <a href={`mailto:${a.correo}`}>{a.correo}</a> con tu nombre, un medio para responderte, un
        documento que acredite tu identidad y la descripción de lo que solicitas. Responderemos en un
        máximo de 20 días hábiles y, si procede, la aplicaremos dentro de los 15 días hábiles
        siguientes.
      </p>
      <p>
        Si consideras que tu derecho a la protección de datos fue vulnerado, puedes acudir a la
        Secretaría Anticorrupción y Buen Gobierno.
      </p>

      <h2>Cambios a este aviso</h2>
      <p>Cualquier cambio se publicará en esta misma página.</p>
    </article>
  )
}
