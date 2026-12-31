import type { Metadata } from 'next'

import { Boton } from '@/components/Boton'
import { dosDigitos, getAjustes, getServicios } from '@/lib/data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Servicios',
  description:
    'Incontinencia urinaria, prolapso de órganos pélvicos, vejiga hiperactiva, infecciones urinarias recurrentes, rehabilitación de piso pélvico y cirugía de mínima invasión.',
}

const estudios = [
  ['Ultrasonido pélvico', 'Imagen en consulta para valorar útero, ovarios y vejiga.'],
  ['Estudio urodinámico', 'Mide cómo se llena y vacía la vejiga para elegir el mejor tratamiento.'],
  ['Cistoscopia', 'Revisión del interior de la vejiga con una cámara delgada.'],
  ['Valoración de piso pélvico', 'Exploración de la fuerza y el soporte de los músculos pélvicos.'],
]

export default async function ServiciosPage() {
  const [servicios, ajustes] = await Promise.all([getServicios(), getAjustes()])

  return (
    <>
      <section className="pagina-cab" style={{ paddingBottom: 80 }}>
        <p className="eyebrow">Tratamientos y procedimientos</p>
        <h1 className="display h-lg">
          Soluciones para recuperar
          <br />
          <em>tu calidad de vida.</em>
        </h1>
        <p className="lead" style={{ maxWidth: 620 }}>
          Cada tratamiento empieza con un diagnóstico claro. Elige un tema para conocer síntomas, opciones y
          qué esperar.
        </p>
        <nav className="indice" aria-label="Índice de servicios">
          {servicios.map((s) => (
            <a className="pill" key={s.id} href={`#servicio-${s.id}`}>
              {s.titulo}
            </a>
          ))}
        </nav>
      </section>

      {servicios.map((s) => (
        <section className="servicio" id={`servicio-${s.id}`} key={s.id}>
          <div className="servicio__cab">
            <span className="num">{dosDigitos(s.orden)}</span>
            <h2>{s.titulo}</h2>
          </div>
          <div className="servicio__cuerpo">
            <p>{s.descripcion}</p>
            <div className="servicio__listas">
              <div>
                <h4>Señales frecuentes</h4>
                <ul>
                  {s.senales?.map((x) => (
                    <li key={x.id}>{x.texto}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Cómo lo tratamos</h4>
                <ul>
                  {s.tratamientos?.map((x) => (
                    <li key={x.id}>{x.texto}</li>
                  ))}
                </ul>
              </div>
            </div>
            <a className="link-cta link-cta--sub" href="/contacto">
              Agendar valoración &nbsp;→
            </a>
          </div>
        </section>
      ))}

      <section className="section section--tinta on-dark stack" style={{ gap: 56 }}>
        <div className="stack gap-20">
          <p className="eyebrow">Estudios diagnósticos</p>
          <h2 className="display h-sm">
            Un diagnóstico preciso
            <br />
            <em>es la mitad del tratamiento.</em>
          </h2>
        </div>
        <div className="rejilla-4">
          {estudios.map(([t, d]) => (
            <div className="valor valor--oscuro" key={t} style={{ padding: '32px 28px', gap: 14 }}>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--rubor stack stack--center" style={{ gap: 28, paddingTop: 110, paddingBottom: 110 }}>
        <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}>
          ¿No sabes <em>qué tratamiento necesitas?</em>
        </h2>
        <p className="lead lead--sm">No tienes que saberlo. En la primera consulta lo definimos juntos.</p>
        <div className="row-actions" style={{ justifyContent: 'center' }}>
          <Boton href="/contacto">Agendar cita</Boton>
          <Boton href={`https://wa.me/${ajustes.whatsapp}`} estilo="contorno" externo>
            Escribir por WhatsApp
          </Boton>
        </div>
      </section>
    </>
  )
}
