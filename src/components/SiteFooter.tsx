import Link from 'next/link'
import type { Ajuste } from '@/lib/types'
import { Logo } from './Logo'

const nav = [
  { href: '/', etiqueta: 'Inicio' },
  { href: '/sobre-el-doctor', etiqueta: 'Sobre el Dr.' },
  { href: '/servicios', etiqueta: 'Servicios' },
  { href: '/galeria', etiqueta: 'Galería de casos' },
  { href: '/contacto', etiqueta: 'Contacto' },
]

export function SiteFooter({ a }: { a: Ajuste }) {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div className="footer__brand">
          <Logo color="marfil" />
          <p>
            Especialista en uroginecología y cirugía de piso pélvico. Atención cercana, privada y
            basada en evidencia.
          </p>
        </div>
        <div className="footer__col">
          <h4>Navegación</h4>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.etiqueta}
            </Link>
          ))}
        </div>
        <div className="footer__col">
          <h4>Consultorio</h4>
          <span>MEDIFEM — Salud Integral de la Mujer</span>
          <span>{a.direccion}</span>
          <span>{a.horarioSemana}</span>
          <span>{a.horarioSabado}</span>
        </div>
        <div className="footer__col">
          <h4>Contacto</h4>
          <a href={`https://wa.me/${a.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp&nbsp; {a.whatsappVisible}
          </a>
          <span>Teléfono&nbsp; {a.telefono}</span>
          <span>{a.correo}</span>
          <span>
            {a.instagram ? <a href={a.instagram}>Instagram</a> : 'Instagram'} &nbsp;·&nbsp;{' '}
            {a.facebook ? <a href={a.facebook}>Facebook</a> : 'Facebook'}
          </span>
        </div>
      </div>
      <div className="footer__rule" />
      <div className="footer__legal">
        <p>
          Aviso de publicidad COFEPRIS: {a.cofepris}
          {a.cedulaProfesional && <> &nbsp;·&nbsp; Cédula profesional {a.cedulaProfesional}</>}
          {a.cedulaEspecialidad && <> &nbsp;·&nbsp; Cédula de especialidad {a.cedulaEspecialidad}</>}
        </p>
        <p>© {new Date().getFullYear()} Dr. Alan Sánchez Gámez &nbsp;·&nbsp; <Link href="/aviso-de-privacidad">Aviso de privacidad</Link></p>
      </div>
    </footer>
  )
}
