'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Logo } from './Logo'

export const enlaces = [
  { href: '/', etiqueta: 'Inicio' },
  { href: '/sobre-el-doctor', etiqueta: 'Sobre el Dr.' },
  { href: '/servicios', etiqueta: 'Servicios' },
  { href: '/galeria', etiqueta: 'Galería de casos' },
  { href: '/contacto', etiqueta: 'Contacto' },
]

export function SiteNav({ whatsapp }: { whatsapp: string }) {
  const pathname = usePathname()
  const [abierto, setAbierto] = useState(false)

  return (
    <header>
      <div className="topbar">
        <span>Consulta en MEDIFEM · Salud Integral de la Mujer</span>
        <span className="dot">·</span>
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
          Escríbenos por WhatsApp
        </a>
      </div>
      <nav className="nav" aria-label="Principal">
        <div className="nav__inner">
          <Link href="/" aria-label="Dr. Alan Sánchez Gámez — inicio">
            <Logo />
          </Link>
          <div className="nav__links" data-open={abierto}>
            {enlaces.map((e) => (
              <Link
                key={e.href}
                href={e.href}
                aria-current={pathname === e.href ? 'page' : undefined}
                onClick={() => setAbierto(false)}
              >
                {e.etiqueta}
              </Link>
            ))}
          </div>
          <Link className="btn btn--primario nav__cta" href="/contacto">
            Agendar cita <span aria-hidden>→</span>
          </Link>
          <button
            className="nav__toggle"
            aria-expanded={abierto}
            aria-label="Abrir menú"
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </nav>
    </header>
  )
}
