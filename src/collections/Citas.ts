import type { CollectionConfig } from 'payload'

export const Citas: CollectionConfig = {
  slug: 'citas',
  labels: { singular: 'Mensaje', plural: 'Mensajes' },
  admin: { group: 'Bandeja', useAsTitle: 'nombre', defaultColumns: ['nombre', 'whatsapp', 'motivo', 'createdAt'] },
  access: {
    // Solo usuarios autenticados leen; el formulario público crea vía Server Action (local API).
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'nombre', label: 'Nombre completo', type: 'text', required: true },
    { name: 'whatsapp', label: 'WhatsApp', type: 'text', required: true },
    { name: 'correo', label: 'Correo', type: 'email', required: true },
    { name: 'motivo', label: 'Motivo de consulta', type: 'text', required: true },
    { name: 'fecha', label: 'Fecha preferida', type: 'text' },
    { name: 'mensaje', label: 'Mensaje', type: 'textarea' },
    {
      name: 'estado',
      label: 'Estado',
      type: 'select',
      defaultValue: 'nueva',
      options: [
        { label: 'Nueva', value: 'nueva' },
        { label: 'Contactada', value: 'contactada' },
        { label: 'Agendada', value: 'agendada' },
      ],
    },
  ],
}
