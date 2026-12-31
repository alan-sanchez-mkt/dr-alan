import Image from 'next/image'
import Link from 'next/link'

import { Boton } from '@/components/Boton'
import { CasosGaleria } from '@/components/CasosGaleria'
import { Faq } from '@/components/Faq'
import { aVista } from '@/lib/casos'
import { dosDigitos, getAjustes, getCasos, getPreguntas, getServicios } from '@/lib/data'

export const dynamic = 'force-dynamic'

const padecimientos = [
  'Incontinencia urinaria',
  'Prolapso genital',
  'Vejiga hiperactiva',
  'Infecciones urinarias recurrentes',
  'Dolor pélvico',
  'Lesiones del parto',
]

const pilares = [
  ['I', 'Diagnóstico preciso', 'Valoración completa de piso pélvico, ultrasonido y, cuando se necesita, estudio urodinámico.'],
  ['II', 'Plan a tu medida', 'Desde rehabilitación y tratamiento médico hasta cirugía, según tu caso y tus metas.'],
  ['III', 'Mínima invasión', 'Técnicas que reducen el dolor, las cicatrices y el tiempo de recuperación.'],
]

const credenciales = [
  'Ginecología y Obstetricia — Universidad de Guanajuato',
  'Alta especialidad en Urología Ginecológica — Universidad Autónoma de México',
  'Certificado por el Consejo Mexicano de Ginecología y Obstetricia',
]

const beneficios = [
  'Incisiones de 5 a 10 mm',
  'Estancia hospitalaria corta',
  'Menor riesgo de infección',
  'Regreso pronto a tus actividades',
]

export default async function InicioPage() {
  const [ajustes, servicios, casos, preguntas] = await Promise.all([
    getAjustes(),
    getServicios({ soloDestacados: true }),
    getCasos({ soloDestacados: true }),
    getPreguntas(),
  ])

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__texto">
          <p className="eyebrow">Uroginecología &nbsp;·&nbsp; Cirugía de piso pélvico</p>
          <h1 className="display h-xl">
            Vuelve a sentirte <em>segura</em> en tu propio cuerpo.
          </h1>
          <p className="lead">
            Atiendo con discreción y calidez los problemas de piso pélvico que muchas mujeres callan:
            pérdida de orina, prolapso, infecciones recurrentes y dolor pélvico. Tienen solución, y
            empezamos escuchándote.
          </p>
          <div className="row-actions">
            <Boton href="/contacto">Agendar cita</Boton>
            <Boton href="/servicios" estilo="contorno">
              Ver tratamientos
            </Boton>
          </div>
          <div className="hero__confianza">
            <div>
              <strong>Consulta privada</strong>
              <span>en MEDIFEM</span>
            </div>
            <div>
              <strong>Mínima invasión</strong>
              <span>recuperación más rápida</span>
            </div>
            <div>
              <strong>Trato humano</strong>
              <span>sin juicios ni prisas</span>
            </div>
          </div>
        </div>
        <div className="arco">
          <Image src="/images/dr-alan-arco.png" alt="Dr. Alan Sánchez Gámez" width={1600} height={1500} priority sizes="(max-width: 960px) 100vw, 560px" />
        </div>
      </section>

      {/* Franja de padecimientos */}
      <div className="franja" aria-label="Padecimientos que atendemos">
        {padecimientos.map((p, i) => (
          <span key={p} style={{ display: 'contents' }}>
            {i > 0 && <span aria-hidden>✦</span>}
            <em>{p}</em>
          </span>
        ))}
      </div>

      {/* No es normal */}
      <section className="section section--140 stack stack--center" style={{ gap: 36 }}>
        <p className="eyebrow">No tienes que acostumbrarte</p>
        <p className="display h-sm" style={{ maxWidth: 1040, lineHeight: 1.25, fontSize: 'clamp(30px, 3.4vw, 48px)' }}>
          Perder orina al reír, sentir presión o vivir con molestias íntimas no es “parte de ser mujer”.
          Es una condición médica, <em>y tiene tratamiento</em>.
        </p>
        <div className="pilares">
          {pilares.map(([n, t, d]) => (
            <div className="pilar" key={n}>
              <span className="num">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tratamientos */}
      <section className="section section--rubor stack" style={{ gap: 56 }}>
        <div className="head-row" style={{ width: '100%' }}>
          <div className="stack gap-20">
            <p className="eyebrow">Tratamientos</p>
            <h2 className="display h-md">
              Cuidado especializado
              <br />
              para cada etapa
            </h2>
          </div>
          <Boton href="/servicios" estilo="contorno">
            Ver todos los servicios
          </Boton>
        </div>
        <div className="rejilla-3" style={{ width: '100%' }}>
          {servicios.map((s) => (
            <Link key={s.id} href={`/servicios#servicio-${s.id}`} className="tarjeta">
              <span className="num">{dosDigitos(s.orden)}</span>
              <h3>{s.titulo}</h3>
              <p>{s.resumen}</p>
              <span className="link-cta">Conocer más &nbsp;→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sobre el Dr. (resumen) */}
      <section className="section section--140 split">
        <div className="foto foto--ancha" style={{ width: 540, height: 640 }}>
          <Image src="/images/consultorio.png" alt="Dr. Alan Sánchez Gámez en su consultorio" width={1600} height={1280} sizes="(max-width: 960px) 100vw, 540px" style={{ objectPosition: 'center' }} />
        </div>
        <div className="grow stack gap-28">
          <p className="eyebrow">Conoce a tu especialista</p>
          <h2 className="display h-md">
            Hola, soy el <em style={{ display: 'block' }}>Dr. Alan Sánchez Gámez</em>
          </h2>
          <p className="lead lead--sm" style={{ maxWidth: 560 }}>
            Soy ginecólogo con alta especialidad en urología ginecológica. Mi trabajo es ayudarte a
            recuperar algo que a veces damos por hecho: la tranquilidad de reír, correr, cargar a tus
            hijos o disfrutar tu intimidad sin miedo.
          </p>
          <ul className="credenciales">
            {credenciales.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <Boton href="/sobre-el-doctor" estilo="contorno">
            Conoce al doctor
          </Boton>
        </div>
      </section>

      {/* Cirugía de mínima invasión */}
      <section className="section section--tinta on-dark split">
        <div className="grow stack gap-28">
          <p className="eyebrow">Cirugía de mínima invasión</p>
          <h2 className="display h-md" style={{ lineHeight: 1.08 }}>
            Menos dolor.
            <br />
            Menos cicatriz.
            <br />
            <em>Más pronto de vuelta a ti.</em>
          </h2>
          <p className="lead lead--sm" style={{ maxWidth: 520 }}>
            Cuando la cirugía es la mejor opción, utilizo técnicas laparoscópicas y vaginales que
            respetan tu cuerpo y aceleran tu recuperación.
          </p>
          <div className="chips">
            {beneficios.map((b) => (
              <span className="pill pill--claro" key={b}>
                {b}
              </span>
            ))}
          </div>
          <Boton href="/servicios" estilo="contorno-claro">
            Saber más
          </Boton>
        </div>
        <div className="arco" style={{ height: 620 }}>
          <Image src="/images/consulta.png" alt="Consulta con paciente" width={1600} height={1500} sizes="(max-width: 960px) 100vw, 560px" />
        </div>
      </section>

      {/* Galería (resumen) */}
      <section className="section section--140 stack" style={{ gap: 48 }}>
        <div className="head-row" style={{ width: '100%' }}>
          <div className="stack gap-20">
            <p className="eyebrow">Galería de casos</p>
            <h2 className="display h-md">
              Resultados reales,
              <br />
              mostrados con respeto
            </h2>
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--texto-suave)', textAlign: 'right', maxWidth: 420 }}>
            Las imágenes son clínicas y pueden resultar gráficas. Por eso aparecen difuminadas: tú decides
            cuáles ver.
          </p>
        </div>
        <CasosGaleria casos={casos.slice(0, 4).map(aVista)} />
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <Boton href="/galeria" estilo="contorno">
            Ver galería completa
          </Boton>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="section section--arena faq">
        <div className="faq__titulo">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="display h-sm" style={{ letterSpacing: '-0.01em' }}>
            Lo que muchas
            <br />
            pacientes preguntan
          </h2>
        </div>
        <Faq items={preguntas.map((p) => ({ id: p.id, pregunta: p.pregunta, respuesta: p.respuesta }))} />
      </section>

      {/* CTA */}
      <section className="section section--rubor cta stack stack--center" style={{ gap: 32 }}>
        <p className="eyebrow">Da el primer paso</p>
        <h2 className="display" style={{ fontSize: 'clamp(40px, 5vw, 64px)' }}>
          Tu bienestar merece
          <br />
          una conversación <em>sin prisa.</em>
        </h2>
        <p className="lead lead--sm" style={{ maxWidth: 560 }}>
          Agenda tu consulta en MEDIFEM o escríbenos por WhatsApp. Te respondemos con total confidencialidad.
        </p>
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
