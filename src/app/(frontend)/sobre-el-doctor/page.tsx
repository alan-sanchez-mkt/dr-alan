import type { Metadata } from 'next'
import Image from 'next/image'

import { Boton } from '@/components/Boton'
import { romano } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Sobre el Dr.',
  description:
    'Ginecólogo con alta especialidad en urología ginecológica y cirugía de piso pélvico. Atiende en MEDIFEM.',
}

const formacion = [
  ['2017', 'Médico Cirujano', 'Universidad Autónoma de Guadalajara'],
  ['2024', 'Especialidad en Ginecología y Obstetricia', 'Universidad de Guanajuato'],
  ['2025', 'Certificación vigente', 'Consejo Mexicano de Ginecología y Obstetricia'],
  ['2026', 'Alta especialidad en Urología Ginecológica', 'Universidad Autónoma de México'],
]

const principios = [
  ['Escucha', 'Tu historia guía el diagnóstico. Cada consulta empieza por entender lo que vives.'],
  ['Discreción', 'Hablamos de temas íntimos en un espacio privado, con respeto y sin juicios.'],
  ['Evidencia', 'Recomendaciones basadas en guías clínicas actuales y en tus objetivos.'],
  ['Acompañamiento', 'Te explico cada paso y sigo tu evolución antes, durante y después del tratamiento.'],
]

export default function SobreElDoctorPage() {
  return (
    <>
      <section className="hero-sobre">
        <div className="stack gap-28" style={{ flex: '1 1 0', minWidth: 0 }}>
          <p className="eyebrow">Sobre el Dr. Alan Sánchez Gámez</p>
          <h1 className="display" style={{ fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1.02 }}>
            Medicina precisa,
            <br />
            <em>trato profundamente humano.</em>
          </h1>
          <p className="lead" style={{ maxWidth: 540 }}>
            Ginecólogo con alta especialidad en urología ginecológica y cirugía de piso pélvico. Atiende
            en MEDIFEM, clínica dedicada a la salud integral de la mujer.
          </p>
        </div>
        <div className="arco" style={{ width: 500, height: 600, borderRadius: '250px 250px 4px 4px' }}>
          <Image
            src="/images/retrato.png"
            alt="Retrato del Dr. Alan Sánchez Gámez"
            width={1600}
            height={1500}
            priority
            sizes="(max-width: 960px) 100vw, 500px"
          />
        </div>
      </section>

      <section className="historia">
        <div>
          <span className="comilla" aria-hidden>
            “
          </span>
          <blockquote style={{ margin: 0 }}>
            <p className="cita">
              Muchas mujeres llegan después de años de callar sus síntomas. Mi meta es que ninguna tenga
              que acostumbrarse a vivir así.
            </p>
          </blockquote>
          <p className="firma">— Dr. Alan Sánchez Gámez</p>
        </div>
        <div>
          <p className="eyebrow">Mi historia</p>
          <p className="txt">
            Estudié Ginecología y Obstetricia en la Universidad de Guanajuato. En la residencia atendí a
            muchas mujeres con pérdida de orina o prolapso que no sabían que eso tenía tratamiento.
          </p>
          <p className="txt">
            Por eso hice la subespecialidad en urología ginecológica en la Universidad Autónoma de
            México.
          </p>
          <p className="txt">
            Hoy acompaño a mujeres en todas las etapas —después del parto, en la menopausia o tras años de
            síntomas— con un enfoque que combina evidencia médica, tecnología y una escucha sin prisas.
          </p>
        </div>
      </section>

      <section className="section section--blanco stack" style={{ gap: 48 }}>
        <div className="stack gap-20">
          <p className="eyebrow">Formación y certificaciones</p>
          <h2 className="display" style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}>
            Preparación que respalda
            <br />
            cada decisión
          </h2>
        </div>
        <div className="linea-tiempo">
          {formacion.map(([anio, titulo, lugar]) => (
            <div className="linea-tiempo__fila" key={titulo}>
              <span className="anio">{anio}</span>
              <span className="titulo">{titulo}</span>
              <span className="lugar">{lugar}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--140 stack stack--center" style={{ gap: 64 }}>
        <p className="eyebrow">Cómo trabajo</p>
        <h2 className="display" style={{ fontSize: 'clamp(34px, 4vw, 56px)' }}>
          Cuatro principios en cada consulta
        </h2>
        <div className="rejilla-4" style={{ textAlign: 'left' }}>
          {principios.map(([t, d], i) => (
            <div className="valor" key={t}>
              <span className="num">{romano[i]}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--tinta on-dark split">
        <div className="foto foto--ancha" style={{ width: 600, height: 480 }}>
          <Image
            src="/images/consultorio.png"
            alt="Consultorio en MEDIFEM"
            width={1600}
            height={1280}
            sizes="(max-width: 960px) 100vw, 600px"
          />
        </div>
        <div className="grow stack gap-28">
          <p className="eyebrow">Dónde consulto</p>
          <h2 className="display h-sm">
            Parte de MEDIFEM,
            <br />
            <em>salud integral de la mujer</em>
          </h2>
          <p className="lead lead--sm" style={{ maxWidth: 520 }}>
            Consulto dentro de MEDIFEM, una clínica con especialistas en fertilidad, embarazo, menopausia y
            ginecología. Si tu caso lo requiere, trabajamos en equipo sin que tengas que buscar en otro
            lugar.
          </p>
          <Boton href="/contacto">Agendar cita</Boton>
        </div>
      </section>
    </>
  )
}
