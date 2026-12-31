import type { Metadata } from 'next'
import Image from 'next/image'

import { Boton } from '@/components/Boton'
import { FormularioCita } from '@/components/FormularioCita'
import { getAjustes, getServicios } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Agenda tu consulta en MEDIFEM o escríbenos por WhatsApp. Toda la información es confidencial.',
}

const pasos = [
  ['01', 'Conversamos', 'Me cuentas tus síntomas y cómo afectan tu día a día. Sin prisa y en privado.'],
  ['02', 'Valoramos', 'Exploración respetuosa y, si hace falta, ultrasonido en la misma consulta.'],
  ['03', 'Decidimos juntos', 'Te explico el diagnóstico y las opciones, y elegimos el plan que mejor se adapta a ti.'],
]

export default async function ContactoPage() {
  const [a, servicios] = await Promise.all([getAjustes(), getServicios()])

  return (
    <>
      <section className="agenda">
        <div className="stack gap-32" style={{ flex: '1 1 0', minWidth: 0 }}>
          <p className="eyebrow">Contacto</p>
          <h1 className="display h-xl" style={{ fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1.02 }}>
            Agenda tu consulta
            <br />
            <em>con toda confianza.</em>
          </h1>
          <p className="lead lead--sm" style={{ maxWidth: 520 }}>
            Escríbenos por WhatsApp o deja tus datos y te contactamos para confirmar día y hora. Toda la
            información es confidencial.
          </p>
          <dl className="datos" style={{ margin: 0 }}>
            <div>
              <dt>WhatsApp</dt>
              <dd>{a.whatsappVisible}</dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>{a.telefono}</dd>
            </div>
            <div>
              <dt>Correo</dt>
              <dd>{a.correo}</dd>
            </div>
            <div>
              <dt>Dirección</dt>
              <dd>
                MEDIFEM — {a.direccion}
                {a.mapaUrl && (
                  <>
                    <br />
                    <a className="link-cta link-cta--sub" href={a.mapaUrl} target="_blank" rel="noopener noreferrer">
                      Cómo llegar &nbsp;→
                    </a>
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt>Horario</dt>
              <dd>
                {a.horarioSemana?.replace(' · ', ' ')} &nbsp;·&nbsp; {a.horarioSabado?.replace(' · ', ' ')}
              </dd>
            </div>
          </dl>
          <Boton href={`https://wa.me/${a.whatsapp}`} externo>
            Escribir por WhatsApp
          </Boton>
        </div>
        {/* La página es dinámica: la hora corresponde a esta visita. */}
        {/* eslint-disable-next-line react-hooks/purity */}
        <FormularioCita motivos={servicios.map((s) => s.titulo)} inicio={Date.now()} />
      </section>

      <section className="mapa" aria-label="Ubicación del consultorio">
        {a.mapaEmbed ? (
          <iframe src={a.mapaEmbed} title="Mapa de MEDIFEM" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        ) : (
          <>
            <Image src="/icons/ubicacion.svg" alt="" width={40} height={40} />
            <h3>MEDIFEM — Salud Integral de la Mujer</h3>
            <p>Aquí va el mapa de Google con la ubicación del consultorio</p>
          </>
        )}
      </section>

      <section className="section stack" style={{ gap: 56 }}>
        <div className="stack gap-20">
          <p className="eyebrow">Tu primera visita</p>
          <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}>
            Qué esperar, paso a paso
          </h2>
        </div>
        <div className="pasos">
          {pasos.map(([n, t, d]) => (
            <div className="paso" key={n}>
              <span className="num">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
