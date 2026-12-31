import type { CollectionConfig } from 'payload'

export const Preguntas: CollectionConfig = {
  slug: 'preguntas',
  labels: { singular: 'Pregunta frecuente', plural: 'Preguntas frecuentes' },
  admin: { group: 'Configuración', useAsTitle: 'pregunta' },
  defaultSort: 'orden',
  access: { read: () => true },
  fields: [
    { name: 'pregunta', label: 'Pregunta', type: 'text', required: true },
    { name: 'respuesta', label: 'Respuesta', type: 'textarea', required: true },
    { name: 'orden', label: 'Orden', type: 'number', defaultValue: 1 },
  ],
}
