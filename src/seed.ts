/**
 * Carga el contenido inicial tomado del diseño de Figma.
 * Uso: pnpm seed   (es idempotente: no duplica si ya hay datos)
 */
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '@payload-config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const t = (texto: string) => ({ texto })

const servicios = [
  {
    titulo: 'Incontinencia urinaria',
    resumen: 'Pérdida de orina al toser, al reír y/o por no alcanzar a llegar. Tratamientos conservadores y quirúrgicos para recuperar tu control.',
    descripcion: 'Pérdida involuntaria de orina al toser o al reír (de esfuerzo) y/o por no alcanzar a llegar al baño (de urgencia).',
    senales: ['Fugas al toser, reír o saltar', 'Uso diario de protectores', 'Evitar el ejercicio por miedo a fugas'],
    tratamientos: ['Rehabilitación de piso pélvico', 'Tratamiento médico', 'Cinta suburetral de mínima invasión'],
  },
  {
    titulo: 'Prolapso de órganos pélvicos',
    resumen: 'Sensación de bulto o presión vaginal. Tratamiento con pesario o cirugía vaginal.',
    descripcion: 'Descenso de la vejiga (coloquialmente, “vejiga caída”), el útero o el recto hacia la vagina por debilidad de los tejidos de soporte, frecuente después de partos o en la menopausia.',
    senales: ['Sensación de bulto o peso vaginal', 'Molestia al estar de pie mucho tiempo', 'Dificultad para orinar o evacuar'],
    tratamientos: ['Pesario', 'Cirugía vaginal'],
  },
  {
    titulo: 'Vejiga hiperactiva',
    resumen: 'Más urgencia y frecuencia para orinar, con o sin fuga. Se trata con hábitos y algunos casos requieren medicamento.',
    descripcion: 'Aumento en la urgencia y la frecuencia de ir a orinar, con o sin escape o fuga de pipí. Se trata con hábitos y algunos casos requieren medicamento.',
    senales: ['Ir al baño más de 8 veces al día', 'Levantarse a orinar por la noche', 'Urgencia difícil de controlar'],
    tratamientos: ['Cambios de hábitos y entrenamiento vesical', 'Medicamento en algunos casos'],
  },
  {
    titulo: 'Infecciones urinarias recurrentes',
    resumen: 'Estudio de la causa y un plan de prevención para cortar el ciclo de infecciones.',
    descripcion: 'Tres o más infecciones al año o dos en seis meses. Buscamos la causa para prevenirlas, no solo tratarlas.',
    senales: ['Ardor al orinar repetidamente', 'Uso frecuente de antibióticos', 'Molestias después de las relaciones'],
    tratamientos: ['Estudio de la causa', 'Plan de prevención personalizado', 'Tratamiento de factores asociados'],
  },
  {
    titulo: 'Rehabilitación de piso pélvico',
    resumen: 'Valoración y ejercicios guiados antes y después del embarazo, la menopausia o una cirugía.',
    descripcion: 'Valoración y fortalecimiento del piso pélvico en el posparto, la menopausia o como preparación y recuperación de una cirugía.',
    senales: ['Debilidad después del parto', 'Molestias en la intimidad', 'Preparación para cirugía'],
    tratamientos: ['Valoración funcional', 'Ejercicios guiados', 'Seguimiento de avances'],
  },
  {
    titulo: 'Cirugía de mínima invasión',
    resumen: 'Laparoscopía y cirugía vaginal con menos dolor, cicatrices mínimas y regreso pronto a tu vida.',
    descripcion: 'Procedimientos laparoscópicos y vaginales que reducen el dolor, las cicatrices y el tiempo de recuperación.',
    senales: ['Prolapso que no mejora con tratamiento conservador', 'Incontinencia de esfuerzo', 'Otras patologías ginecológicas'],
    tratamientos: ['Laparoscopía', 'Cirugía vaginal reconstructiva', 'Histeroscopia'],
  },
]

const preguntas = [
  ['¿Qué es un uroginecólogo?', 'Es un ginecólogo con formación adicional en los problemas de vejiga y piso pélvico de la mujer: incontinencia, prolapso, infecciones recurrentes y dolor pélvico.'],
  ['¿Es normal perder orina después de tener hijos?', 'Es frecuente, pero no es algo que tengas que aceptar. Existen tratamientos eficaces, desde rehabilitación hasta cirugía, según tu caso.'],
  ['¿Siempre se necesita cirugía?', 'No. Muchos casos mejoran con rehabilitación, cambios de hábitos o medicamentos. La cirugía se propone solo cuando es la mejor opción para ti.'],
  ['¿Cómo es la primera consulta?', 'Conversamos sobre tus síntomas, hacemos una exploración respetuosa y, si hace falta, un ultrasonido. Al final te explico el diagnóstico y las opciones.'],
]

type C = [string, string, string, number | null, boolean]
const casos: C[] = [
  ['Corrección de prolapso', 'Antes / después  ·  Laparoscopía', 'prolapso', 1, true],
  ['Cinta suburetral', 'Incontinencia de esfuerzo', 'incontinencia', 2, true],
  ['Reparación perineal', 'Lesión obstétrica', 'reparacion-perineal', 3, true],
  ['Histeroscopia', 'Hallazgo y tratamiento', 'histeroscopia', 4, true],
  ['Colpoplastia anterior', 'Prolapso de vejiga', 'prolapso', 5, false],
  ['Sacrocolpopexia', 'Laparoscopía', 'laparoscopia', 6, false],
  ['Reparación de fístula', 'Cirugía reconstructiva', 'reparacion-perineal', null, false],
  ['Miomectomía', 'Mínima invasión', 'laparoscopia', null, false],
  ['Corrección de prolapso', 'Cirugía vaginal', 'prolapso', null, false],
  ['Perineoplastia', 'Reconstrucción posparto', 'reparacion-perineal', null, false],
  ['Histerectomía laparoscópica', 'Mínima invasión', 'laparoscopia', null, false],
  ['Cinta suburetral', 'Seguimiento a 6 meses', 'incontinencia', null, false],
]

const payload = await getPayload({ config })

await payload.updateGlobal({ slug: 'ajustes', data: {} })

if ((await payload.count({ collection: 'servicios' })).totalDocs === 0) {
  for (const [i, s] of servicios.entries()) {
    await payload.create({
      collection: 'servicios',
      data: { ...s, orden: i + 1, destacado: true, senales: s.senales.map(t), tratamientos: s.tratamientos.map(t) },
    })
  }
  console.log('Servicios creados')
}

if ((await payload.count({ collection: 'preguntas' })).totalDocs === 0) {
  for (const [i, [pregunta, respuesta]] of preguntas.entries()) {
    await payload.create({ collection: 'preguntas', data: { pregunta, respuesta, orden: i + 1 } })
  }
  console.log('Preguntas creadas')
}

if ((await payload.count({ collection: 'casos' })).totalDocs === 0) {
  for (const [i, [procedimiento, detalle, categoria, foto, destacado]] of casos.entries()) {
    let imagen: number | undefined
    if (foto) {
      const media = await payload.create({
        collection: 'media',
        data: { alt: `${procedimiento} — ${detalle}` },
        filePath: path.resolve(dirname, `../public/images/casos/caso-0${foto}.png`),
      })
      imagen = media.id
    }
    await payload.create({
      collection: 'casos',
      data: { procedimiento, detalle, categoria: categoria as never, imagen, orden: i + 1, destacado },
    })
  }
  console.log('Casos creados')
}

console.log('Seed completo')
process.exit(0)
