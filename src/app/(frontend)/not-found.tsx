import type { Metadata } from 'next'

import { Boton } from '@/components/Boton'

export const metadata: Metadata = { title: 'Página no encontrada' }

export default function NoEncontrada() {
  return (
    <section className="section section--140 stack stack--center" style={{ gap: 28 }}>
      <p className="eyebrow">Error 404</p>
      <h1 className="display h-md">
        Esta página <em>no existe.</em>
      </h1>
      <p className="lead lead--sm" style={{ maxWidth: 520 }}>
        Puede que el enlace haya cambiado o que la dirección esté mal escrita.
      </p>
      <div className="row-actions" style={{ justifyContent: 'center' }}>
        <Boton href="/">Ir al inicio</Boton>
        <Boton href="/contacto" estilo="contorno">
          Agendar cita
        </Boton>
      </div>
    </section>
  )
}
