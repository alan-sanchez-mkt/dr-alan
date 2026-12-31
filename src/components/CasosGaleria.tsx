'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

export type CasoVista = {
  id: number
  procedimiento: string
  detalle?: string | null
  categoria: string
  imagen?: string | null
  imagenAlt?: string | null
}

const filtros = [
  { valor: 'todos', etiqueta: 'Todos' },
  { valor: 'prolapso', etiqueta: 'Prolapso' },
  { valor: 'incontinencia', etiqueta: 'Incontinencia' },
  { valor: 'reparacion-perineal', etiqueta: 'Reparación perineal' },
  { valor: 'laparoscopia', etiqueta: 'Laparoscopía' },
  { valor: 'histeroscopia', etiqueta: 'Histeroscopía' },
]

const PASO = 12

type Props = {
  casos: CasoVista[]
  /** Muestra filtros, interruptor global y "cargar más". */
  completo?: boolean
}

export function CasosGaleria({ casos, completo = false }: Props) {
  const [filtro, setFiltro] = useState('todos')
  const [visibles, setVisibles] = useState(PASO)
  const [mostrarTodas, setMostrarTodas] = useState(false)
  const [revelados, setRevelados] = useState<Set<number>>(new Set())
  const [pendiente, setPendiente] = useState<CasoVista | null>(null)
  const [mayor, setMayor] = useState(false)
  const [abierta, setAbierta] = useState<CasoVista | null>(null)

  const lista = useMemo(
    () => (filtro === 'todos' ? casos : casos.filter((c) => c.categoria === filtro)),
    [casos, filtro],
  )
  const mostrados = completo ? lista.slice(0, visibles) : lista

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPendiente(null)
        setAbierta(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const estaVisible = (c: CasoVista) => mostrarTodas || revelados.has(c.id)

  function alTocar(c: CasoVista) {
    if (estaVisible(c)) {
      if (c.imagen) setAbierta(c)
      return
    }
    setMayor(false)
    setPendiente(c)
  }

  function confirmar() {
    if (!pendiente || !mayor) return
    const id = pendiente.id
    setRevelados((prev) => new Set(prev).add(id))
    setAbierta(pendiente)
    setPendiente(null)
  }

  function alternarTodas() {
    if (mostrarTodas) {
      setMostrarTodas(false)
      return
    }
    // Para ver todas también se pide la confirmación +18 (con el primer caso como pretexto).
    setMayor(false)
    setPendiente({ id: -1, procedimiento: '', categoria: 'todos' })
  }

  function confirmarTodas() {
    if (!mayor) return
    setMostrarTodas(true)
    setPendiente(null)
  }

  return (
    <>
      {completo && (
        <div className="galeria-barra" style={{ padding: '0 var(--pad-x) 48px' }}>
          <div className="indice" style={{ paddingTop: 0 }} role="group" aria-label="Filtrar por categoría">
            {filtros.map((f) => (
              <button
                key={f.valor}
                type="button"
                className={`pill${filtro === f.valor ? ' pill--activo' : ''}`}
                aria-pressed={filtro === f.valor}
                onClick={() => {
                  setFiltro(f.valor)
                  setVisibles(PASO)
                }}
              >
                {f.etiqueta}
              </button>
            ))}
          </div>
        </div>
      )}

      {completo && (
        <div style={{ padding: '0 var(--pad-x) 32px' }}>
          <button
            type="button"
            className="interruptor"
            role="switch"
            aria-checked={mostrarTodas}
            onClick={alternarTodas}
          >
            <span className="sw" />
            Mostrar todas las imágenes
          </button>
        </div>
      )}

      <div className={completo ? 'section' : undefined} style={completo ? { paddingTop: 0, paddingBottom: 120 } : { width: '100%' }}>
        <div className="rejilla-casos">
          {mostrados.map((c) => {
            const visible = estaVisible(c)
            return (
              <button
                key={c.id}
                type="button"
                className="caso"
                onClick={() => alTocar(c)}
                aria-label={visible ? `Ver imagen: ${c.procedimiento}` : `Contenido médico sensible: ${c.procedimiento}. Toca para ver`}
              >
                <div className={`caso__img${visible ? '' : ' caso__img--oculta'}`}>
                  {c.imagen && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="foto-real" src={c.imagen} alt={visible ? (c.imagenAlt ?? c.procedimiento) : ''} loading="lazy" />
                  )}
                  {!visible && (
                    <div className="cubierta">
                      <Image src="/icons/ocultar.svg" alt="" width={28} height={28} />
                      <p className="aviso">Contenido médico sensible</p>
                      <span className="ver">Toca para ver</span>
                    </div>
                  )}
                </div>
                <h3>{c.procedimiento}</h3>
                {c.detalle && <p>{c.detalle}</p>}
              </button>
            )
          })}
        </div>

        {completo && visibles < lista.length && (
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 56 }}>
            <button type="button" className="btn btn--contorno" onClick={() => setVisibles((v) => v + PASO)}>
              Cargar más casos <span aria-hidden>→</span>
            </button>
          </div>
        )}
      </div>

      {pendiente && (
        <div className="modal-fondo" role="presentation" onClick={() => setPendiente(null)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-titulo"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="eyebrow">Contenido médico gráfico</p>
            <h2 id="modal-titulo">Estás por ver imágenes de un procedimiento quirúrgico real.</h2>
            <p className="txt">
              Pueden mostrar sangre, tejidos o instrumental. Se publican con consentimiento de la paciente y
              sin datos que permitan identificarla.
            </p>
            <label className="check">
              <input type="checkbox" checked={mayor} onChange={(e) => setMayor(e.target.checked)} />
              Soy mayor de 18 años y deseo ver la imagen
            </label>
            <div className="modal__acciones">
              <button
                type="button"
                className="btn btn--primario"
                disabled={!mayor}
                onClick={pendiente.id === -1 ? confirmarTodas : confirmar}
              >
                Ver imagen <span aria-hidden>→</span>
              </button>
              <button type="button" className="btn btn--contorno" onClick={() => setPendiente(null)}>
                Cancelar <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {abierta?.imagen && (
        <div className="modal-fondo" role="presentation" onClick={() => setAbierta(null)}>
          <div className="visor" role="dialog" aria-modal="true" aria-label={abierta.procedimiento} onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={abierta.imagen} alt={abierta.imagenAlt ?? abierta.procedimiento} />
            <button type="button" className="btn btn--contorno-claro" onClick={() => setAbierta(null)}>
              Cerrar <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
