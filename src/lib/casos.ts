import type { Caso, Media } from '@/payload-types'
import type { CasoVista } from '@/components/CasosGaleria'

export function aVista(c: Caso): CasoVista {
  const img = typeof c.imagen === 'object' && c.imagen ? (c.imagen as Media) : null
  return {
    id: c.id,
    procedimiento: c.procedimiento,
    detalle: c.detalle,
    categoria: c.categoria,
    imagen: img?.url ?? null,
    imagenAlt: img?.alt ?? null,
  }
}
