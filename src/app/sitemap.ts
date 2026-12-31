import type { MetadataRoute } from 'next'

import { urlSitio } from '@/lib/sitio'

const rutas = ['', '/sobre-el-doctor', '/servicios', '/galeria', '/contacto', '/aviso-de-privacidad']

export default function sitemap(): MetadataRoute.Sitemap {
  return rutas.map((ruta) => ({ url: `${urlSitio}${ruta}` }))
}
