import type { CollectionConfig } from 'payload'

export const Casos: CollectionConfig = {
  slug: 'casos',
  labels: { singular: 'Resultado', plural: 'Resultados' },
  admin: { group: 'Contenido', useAsTitle: 'procedimiento', defaultColumns: ['procedimiento', 'categoria', 'orden'] },
  defaultSort: 'orden',
  access: { read: () => true },
  fields: [
    { name: 'procedimiento', label: 'Procedimiento', type: 'text', required: true },
    { name: 'detalle', label: 'Detalle', type: 'text' },
    {
      name: 'categoria',
      label: 'Categoría (filtro)',
      type: 'select',
      required: true,
      options: [
        { label: 'Prolapso', value: 'prolapso' },
        { label: 'Incontinencia', value: 'incontinencia' },
        { label: 'Reparación perineal', value: 'reparacion-perineal' },
        { label: 'Laparoscopía', value: 'laparoscopia' },
        { label: 'Histeroscopía', value: 'histeroscopia' },
      ],
    },
    {
      name: 'imagen',
      label: 'Imagen clínica',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Solo con consentimiento informado de la paciente y sin datos que la identifiquen. Se muestra difuminada por defecto.',
      },
    },
    { name: 'orden', label: 'Orden', type: 'number', defaultValue: 1 },
    {
      name: 'destacado',
      label: 'Mostrar en la página de inicio',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
