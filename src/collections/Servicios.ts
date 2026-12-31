import type { CollectionConfig } from 'payload'

export const Servicios: CollectionConfig = {
  slug: 'servicios',
  labels: { singular: 'Servicio', plural: 'Servicios' },
  admin: { group: 'Contenido', useAsTitle: 'titulo', defaultColumns: ['orden', 'titulo', 'destacado'] },
  defaultSort: 'orden',
  access: { read: () => true },
  fields: [
    { name: 'titulo', label: 'Título', type: 'text', required: true },
    { name: 'orden', label: 'Orden', type: 'number', required: true, defaultValue: 1 },
    {
      name: 'resumen',
      label: 'Resumen (tarjeta de inicio)',
      type: 'textarea',
      required: true,
    },
    { name: 'descripcion', label: 'Descripción completa', type: 'textarea', required: true },
    {
      name: 'senales',
      label: 'Señales frecuentes',
      type: 'array',
      fields: [{ name: 'texto', type: 'text', required: true }],
    },
    {
      name: 'tratamientos',
      label: 'Cómo lo tratamos',
      type: 'array',
      fields: [{ name: 'texto', type: 'text', required: true }],
    },
    {
      name: 'destacado',
      label: 'Mostrar en la página de inicio',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
