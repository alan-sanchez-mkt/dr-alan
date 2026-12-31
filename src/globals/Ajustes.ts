import type { GlobalConfig } from 'payload'

export const Ajustes: GlobalConfig = {
  slug: 'ajustes',
  label: 'Ajustes del sitio',
  admin: { group: 'Configuración' },
  access: { read: () => true },
  fields: [
    { name: 'whatsapp', label: 'WhatsApp (solo dígitos, con lada)', type: 'text', defaultValue: '523319717042' },
    { name: 'whatsappVisible', label: 'WhatsApp (como se muestra)', type: 'text', defaultValue: '331 971 7042' },
    { name: 'telefono', label: 'Teléfono', type: 'text', defaultValue: '331 971 7042' },
    { name: 'correo', label: 'Correo', type: 'text', defaultValue: 'dralansanchezgamez@gmail.com' },
    { name: 'direccion', label: 'Dirección', type: 'text', defaultValue: 'Isabel 1848, Fracc. Gámez, Irapuato, Gto.' },
    { name: 'horarioSemana', label: 'Horario entre semana', type: 'text', defaultValue: 'Lun a Vie · 9:00 – 19:00' },
    { name: 'horarioSabado', label: 'Horario sábado', type: 'text', defaultValue: 'Sáb · 9:00 – 14:00' },
    { name: 'instagram', label: 'URL de Instagram', type: 'text' },
    { name: 'facebook', label: 'URL de Facebook', type: 'text' },
    { name: 'mapaEmbed', label: 'URL del mapa incrustado (Google Maps embed)', type: 'text', defaultValue: 'https://maps.google.com/maps?q=20.6881443,-101.3597355&z=17&hl=es&output=embed' },
    { name: 'mapaUrl', label: 'Enlace "Cómo llegar" (Google Maps)', type: 'text', defaultValue: 'https://www.google.com/maps/dir/?api=1&destination=20.6881443,-101.3597355' },
    { name: 'cofepris', label: 'Aviso de publicidad COFEPRIS', type: 'text', defaultValue: '2311062002A000008 / 2311062002A000016' },
    { name: 'cedulaProfesional', label: 'Cédula profesional', type: 'text' },
    { name: 'cedulaEspecialidad', label: 'Cédula de especialidad', type: 'text', defaultValue: '14952604' },
  ],
}
