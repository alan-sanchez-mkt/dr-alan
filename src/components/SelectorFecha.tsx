'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

const dias = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do']

const aISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const deISO = (iso: string) => {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}
const sumarDias = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
const sumarMeses = (d: Date, n: number) => {
  const ultimo = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate()
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), ultimo))
}
const formato = (d: Date, opciones: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('es-MX', opciones).format(d)

/** Calendario propio. Envía la fecha como AAAA-MM-DD; no permite días pasados ni domingos. */
export function SelectorFecha({ id, name, etiqueta }: { id: string; name: string; etiqueta: string }) {
  const [valor, setValor] = useState('')
  const [abierto, setAbierto] = useState(false)
  const [foco, setFoco] = useState(() => new Date())
  const raiz = useRef<HTMLDivElement>(null)
  const boton = useRef<HTMLButtonElement>(null)
  const moverFoco = useRef(false)

  const ahora = new Date()
  const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate())
  const disponible = (d: Date) => d >= hoy && d.getDay() !== 0
  const primerDisponible = () => (hoy.getDay() === 0 ? sumarDias(hoy, 1) : hoy)

  // El formulario se reinicia al enviarse: la fecha también debe limpiarse.
  useEffect(() => {
    const form = raiz.current?.closest('form')
    const limpiar = () => setValor('')
    form?.addEventListener('reset', limpiar)
    return () => form?.removeEventListener('reset', limpiar)
  }, [])

  useEffect(() => {
    if (!abierto) return
    const fuera = (e: PointerEvent) => {
      if (!raiz.current?.contains(e.target as Node)) setAbierto(false)
    }
    document.addEventListener('pointerdown', fuera)
    return () => document.removeEventListener('pointerdown', fuera)
  }, [abierto])

  useEffect(() => {
    if (!abierto || !moverFoco.current) return
    moverFoco.current = false
    raiz.current?.querySelector<HTMLButtonElement>(`[data-dia="${aISO(foco)}"]`)?.focus()
  }, [abierto, foco])

  const abrir = () => {
    moverFoco.current = true
    setFoco(valor ? deISO(valor) : primerDisponible())
    setAbierto(true)
  }
  const cerrar = () => {
    setAbierto(false)
    boton.current?.focus()
  }
  const elegir = (d: Date) => {
    if (!disponible(d)) return
    setValor(aISO(d))
    cerrar()
  }

  const teclas = (e: KeyboardEvent) => {
    const saltos: Record<string, Date> = {
      ArrowLeft: sumarDias(foco, -1),
      ArrowRight: sumarDias(foco, 1),
      ArrowUp: sumarDias(foco, -7),
      ArrowDown: sumarDias(foco, 7),
      PageUp: sumarMeses(foco, -1),
      PageDown: sumarMeses(foco, 1),
    }
    const destino = saltos[e.key]
    if (!destino) return
    e.preventDefault()
    moverFoco.current = true
    setFoco(destino < hoy ? primerDisponible() : destino)
  }

  const inicioMes = new Date(foco.getFullYear(), foco.getMonth(), 1)
  const huecos = (inicioMes.getDay() + 6) % 7 // la semana empieza en lunes
  const total = new Date(foco.getFullYear(), foco.getMonth() + 1, 0).getDate()
  const hayMesAnterior = inicioMes > hoy

  const cambiarMes = (n: number) => {
    const destino = sumarMeses(foco, n)
    setFoco(destino < hoy ? primerDisponible() : destino)
  }

  return (
    <div
      className="fecha"
      ref={raiz}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && abierto) cerrar()
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setAbierto(false)
      }}
    >
      <input type="hidden" name={name} value={valor} />
      <button
        ref={boton}
        id={id}
        type="button"
        className={`fecha__boton${valor ? '' : ' fecha__boton--vacio'}`}
        aria-haspopup="dialog"
        aria-expanded={abierto}
        aria-label={`${etiqueta}: ${valor ? formato(deISO(valor), { dateStyle: 'full' }) : 'sin elegir'}`}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
      >
        {valor ? formato(deISO(valor), { dateStyle: 'full' }) : 'Elige un día'}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
      </button>

      {abierto && (
        <div className="calendario" role="dialog" aria-label={etiqueta}>
          <div className="calendario__cab">
            <button type="button" onClick={() => cambiarMes(-1)} disabled={!hayMesAnterior} aria-label="Mes anterior">
              ‹
            </button>
            <span aria-live="polite">{formato(inicioMes, { month: 'long', year: 'numeric' })}</span>
            <button type="button" onClick={() => cambiarMes(1)} aria-label="Mes siguiente">
              ›
            </button>
          </div>
          <div className="calendario__rejilla" onKeyDown={teclas}>
            {dias.map((d) => (
              <span key={d} className="calendario__semana" aria-hidden>
                {d}
              </span>
            ))}
            {Array.from({ length: huecos }, (_, i) => (
              <span key={`hueco-${i}`} />
            ))}
            {Array.from({ length: total }, (_, i) => {
              const d = new Date(foco.getFullYear(), foco.getMonth(), i + 1)
              const iso = aISO(d)
              return (
                <button
                  key={iso}
                  type="button"
                  data-dia={iso}
                  className={`calendario__dia${iso === aISO(hoy) ? ' calendario__dia--hoy' : ''}`}
                  tabIndex={iso === aISO(foco) ? 0 : -1}
                  aria-disabled={!disponible(d)}
                  aria-pressed={iso === valor}
                  aria-label={formato(d, { dateStyle: 'full' })}
                  onClick={() => elegir(d)}
                >
                  {i + 1}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
