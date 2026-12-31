import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  estilo?: 'primario' | 'contorno' | 'contorno-claro'
  externo?: boolean
}

export function Boton({ href, children, estilo = 'primario', externo }: Props) {
  const clase = `btn btn--${estilo}`
  const contenido = (
    <>
      {children} <span aria-hidden>→</span>
    </>
  )
  if (externo) {
    return (
      <a className={clase} href={href} target="_blank" rel="noopener noreferrer">
        {contenido}
      </a>
    )
  }
  return (
    <Link className={clase} href={href}>
      {contenido}
    </Link>
  )
}
